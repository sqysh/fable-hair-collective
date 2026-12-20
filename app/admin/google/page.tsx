import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { connection as atRequestTime } from "next/server";
import { Suspense } from "react";
import { getCurrentUser, isAdmin } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { syncNow } from "./actions";
import { SubmitButton } from "./submit-button";

export const metadata: Metadata = {
  title: "Google Business Profile",
};

const dateTime = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/New_York",
});

export default function GooglePage({
  searchParams,
}: PageProps<"/admin/google">) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">
        Google Business Profile
      </h1>
      <p className="text-muted mt-1">
        Copies the salon&rsquo;s Google reviews onto the site every morning.
      </p>
      <Suspense
        fallback={
          <div className="bg-surface mt-8 h-48 animate-pulse rounded-xl" />
        }
      >
        <ConnectionPanel searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ConnectionPanel({
  searchParams,
}: Pick<PageProps<"/admin/google">, "searchParams">) {
  // Auth.js uses crypto before it reads cookies; mark this request-time first
  await atRequestTime();
  const user = await getCurrentUser();
  if (!user) redirect("/api/auth/signin?callbackUrl=/admin/google");
  if (!isAdmin(user.role)) notFound();

  const [connection, params] = await Promise.all([
    prisma.googleConnection.findUnique({ where: { id: "default" } }),
    searchParams,
  ]);
  const connected =
    typeof params.connected === "string" ? params.connected : undefined;
  const error = typeof params.error === "string" ? params.error : undefined;

  return (
    <div className="mt-8 flex flex-col gap-6">
      {connected && (
        <p className="border-border bg-surface rounded-md border px-4 py-3 text-sm">
          Connected. Synced {connected} review{connected === "1" ? "" : "s"}.
        </p>
      )}
      {error && (
        <p className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm">
          {error}
        </p>
      )}

      <section className="border-border bg-surface rounded-xl border p-6">
        {connection ? (
          <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[10rem_1fr]">
            <dt className="text-muted">Profile</dt>
            <dd>{connection.locationTitle}</dd>
            <dt className="text-muted">Connected account</dt>
            <dd>{connection.email}</dd>
            <dt className="text-muted">Rating</dt>
            <dd>
              {connection.averageRating?.toFixed(1) ?? "–"} from{" "}
              {connection.reviewCount ?? 0} reviews
            </dd>
            <dt className="text-muted">Last synced</dt>
            <dd>
              {connection.lastSyncedAt
                ? dateTime.format(connection.lastSyncedAt)
                : "Never"}
            </dd>
            {connection.lastSyncError && (
              <>
                <dt className="text-muted">Last error</dt>
                <dd className="text-red-600 dark:text-red-400">
                  {connection.lastSyncError}
                </dd>
              </>
            )}
          </dl>
        ) : (
          <p className="text-muted text-sm">
            Not connected. Connect with the Google account that manages the
            salon&rsquo;s Business Profile.
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {/* A plain link: the OAuth start must be a full navigation, never a prefetch */}
          <a
            href="/api/google-business/connect"
            className="bg-accent text-accent-contrast rounded-md px-4 py-2 text-sm font-medium hover:opacity-90"
          >
            {connection ? "Reconnect" : "Connect Google"}
          </a>
          {connection && (
            <form action={syncNow}>
              <SubmitButton pendingLabel="Syncing…">Sync now</SubmitButton>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
