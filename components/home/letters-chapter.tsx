import { ChapterHeading } from "@/components/home/chapter-heading";
import { Container } from "@/components/ui/container";
import { getReviews } from "@/components/google-reviews";
import { ReviewPearls } from "@/components/home/review-pearls";

// As many letters as the plant has room for pearls
const MAX_LETTERS = 12;

// The newest Google reviews, each one a pearl on a big string-of-pearls plant on a live-edge
// shelf, like the ones under the salon's mirrors; tap a pearl to read its letter
export async function LettersChapter() {
  const { profile, reviews } = await getReviews();
  const letters = reviews
    .filter((review) => review.comment)
    .slice(0, MAX_LETTERS)
    .map(({ id, comment, reviewerName }) => ({
      id,
      comment: comment!,
      reviewerName,
    }));
  if (letters.length === 0) return null;

  return (
    <section
      aria-labelledby="letters-title"
      id="letters"
      className="bg-wall text-on-wall py-24 sm:py-36"
    >
      <Container className="flex flex-col gap-20">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <ChapterHeading
            id="letters-title"
            onWall
            chapter="Chapter III"
            title={
              <>
                Letters <span className="italic">to</span> Fable
              </>
            }
          />
          {profile?.averageRating != null && (
            <p className="flex items-baseline gap-3">
              <span className="font-editorial text-5xl leading-none">
                {profile.averageRating.toFixed(1)}
              </span>
              <span className="text-wall-muted">
                from {profile.reviewCount} reviews on Google
              </span>
            </p>
          )}
        </div>

        <ReviewPearls letters={letters} />

        {profile?.mapsUrl && (
          <a
            href={profile.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-on-wall self-center border-b py-2 text-xs font-semibold tracking-[0.24em] uppercase hover:opacity-80"
          >
            Read every letter on Google
          </a>
        )}
      </Container>
    </section>
  );
}
