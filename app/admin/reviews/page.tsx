import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { connection as atRequestTime } from "next/server";
import { Suspense } from "react";
import { PiStarFill } from "react-icons/pi";
import { getCurrentUser, isAdmin } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { ReplyForm } from "./reply-form";

export const metadata: Metadata = {
  title: "Reviews",
};

const date = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "America/New_York",
});

const replyStatus: Record<string, string> = {
  PENDING: "Waiting for Google's approval",
  REJECTED: "Rejected by Google",
};

export default function ReviewsAdminPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Reviews</h1>
      <p className="text-muted mt-1">
        Replies are posted publicly on Google and show on the site.
      </p>
      <Suspense
        fallback={
          <div className="bg-surface mt-8 h-96 animate-pulse rounded-xl" />
        }
      >
        <ReviewList />
      </Suspense>
    </main>
  );
}

async function ReviewList() {
  // Auth.js uses crypto before it reads cookies; mark this request-time first
  await atRequestTime();
  const user = await getCurrentUser();
  if (!user) redirect("/api/auth/signin?callbackUrl=/admin/reviews");
  if (!isAdmin(user.role)) notFound();

  const reviews = await prisma.review.findMany({
    orderBy: { postedAt: "desc" },
  });
  if (reviews.length === 0) {
    return (
      <p className="text-muted mt-8 text-sm">
        No reviews yet. Connect Google on the Google page to sync them.
      </p>
    );
  }

  return (
    <ul className="mt-8 flex flex-col gap-4">
      {reviews.map((review) => (
        <li
          key={review.id}
          className="border-border bg-surface flex flex-col gap-4 rounded-xl border p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <p className="font-medium">{review.reviewerName}</p>
            <p className="text-muted flex items-center gap-3">
              <span
                role="img"
                aria-label={`Rated ${review.rating} out of 5`}
                className="text-accent flex gap-0.5"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <PiStarFill
                    key={star}
                    aria-hidden
                    className={star <= review.rating ? "" : "opacity-25"}
                  />
                ))}
              </span>
              {date.format(review.postedAt)}
            </p>
          </div>
          {review.comment ? (
            <p className="whitespace-pre-line">{review.comment}</p>
          ) : (
            <p className="text-muted text-sm italic">
              Rating only, no written review.
            </p>
          )}
          {review.replyState && replyStatus[review.replyState] && (
            <p className="text-muted text-sm">
              {replyStatus[review.replyState]}
            </p>
          )}
          {/* Keyed on the reply so the textarea resets after Google confirms a change */}
          <ReplyForm
            key={review.replyComment ?? ""}
            reviewId={review.id}
            reply={review.replyComment}
          />
        </li>
      ))}
    </ul>
  );
}
