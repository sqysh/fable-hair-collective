import { randomBytes } from "node:crypto";
import { type NextRequest, NextResponse } from "next/server";
import { getCurrentUser, isAdmin } from "@/lib/dal";
import { authorizationUrl, CALLBACK_PATH, STATE_COOKIE } from "@/lib/google-business";

// Sends an admin to Google's consent screen; the callback route finishes the connection
export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user || !isAdmin(user.role)) return new NextResponse("Forbidden", { status: 403 });

  const state = randomBytes(32).toString("base64url");
  const redirectUri = new URL(CALLBACK_PATH, request.nextUrl.origin).toString();
  const response = NextResponse.redirect(authorizationUrl(redirectUri, state));
  response.cookies.set(STATE_COOKIE, state, {
    httpOnly: true,
    secure: request.nextUrl.protocol === "https:",
    sameSite: "lax",
    maxAge: 600,
    path: "/api/google-business",
  });
  return response;
}
