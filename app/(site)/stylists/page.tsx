import type { Metadata } from "next";
import Image from "next/image";
import { BookLink } from "@/components/book-link";
import { getReviews } from "@/components/google-reviews";
import { Epilogue } from "@/components/home/epilogue";
import { StylistMirror } from "@/components/home/stylist-mirror";
import { WoodFloor } from "@/components/wood-floor";
import { Container } from "@/components/ui/container";
import { PhotoSlot } from "@/components/ui/photo-slot";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Stylists",
  description:
    "Meet Kristin Beaton and Jenica Hale, the stylists at Fable Hair Collective in Portsmouth, NH, in their clients' own words.",
};

// How many of a stylist's reviews to show
const MAX_QUOTES = 3;

export default async function StylistsPage() {
  // Their clients' Google reviews that mention them by first name, newest first
  const { reviews } = await getReviews();
  const stylists = site.stylists.map((stylist) => {
    const first = stylist.name.split(" ")[0];
    const named = new RegExp(`\\b${first}\\b`, "i");
    return {
      ...stylist,
      first,
      quotes: reviews
        .filter(({ comment }) => comment && named.test(comment))
        .slice(0, MAX_QUOTES),
    };
  });

  return (
    <>
      {/* The title on the moss wall, beside their two stations: each one's round gold mirror on its
          shelf over the black styling chair, standing on the floor */}
      <section
        aria-labelledby="stylists-title"
        className="bg-wall text-on-wall relative overflow-hidden"
      >
        <div
          aria-hidden
          className="border-trim/40 absolute inset-x-6 top-6 bottom-13 hidden border sm:block"
        />
        <Container className="relative z-10 flex flex-col gap-10 pt-16 pb-10 sm:px-12 sm:pt-20 md:flex-row md:items-end md:justify-between sm:landscape:flex-row sm:landscape:items-end sm:landscape:justify-between [@media(max-height:500px)]:pt-8">
          <div className="flex max-w-xl flex-col gap-4 md:pb-16 sm:landscape:pb-16 [@media(max-height:500px)]:pb-8">
            <p className="text-wall-muted text-xs font-semibold tracking-[0.24em] uppercase">
              The characters
            </p>
            <h1
              id="stylists-title"
              className="font-editorial text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl [@media(max-height:500px)]:text-4xl"
            >
              Meet your <span className="italic">stylists.</span>
            </h1>
            <p className="text-wall-muted text-lg leading-relaxed">
              Two chairs, two round gold mirrors, and the people behind them.
              Book with either one.
            </p>
          </div>
          <ul className="flex shrink-0 justify-center gap-6 self-center max-[380px]:zoom-[0.8] sm:gap-12 md:self-end sm:landscape:self-end [@media(max-height:600px)]:zoom-[0.8]">
            {site.stylists.map((stylist, i) => (
              <li key={stylist.name}>
                <StylistMirror stylist={stylist} shelf={i} />
              </li>
            ))}
          </ul>
        </Container>
        <div className="absolute inset-x-0 bottom-0 h-10">
          <WoodFloor />
        </div>
      </section>

      {/* Each of them in an arched portrait, in their clients' words */}
      <Container className="flex flex-col gap-24 py-20 sm:gap-32 sm:py-28">
        {stylists.map(({ name, first, portrait, instagram, quotes }, i) => (
          <section
            key={name}
            aria-labelledby={`stylist-${i}`}
            className="grid items-center gap-x-16 gap-y-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          >
            {portrait ? (
              <div
                className={`relative aspect-3/4 w-full max-w-sm justify-self-center overflow-hidden rounded-t-full ${i % 2 ? "md:order-last" : ""}`}
              >
                <Image
                  src={portrait}
                  alt={`Portrait of ${name}`}
                  fill
                  // Its width in the grid's narrower column, up to the max-w-sm cap
                  sizes="(min-width: 768px) 384px, calc(100vw - 32px)"
                  className="object-cover"
                />
              </div>
            ) : (
              <PhotoSlot
                label={`Portrait of ${name}`}
                className="aspect-3/4 w-full max-w-sm justify-self-center rounded-t-full"
              />
            )}
            <div className="flex min-w-0 flex-col gap-6">
              <div className="flex flex-col gap-2">
                <p className="text-accent text-xs font-semibold tracking-[0.24em] uppercase">
                  Stylist
                </p>
                <h2
                  id={`stylist-${i}`}
                  className="font-editorial text-5xl leading-none tracking-tight sm:text-6xl"
                >
                  {name}
                </h2>
                {instagram && (
                  <a
                    href={`https://www.instagram.com/${instagram}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent self-start underline underline-offset-4 hover:opacity-80"
                  >
                    @{instagram}
                    <span className="sr-only"> on Instagram</span>
                  </a>
                )}
              </div>
              {quotes.length > 0 && (
                <ul className="flex flex-col gap-5">
                  {quotes.map(({ id, comment, reviewerName }) => (
                    <li key={id}>
                      <figure className="border-accent/50 flex flex-col gap-2 border-l-2 pl-5">
                        <blockquote className="font-editorial text-xl leading-snug">
                          {comment}
                        </blockquote>
                        <figcaption className="text-muted text-xs font-semibold tracking-[0.2em] uppercase">
                          {reviewerName} · Google review
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              )}
              <BookLink className="bg-accent text-accent-contrast inline-flex min-h-12 items-center self-start px-7 text-xs font-semibold tracking-[0.24em] uppercase hover:opacity-90">
                Book with {first}
              </BookLink>
            </div>
          </section>
        ))}
      </Container>

      <Epilogue />
    </>
  );
}
