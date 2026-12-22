import { cacheLife, cacheTag } from "next/cache";
import Image from "next/image";
import { PiStarFill } from "react-icons/pi";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { REVIEWS_TAG } from "@/lib/google-business";
import { prisma } from "@/lib/prisma";
import { site } from "@/lib/site";

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "America/New_York",
});

// Synced daily from Google; the sync expires this tag. The home page's letters read it too
export async function getReviews() {
  "use cache";
  cacheTag(REVIEWS_TAG);
  cacheLife("days");

  const [profile, reviews] = await Promise.all([
    prisma.googleConnection.findUnique({
      where: { id: "default" },
      select: {
        averageRating: true,
        reviewCount: true,
        mapsUrl: true,
        newReviewUrl: true,
      },
    }),
    prisma.review.findMany({ orderBy: { postedAt: "desc" } }),
  ]);
  return { profile, reviews };
}

export async function GoogleReviews() {
  const { profile, reviews } = await getReviews();
  if (reviews.length === 0) return null;

  return (
    <section
      aria-label="Reviews"
      className="border-border border-t py-20 sm:py-28"
    >
      <Container className="flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Google reviews" title="Client stories" />
          {profile?.averageRating != null && (
            <p className="text-muted flex items-center gap-3">
              <Stars rating={Math.round(profile.averageRating)} />
              <span>
                <span className="text-foreground font-medium">
                  {profile.averageRating.toFixed(1)}
                </span>{" "}
                from {profile.reviewCount} reviews
              </span>
            </p>
          )}
        </div>

        <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {reviews.map((review) => (
            <li
              key={review.id}
              className="border-border bg-surface mb-6 flex break-inside-avoid flex-col gap-4 rounded-xl border p-6"
            >
              <Stars rating={review.rating} />
              {review.comment && (
                <p className="whitespace-pre-line">{review.comment}</p>
              )}
              <div className="flex items-center gap-3 text-sm">
                {review.reviewerPhotoUrl && (
                  <Image
                    src={review.reviewerPhotoUrl}
                    alt=""
                    width={36}
                    height={36}
                    className="size-9 rounded-full"
                  />
                )}
                <div>
                  <p className="font-medium">{review.reviewerName}</p>
                  <p className="text-muted">
                    {monthYear.format(review.postedAt)}
                  </p>
                </div>
              </div>
              {/* Google hides replies still in moderation or rejected, so we do too */}
              {review.replyComment &&
                review.replyState !== "PENDING" &&
                review.replyState !== "REJECTED" && (
                  <div className="border-accent text-muted border-l-2 pl-4 text-sm">
                    <p className="text-foreground font-medium">
                      Reply from {site.shortName}
                    </p>
                    <p className="whitespace-pre-line">{review.replyComment}</p>
                  </div>
                )}
            </li>
          ))}
        </ul>

        {(profile?.mapsUrl || profile?.newReviewUrl) && (
          <div className="flex flex-wrap gap-3">
            {profile.newReviewUrl && (
              <a
                href={profile.newReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-accent-contrast rounded-md px-5 py-3 font-medium hover:opacity-90"
              >
                Leave a review
              </a>
            )}
            {profile.mapsUrl && (
              <a
                href={profile.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border hover:bg-surface rounded-md border px-5 py-3 font-medium"
              >
                See us on Google
              </a>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span
      role="img"
      aria-label={`Rated ${rating} out of 5`}
      className="text-accent flex gap-0.5"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <PiStarFill
          key={star}
          aria-hidden
          className={star <= rating ? "" : "opacity-25"}
        />
      ))}
    </span>
  );
}
