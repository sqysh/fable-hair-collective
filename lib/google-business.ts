import "server-only";
import {
  createCipheriv,
  createDecipheriv,
  hkdfSync,
  randomBytes,
} from "node:crypto";
import { prisma } from "@/lib/prisma";
import { site } from "@/lib/site";

// The salon's Google Business Profile: the one-time OAuth connection, finding the
// location, and copying its reviews into our database.
// API docs: developers.google.com/my-business/content/reviews-api

const BUSINESS_SCOPE = "https://www.googleapis.com/auth/business.manage";
const CONNECTION_ID = "default";

export const REVIEWS_TAG = "reviews";
export const CALLBACK_PATH = "/api/google-business/callback";
export const STATE_COOKIE = "google-business-state";

type TokenResponse = {
  access_token: string;
  refresh_token?: string;
  scope: string;
  id_token?: string;
};
type Location = {
  name: string;
  title: string;
  metadata?: { mapsUri?: string; newReviewUri?: string };
};
type GoogleReview = {
  name: string;
  reviewId?: string;
  reviewer?: { displayName?: string; profilePhotoUri?: string };
  starRating: number;
  comment?: string;
  createTime: string;
  updateTime: string;
  reviewReply?: GoogleReply;
};
type GoogleReply = {
  comment?: string;
  updateTime?: string;
  reviewReplyState?: string;
};

const REVIEWS_API = "https://businessprofilereviews.googleapis.com/v1alpha";

