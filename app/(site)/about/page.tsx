import type { Metadata } from "next";
import Link from "next/link";
import { FrontWindow } from "@/components/about/front-window";
import { Epilogue } from "@/components/home/epilogue";
import { WoodFloor } from "@/components/home/waiting-room";
import { LinkBody } from "@/components/link-body";
import { Container } from "@/components/ui/container";
import { PhotoSlot } from "@/components/ui/photo-slot";

export const metadata: Metadata = {
  title: "About",
  description:
    "Fable Hair Collective is an inclusive salon on Pleasant Street in downtown Portsmouth, NH, where every story is celebrated.",
};

// What the salon stands for, in the words of its own Instagram bio and Google listing
const VALUES = [
  {
    title: "Everyone is welcome",
    body: "An inclusive salon for every gender, every texture and every story.",
  },
  {
    title: "No fuss",
    body: "Haircuts, color and curls, planned around your hair and your routine.",
  },
  {
    title: "Always a drink waiting",
    body: "Walk-ins welcome, and there's always something to drink while you wait.",
  },
];

const NUMERALS = ["I", "II", "III"];

export default function AboutPage() {
  return (
    <>
      {/* The title on the moss wall, beside the view out the front window */}
      <section
        aria-labelledby="about-title"
        className="bg-wall text-on-wall relative overflow-hidden"
      >
        <div
          aria-hidden
          className="border-trim/40 absolute inset-x-6 top-6 bottom-13 hidden border sm:block"
        />
        {/* Stacked in portrait; side by side in landscape (the Duo turned sideways, tablets on their
            side, laptops and desktops), so the window stays above the fold on short screens */}
        <Container className="relative z-10 flex flex-col gap-8 pt-16 pb-10 sm:px-12 sm:pt-20 max-md:landscape:pt-12 sm:landscape:grid sm:landscape:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:landscape:items-end sm:landscape:gap-x-10 [@media(max-height:500px)]:pt-8">
          <div className="flex flex-col gap-4 pb-6 sm:pb-16 max-md:landscape:pb-8 [@media(max-height:500px)]:pb-6">
            <p className="text-wall-muted text-xs font-semibold tracking-[0.24em] uppercase">
              About
            </p>
            <h1
              id="about-title"
              className="font-editorial text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl max-md:landscape:text-4xl [@media(max-height:500px)]:text-4xl"
            >
              Where every story <span className="italic">is celebrated.</span>
            </h1>
          </div>
          <FrontWindow className="w-full max-w-176 justify-self-end [@media(max-height:500px)]:max-w-96" />
        </Container>
        <div className="absolute inset-x-0 bottom-0 h-10">
          <WoodFloor />
        </div>
      </section>

      <Container className="flex flex-col gap-20 py-20 sm:gap-28 sm:py-28">
        {/* The story, beside an arched photo of the salon */}
        <section
          aria-labelledby="story-title"
          className="flex flex-wrap items-center gap-x-14 gap-y-10"
        >
          <PhotoSlot
            label="The salon: the moss wall, the mirrors and the front window"
            className="aspect-4/5 w-full max-w-md flex-[1_1_20rem] rounded-t-full"
          />
          <div className="flex min-w-0 flex-[999_1_26rem] flex-col gap-5">
            <p className="text-accent text-xs font-semibold tracking-[0.24em] uppercase">
              Our story
            </p>
            <h2
              id="story-title"
              className="font-editorial text-4xl leading-[1.05] tracking-tight sm:text-5xl"
            >
              A salon on Pleasant Street, for everyone.
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              Fable Hair Collective is an inclusive salon at 92 Pleasant Street
              in downtown Portsmouth. Kristin Beaton and Jenica Hale cut, color
              and care for every length and texture, with no fuss and no
              judgment.
            </p>
            <p className="text-muted text-lg leading-relaxed">
              Come up the granite steps, through the white door at number 92,
              and make yourself at home on the couch by the window.
            </p>
            <Link
              href="/stylists"
              className="text-accent border-accent mt-2 self-start border-b py-2 text-xs font-semibold tracking-[0.24em] uppercase hover:opacity-80"
            >
              <LinkBody>Meet the stylists</LinkBody>
            </Link>
          </div>
        </section>

        {/* Three things they stand for */}
        <section aria-labelledby="values-title">
          <h2 id="values-title" className="sr-only">
            What Fable stands for
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {VALUES.map(({ title, body }, i) => (
              <li
                key={title}
                className="bg-surface border-border flex flex-col gap-3 border p-7"
              >
                <span
                  aria-hidden
                  className="font-editorial text-muted text-base"
                >
                  {NUMERALS[i]}
                </span>
                <h3 className="font-editorial text-3xl leading-tight">
                  {title}
                </h3>
                <p className="text-muted leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <Epilogue />
    </>
  );
}
