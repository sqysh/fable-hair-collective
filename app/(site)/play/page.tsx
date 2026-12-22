import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google";
import Link from "next/link";
import { LinkBody } from "@/components/link-body";
import { SalonScene } from "@/components/play/salon-scene";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

export const metadata: Metadata = {
  title: "Run the Salon",
  description: "A tiny salon sim set in Fable Hair Collective. Coming soon.",
};

// Title screen for the salon sim; the game itself comes later
export default function PlayPage() {
  return (
    <section
      aria-labelledby="play-title"
      className={`${pressStart.variable} relative aspect-video max-h-[calc(100svh-4rem)] min-h-140 w-full overflow-hidden bg-[#11130f] text-[#f4f3ec]`}
    >
      <SalonScene className="absolute inset-0 h-full w-full" />
      <div aria-hidden className="absolute inset-0 bg-[#11130f]/35" />

      <div className="relative flex h-full items-center justify-center p-6">
        <div className="flex w-full max-w-xl flex-col items-center gap-5 border-4 border-[#f4f3ec] bg-[#1b1c16] px-8 pt-11 pb-9 text-center shadow-[8px_8px_0_#0b0c09,inset_0_0_0_4px_#565d33]">
          <p className="font-pixel text-xs leading-relaxed text-[#adb47e]">
            A tiny salon sim
          </p>
          <h1
            id="play-title"
            className="font-pixel text-4xl leading-tight [text-shadow:4px_4px_0_#565d33] sm:text-6xl"
          >
            FABLE
          </h1>
          <p className="font-pixel text-sm leading-relaxed sm:text-lg">
            Run the Salon
          </p>
          <p className="font-pixel motion-safe:animate-blink mt-2 text-base leading-relaxed text-[#e0b452] sm:text-xl">
            COMING SOON
          </p>
          <p className="max-w-sm text-[15px] leading-normal text-[#c3c6b2]">
            Book the chairs, keep the drinks coming and make every guest&apos;s
            story a good one.
          </p>
          <Link
            href="/"
            className="font-pixel mt-1 inline-flex min-h-11 items-center border-[3px] border-[#f4f3ec] px-4 text-[11px] hover:opacity-80"
          >
            <LinkBody>&lt; Back to the salon</LinkBody>
          </Link>
        </div>
      </div>
    </section>
  );
}