export function authorizationUrl(redirectUri: string, state: string) {
  const params = new URLSearchParams({
    client_id: env("AUTH_GOOGLE_ID"),
    redirect_uri: redirectUri,
    response_type: "code",
    scope: ["openid", "email", BUSINESS_SCOPE].join(" "),
    access_type: "offline",
    // Always show consent so Google issues a fresh refresh token, even on a reconnect
    prompt: "consent select_account",
    state,
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}

// Finishes the OAuth callback: saves the encrypted refresh token and the salon's location, then syncs
export async function connectGoogle(code: string, redirectUri: string) {
  const tokens = await requestToken({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
  });
  if (!tokens.scope.split(" ").includes(BUSINESS_SCOPE)) {
    throw new Error(
      "Google didn't grant access to the Business Profile. Tick its checkbox on Google's screen and try again.",
    );
  }
  if (!tokens.refresh_token)
    throw new Error(
      "Google didn't return a refresh token. Try connecting again.",
    );

  const location = await findSalonLocation(tokens.access_token);
  const data = {
    email: emailFromIdToken(tokens.id_token),
    refreshToken: encrypt(tokens.refresh_token),
    locationId: location.name,
    locationTitle: location.title,
    mapsUrl: location.metadata?.mapsUri ?? null,
    newReviewUrl: location.metadata?.newReviewUri ?? null,
    lastSyncError: null,
  };
  await prisma.googleConnection.upsert({
    where: { id: CONNECTION_ID },
    create: { id: CONNECTION_ID, ...data },
    update: data,
  });

  return syncReviews(tokens.access_token);
}

// Mirrors every review on Google, deleting ones removed there. Returns null when not connected.
// Failures are saved on the connection so the admin page can show them, then rethrown.
export async function syncReviews(accessToken?: string) {
  const connection = await prisma.googleConnection.findUnique({
    where: { id: CONNECTION_ID },
  });
  if (!connection) return null;

  try {
    const token =
      accessToken ?? (await refreshAccessToken(connection.refreshToken));
    const base = `${REVIEWS_API}/${connection.locationId}`;
    const [summary, reviews] = await Promise.all([
      googleGet<{ averageRating?: number; reviewCount?: number }>(
        `${base}/reviewSummary`,
        token,
      ),
      listAll<GoogleReview>(`${base}/reviews?pageSize=50`, "reviews", token),
    ]);

    // An empty list while Google still counts reviews is a hiccup, not a mass deletion
    if (reviews.length === 0 && (summary.reviewCount ?? 0) > 0) {
      throw new Error(
        "Google returned no reviews, so the saved ones were kept.",
      );
    }

    const rows = reviews.map(toRow);
    await prisma.$transaction([
      ...rows.map((row) =>
        prisma.review.upsert({
          where: { id: row.id },
          create: row,
          update: row,
        }),
      ),
      prisma.review.deleteMany({
        where: { id: { notIn: rows.map((row) => row.id) } },
      }),
      prisma.googleConnection.update({
        where: { id: CONNECTION_ID },
        data: {
          averageRating: summary.averageRating ?? null,
          reviewCount: summary.reviewCount ?? rows.length,
          lastSyncedAt: new Date(),
          lastSyncError: null,
        },
      }),
    ]);
    return { count: rows.length };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    await prisma.googleConnection.update({
      where: { id: CONNECTION_ID },
      data: { lastSyncError: message },
    });
    throw error;
  }
}

// Posts or replaces the salon's public reply on Google, then saves it here
export async function saveReply(reviewId: string, comment: string) {
  const { review, token } = await forReview(reviewId);
  const reply = await googleRequest<GoogleReply>(
    `${REVIEWS_API}/${review.name}/reply`,
    token,
    {
      method: "PATCH",
      body: JSON.stringify({ comment }),
    },
  );
  await prisma.review.update({
    where: { id: reviewId },
    data: replyFields(reply),
  });
}

export async function deleteReply(reviewId: string) {
  const { review, token } = await forReview(reviewId);
  await googleRequest(`${REVIEWS_API}/${review.name}/reply`, token, {
    method: "DELETE",
  });
  await prisma.review.update({
    where: { id: reviewId },
    data: replyFields(undefined),
  });
}

async function forReview(reviewId: string) {
  const [connection, review] = await Promise.all([
    prisma.googleConnection.findUnique({ where: { id: CONNECTION_ID } }),
    prisma.review.findUnique({ where: { id: reviewId } }),
  ]);
  if (!connection) throw new Error("Google Business Profile isn't connected.");
  if (!review)
    throw new Error(
      "That review no longer exists. It may have been deleted on Google.",
    );
  return { review, token: await refreshAccessToken(connection.refreshToken) };
}

// Pending and rejected replies are kept for the dashboard; the public site skips them
function replyFields(reply: GoogleReply | undefined) {
  return {
    replyComment: reply?.comment ?? null,
    replyState: reply?.comment ? (reply.reviewReplyState ?? null) : null,
    replyUpdatedAt:
      reply?.comment && reply.updateTime ? new Date(reply.updateTime) : null,
  };
}

function toRow(review: GoogleReview) {
  return {
    id: review.reviewId ?? review.name.split("/").pop()!,
    name: review.name,
    reviewerName: review.reviewer?.displayName || "A Google user",
    reviewerPhotoUrl: review.reviewer?.profilePhotoUri ?? null,
    rating: review.starRating,
    comment: review.comment ?? null,
    ...replyFields(review.reviewReply),
    postedAt: new Date(review.createTime),
    editedAt: new Date(review.updateTime),
  };
}

// The account that connects is a manager, so the salon can sit under any of its accounts
async function findSalonLocation(accessToken: string) {
  const accounts = await listAll<{ name: string }>(
    "https://mybusinessaccountmanagement.googleapis.com/v1/accounts",
    "accounts",
    accessToken,
  );

  const locations = new Map<string, Location>();
  for (const account of accounts) {
    const url = `https://mybusinessbusinessinformation.googleapis.com/v1/${account.name}/locations?readMask=name,title,metadata&pageSize=100`;
    for (const location of await listAll<Location>(
      url,
      "locations",
      accessToken,
    ))
      locations.set(location.name, location);
  }

  const all = [...locations.values()];
  const salon =
    all.find((l) => l.title.toLowerCase().includes(site.name.toLowerCase())) ??
    (all.length === 1 ? all[0] : undefined);
  if (!salon) {
    throw new Error(
      all.length
        ? `Couldn't tell which profile is the salon. This Google account manages: ${all.map((l) => l.title).join(", ")}.`
        : "This Google account doesn't manage any Business Profiles. Connect with the account that manages the salon's.",
    );
  }
  return salon;
}

async function refreshAccessToken(storedToken: string) {
  let refreshToken: string;
  try {
    refreshToken = decrypt(storedToken);
  } catch {
    throw new Error(
      "The saved Google access can't be read (AUTH_SECRET may have changed). Reconnect.",
    );
  }

  try {
    const tokens = await requestToken({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    });
    return tokens.access_token;
  } catch (error) {
    if (error instanceof GoogleTokenError && error.code === "invalid_grant") {
      throw new Error("Google access was revoked or has expired. Reconnect.");
    }
    throw error;
  }
}

class GoogleTokenError extends Error {
  constructor(
    message: string,
    readonly code?: string,
  ) {
    super(message);
  }
}

async function requestToken(params: Record<string, string>) {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: env("AUTH_GOOGLE_ID"),
      client_secret: env("AUTH_GOOGLE_SECRET"),
      ...params,
    }),
  });
  const body = await response.json();
  if (!response.ok) {
    throw new GoogleTokenError(
      body.error_description ??
        `Google token request failed (${response.status})`,
      body.error,
    );
  }
  return body as TokenResponse;
}

