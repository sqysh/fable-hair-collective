import { ChapterHeading } from "@/components/home/chapter-heading";
import { Container } from "@/components/ui/container";
import { getReviews } from "@/components/google-reviews";

// Each note is pinned at its own angle and height, like paper on the salon wall
const pins = [
  { tilt: "rotate-[-2.5deg]", drop: "" },
  { tilt: "rotate-[1.8deg]", drop: "md:mt-9" },
  { tilt: "rotate-[-1.2deg]", drop: "md:mt-2.5" },
];

// The newest Google reviews, as letters taped to the moss wall
export async function LettersChapter() {
  const { profile, reviews } = await getReviews();
  const letters = reviews
    .filter((review) => review.comment)
    .slice(0, pins.length);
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

        <ul className="grid items-start gap-12 md:grid-cols-3 md:gap-10">
          {letters.map((review, i) => (
            <li
              key={review.id}
              className={`relative bg-[#fbfaf5] px-8 pt-9 pb-7 text-[#1b1c16] shadow-[0_1px_2px_rgba(0,0,0,.15),0_10px_24px_rgba(0,0,0,.12)] ${pins[i].tilt} ${pins[i].drop}`}
            >
              <span
                aria-hidden
                className="absolute -top-3.5 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-3 bg-[rgba(214,200,160,.7)]"
              />
              <figure className="flex flex-col gap-4">
                <p className="font-editorial text-2xl italic">Dear Fable,</p>
                <blockquote className="line-clamp-10 leading-relaxed whitespace-pre-line">
                  {review.comment}
                </blockquote>
                <figcaption className="mt-1 text-[11px] font-semibold tracking-[0.24em] text-[#4a4c42] uppercase">
                  {review.reviewerName} · Google review
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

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