async function googleRequest<T>(
  url: string,
  accessToken: string,
  init: RequestInit = {},
): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(
      body?.error?.message ??
        `Google returned ${response.status} for ${new URL(url).pathname}`,
    );
  }
  // DELETE answers with an empty body
  const text = await response.text();
  return (text ? JSON.parse(text) : {}) as T;
}

const googleGet = <T>(url: string, accessToken: string) =>
  googleRequest<T>(url, accessToken);

// Follows nextPageToken until Google has sent everything
async function listAll<T>(url: string, key: string, accessToken: string) {
  const items: T[] = [];
  let pageToken: string | undefined;
  do {
    const page = new URL(url);
    if (pageToken) page.searchParams.set("pageToken", pageToken);
    const body = await googleGet<
      Record<string, unknown> & { nextPageToken?: string }
    >(page.toString(), accessToken);
    items.push(...((body[key] as T[] | undefined) ?? []));
    pageToken = body.nextPageToken;
  } while (pageToken);
  return items;
}

// The ID token comes straight from Google's token endpoint over TLS, so reading it without verifying is safe
function emailFromIdToken(idToken?: string) {
  const payload = idToken?.split(".")[1];
  if (!payload) return "unknown";
  return (
    (JSON.parse(Buffer.from(payload, "base64url").toString()).email as
      string | undefined) ?? "unknown"
  );
}

// AES-256-GCM with a key derived from AUTH_SECRET, so there's no extra secret to manage.
// Rotating AUTH_SECRET makes the saved token unreadable; reconnecting fixes it.
function tokenKey() {
  return Buffer.from(
    hkdfSync(
      "sha256",
      env("AUTH_SECRET"),
      "",
      "google-business-refresh-token",
      32,
    ),
  );
}

function encrypt(plain: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", tokenKey(), iv);
  const data = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), data]
    .map((part) => part.toString("base64url"))
    .join(".");
}

function decrypt(stored: string) {
  const [iv, tag, data] = stored
    .split(".")
    .map((part) => Buffer.from(part, "base64url"));
  const decipher = createDecipheriv("aes-256-gcm", tokenKey(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(data), decipher.final()]).toString(
    "utf8",
  );
}

function env(name: "AUTH_GOOGLE_ID" | "AUTH_GOOGLE_SECRET" | "AUTH_SECRET") {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}
