"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BookLink } from "@/components/book-link";
import { LinkBody } from "@/components/link-body";
import { StylistMirror } from "@/components/home/stylist-mirror";
import { WaitingRoom } from "@/components/waiting-room/waiting-room";
import { OpenStatus } from "@/components/open-status";
import { BladeSign } from "@/components/storefront/blade-sign";
import { BrickPillar } from "@/components/storefront/brick-pillar";
import { ChalkSign } from "@/components/storefront/chalk-sign";
import { Hydrant } from "@/components/storefront/hydrant";
import { InteriorView } from "@/components/storefront/interior-view";
import { NeighborLeft, NeighborRight } from "@/components/storefront/neighbors";
import { ShopWindow } from "@/components/storefront/shop-window";
import { Sidewalk, SIDEWALK_HEIGHT } from "@/components/storefront/sidewalk";
import { Handrail, Steps } from "@/components/storefront/steps";
import { fitStreet } from "@/lib/fit-street";
import { site } from "@/lib/site";
import { useLessMotion } from "@/lib/motion";
import { useNightLook } from "@/lib/salon-clock";

// How long the door swing and the walk through the doorway take, so focus moves once you're inside
const ENTER_MS = 950;

// The home page opens on the salon's front door. Opening it swings the door into the shop on its right hinge,
// walks the view through the doorway and lands in the green room, where the salon video plays.
// Open or closed lives in a hidden checkbox and the motion is CSS (app/styles/front-door.css),
// so the door works the moment the page appears, before any JavaScript loads.
// How the hero fits every screen (the wide-h700:, narrow-h700: … classes below, the CSS size
// steps and lib/fit-street.ts): docs/home-hero.md
export function FrontDoor() {
  const reduceMotion = useLessMotion();
  // The street lamp is lit after sunset (with the site's dark colors); a tap switches it
  const night = useNightLook();
  const [lampFlipped, setLampFlipped] = useState(false);
  const lampOn = night !== lampFlipped;
  const hero = useRef<HTMLElement>(null);
  const toggleHolder = useRef<HTMLSpanElement>(null);
  const insideHeading = useRef<HTMLHeadingElement>(null);

  const doorToggle = () =>
    toggleHolder.current?.querySelector<HTMLInputElement>("input");

  // Keyboard and screen reader users land inside once the walk-in finishes
  useEffect(() => {
    const toggle = doorToggle();
    if (!toggle) return;
    let timer: ReturnType<typeof setTimeout>;
    const onChange = () => {
      clearTimeout(timer);
      if (!toggle.checked) return;
      const delay = window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
        ? 300
        : ENTER_MS;
      timer = setTimeout(() => insideHeading.current?.focus(), delay);
    };
    toggle.addEventListener("change", onChange);
    return () => {
      toggle.removeEventListener("change", onChange);
      clearTimeout(timer);
    };
  }, []);

  // After client-side navigation the inline script never ran, so fit the storefront here; on a
  // full page load this picks up the instance the script already started
  useEffect(() => (hero.current ? fitStreet(hero.current) : undefined), []);

  function stepOutside() {
    const toggle = doorToggle();
    if (!toggle) return;
    toggle.checked = false;
    toggle.focus();
  }

  return (
    <section
      ref={hero}
      aria-labelledby="home-title"
      className="front-door bg-wall text-on-wall wide-h700:h-[calc(100svh-5rem)]! wide-h700:min-h-105 wide-h460:min-h-72! relative h-175 overflow-hidden sm:h-225"
    >
      {/* The page's main heading, outside the storefront so it's still there once the door
          opens and the storefront is hidden */}
      <h1 id="home-title" className="sr-only">
        {site.name}
      </h1>
      {/* Rendered as raw HTML so React never resets it while taking over the page,
          which would undo a click made before the scripts finished loading */}
      <span
        ref={toggleHolder}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html:
            '<input id="front-door" type="checkbox" aria-label="Open the door and step inside" class="door-toggle sr-only">',
        }}
      />

      {/* Inside: the green room */}
      <div className="door-inside absolute inset-0">
        {site.home.salonVideo && (
          <video
            src={site.home.salonVideo}
            autoPlay={!reduceMotion}
            muted
            loop
            playsInline
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div aria-hidden className="bg-wall/55 absolute inset-0" />
        {/* The room itself; the content over it lets taps through to the furniture */}
        <WaitingRoom />
        {/* Stacked and centered; on short wide screens the text and buttons stack on the left,
            centered top to bottom, with the stations standing on the floor to the right. On
            laptop heights it drops the eyebrow and tagline and draws the stations a little
            smaller, so the room fits the screen-height hero */}
        <div className="wide-h700:grid wide-h700:grid-cols-[minmax(0,1fr)_auto] wide-h700:grid-rows-[1fr_repeat(5,auto)_minmax(6rem,1fr)] wide-h460:grid-rows-[1fr_repeat(5,auto)_minmax(5rem,1fr)]! wide-h460:gap-y-2! wide-h460:pb-6! narrow-h700:gap-2 narrow-h700:pb-6 hero-h820:gap-4 hero-h820:pb-8 wide-h700:justify-items-start wide-h700:gap-x-12 wide-h700:gap-y-3 wide-h700:px-[6vw] wide-h700:pb-12! wide-h700:text-left pointer-events-none relative flex h-full flex-col items-center justify-end gap-5 px-4 pb-12 text-center *:pointer-events-auto sm:gap-6 lg:pb-16">
          <p className="text-wall-muted wide-h700:row-start-2 wide-h460:hidden! hero-h820:hidden text-xs font-semibold tracking-[0.24em] uppercase">
            You&apos;re inside · {site.business.address?.street}
          </p>
          <h2
            ref={insideHeading}
            tabIndex={-1}
            className="font-editorial wide-h700:row-start-3 wide-h700:text-6xl! wide-h460:text-5xl! text-5xl leading-[0.9] tracking-tight outline-none sm:text-7xl"
          >
            Welcome <span className="italic">in.</span>
          </h2>
          <p className="text-wall-muted wide-h700:row-start-4 wide-h700:max-w-xs narrow-h700:hidden wide-h460:hidden! hero-h820:hidden max-w-md text-lg">
            Pick a chair. Haircuts, color and curls, no fuss.
          </p>
          <ul className="wide-h700:col-start-2 wide-h700:row-span-full wide-h700:mt-0! wide-h700:self-end hero-h820:mt-0 hero-h820:zoom-[0.85] mt-2 flex justify-center gap-4 sm:mt-4 sm:gap-12">
            {site.stylists.map((stylist, i) => (
              <li key={stylist.name}>
                <StylistMirror stylist={stylist} shelf={i} />
              </li>
            ))}
          </ul>
          <BookLink className="bg-on-wall text-wall wide-h700:row-start-5 mt-2 inline-flex min-h-13 items-center px-7 text-xs font-semibold tracking-[0.24em] uppercase hover:opacity-90">
            Book any chair
          </BookLink>
          <div className="text-wall-muted wide-h700:row-start-6 wide-h700:justify-start flex flex-wrap items-center justify-center gap-x-6 text-sm">
            <button
              type="button"
              onClick={stepOutside}
              className="min-h-11 cursor-pointer underline underline-offset-4 hover:opacity-80"
            >
              Step back outside
            </button>
            <Link
              href="/play"
              className="inline-flex min-h-11 items-center hover:opacity-80"
            >
              <LinkBody>
                Run the salon{" "}
                <span className="ml-1 bg-[#e0b452] px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#1b1c16] uppercase">
                  Soon
                </span>
              </LinkBody>
            </Link>
          </div>
        </div>
      </div>

      {/* Outside: the storefront on Pleasant Street, drawn from the salon's own photo */}
      <div className="door-facade bg-wall absolute inset-0">
        <div
          aria-hidden
          style={{ bottom: SIDEWALK_HEIGHT + 12 }}
          data-fit-top
          className="border-trim/40 wide-h420:bottom-14! absolute inset-x-6 top-6 border"
        />
        {/* The evening sky deepening over the wall (see .dusk-sky in app/styles/front-door.css) */}
        <div
          aria-hidden
          className="dusk-sky pointer-events-none absolute inset-0"
        />
        <Sidewalk />

        <div
          data-fit-avoid
          className="narrow-h700:top-8 narrow-h700:gap-1.5 wide-h700:top-[max(2.25rem,4%)]! wide-h700:left-[6vw] wide-h700:items-start wide-h700:text-left pointer-events-none absolute inset-x-0 top-10 z-10 flex flex-col items-center gap-2 px-6 text-center sm:top-8 md:top-[max(2.5rem,4%)] md:left-[6vw] md:items-start md:text-left"
        >
          <p className="text-wall-muted text-xs font-semibold tracking-[0.24em] uppercase">
            {site.name}
          </p>
          <p className="font-editorial wide-h700:text-6xl! wide-h460:text-5xl! narrow-h700:text-5xl text-6xl leading-[0.95] md:text-7xl">
            Come <span className="italic">in.</span>
          </p>
          <p
            aria-hidden
            className="font-hand wide-h700:text-2xl narrow-h700:text-2xl mt-1 text-3xl"
          >
            tap the door{" "}
            {/* A hand-drawn arrow, pointing down under a centered heading and down-right
                beside it; lib/fit-street turns it to aim straight at the door */}
            <svg
              data-fit-arrow
              viewBox="0 0 32 16"
              className="wide-h700:rotate-35 ml-1 inline-block h-[0.55em] w-[1.1em] rotate-90 align-middle md:rotate-35"
            >
              <path
                d="M2 9 C 10 6, 20 6, 28 8 M21 3 L29 8 L22 13"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </p>
          <OpenStatus className="text-on-wall wide-h700:inline-flex! text-sm font-medium md:hidden" />
          {/* On short wide screens the status and tagline join the heading on the left,
              leaving the right for the storefront */}
          <p className="text-wall-muted wide-h700:block wide-h460:hidden! hidden max-w-64 text-lg">
            Haircuts, color and curls. Walk-ins welcome.
          </p>
        </div>
        <div
          data-fit-avoid
          className="wide-h700:hidden! pointer-events-none absolute top-[max(2.5rem,4%)] right-[6vw] z-10 hidden flex-col items-end gap-2 text-right md:flex"
        >
          <OpenStatus className="text-on-wall text-sm font-medium" />
          <p className="text-wall-muted max-w-64 text-lg">
            Haircuts, color and curls. Walk-ins welcome.
          </p>
        </div>

        {/* Window | door | brick pillar, with the door dead center so the walk-in zooms through it.
            On phones the scene is drawn a fifth smaller (widened first, so it still spans the
            screen) and cropped like a camera: the edge of the window, the door, the pillar and sign.
            On short wide screens it's drawn at about half size and set right of center, beside the
            heading, so the whole door fits above the browser's bars */}
        <div
          style={{ bottom: SIDEWALK_HEIGHT }}
          className="door-scene wide-h700:translate-x-[15%] wide-h700:scale-55 wide-h460:scale-30! wide-h420:bottom-11! wide-h420:translate-x-[25%]! wide-h420:scale-35! pointer-events-none absolute inset-x-0 isolate flex origin-bottom items-end max-sm:inset-x-[-12.5%] max-sm:scale-80"
        >
          <div className="flex min-w-0 flex-1 items-end justify-end gap-10">
            {/* The neighbor on the left butts up against the shop window, and the hydrant stands
                on its stretch of sidewalk, as on Pleasant Street. Both are drawn with the
                storefront, so they shrink with it on smaller screens and show wherever there's
                room beside it */}
            <div data-fit="window" className="relative">
              <div
                aria-hidden
                className="pointer-events-auto absolute right-full bottom-0 -z-10 opacity-30"
              >
                <NeighborLeft
                  lampOn={lampOn}
                  onLampTap={() => setLampFlipped((f) => !f)}
                />
              </div>
              {/* The lamp's light, drawn over the faded building at full strength so it reads
                  at night: the glow and the lit glass, placed where the lantern sits */}
              <div
                aria-hidden
                className={`pointer-events-none absolute right-full bottom-0 -z-10 h-126 w-130.75 transition-opacity duration-700 sm:h-155 sm:w-160.75 md:h-174 md:w-180.5 ${lampOn ? "opacity-100" : "opacity-0"}`}
              >
                <div className="absolute top-[11.7%] left-[57.4%] aspect-square w-[46%] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,227,166,0.5),rgba(255,227,166,0.12)_40%,transparent_65%)]" />
                <div className="absolute top-[7.4%] left-[55.4%] h-[8.5%] w-[4.1%] bg-[#ffe3a6] [clip-path:polygon(17%_0,83%_0,100%_100%,0_100%)]" />
              </div>
              <div
                style={{ bottom: -40 }}
                className="absolute right-[calc(100%+15px)]"
              >
                <Hydrant />
              </div>
              <ShopWindow />
            </div>
          </div>

          <div
            data-fit="door"
            data-fit-keep
            className="pointer-events-auto relative flex shrink-0 flex-col items-center"
          >
            {/* Clicking anywhere on the entry ticks the checkbox. Hovering warms it and the handle,
                as if light is spilling round the door; nothing moves until it opens */}
            <label
              htmlFor="front-door"
              aria-hidden
              className="door-frame group bg-trim relative h-112.5 w-47.5 cursor-pointer shadow-[inset_0_0_0_6px_#e2e1d8] transition-shadow duration-500 hover:shadow-[inset_0_0_0_6px_#e2e1d8,0_0_48px_6px_rgba(241,230,204,0.35)] sm:h-132.5 sm:w-57.5 md:h-151.5"
            >
              {/* Transom window */}
              <span className="absolute inset-x-[9%] top-[3%] h-[16%] bg-[#2e3430] shadow-[inset_0_0_0_6px_#f4f3ec,inset_0_0_0_7px_#cfcec5]">
                <span className="absolute inset-y-[22%] left-[14%] w-[22%] -skew-x-12 bg-white/8" />
              </span>
              {/* The shop through the doorway; perspective lets the door swing into it */}
              <span className="absolute inset-x-[9%] top-[21.5%] bottom-0 overflow-hidden perspective-[900px] perspective-origin-[64%_50%]">
                <InteriorView className="h-full w-full" />
                <span className="door-leaf absolute inset-0 bg-[#f7f6f0] shadow-[inset_0_0_0_2px_#d8d7ce]">
                  {/* "92" in silver numerals on the raised top panel */}
                  <span className="absolute inset-x-[12%] top-[3%] flex h-[8%] items-center justify-center shadow-[inset_0_0_0_2px_#d8d7ce,inset_0_0_0_5px_#efeee7]">
                    {/* Drawn as part of the picture rather than as text, like the decal */}
                    <svg viewBox="0 0 40 20" className="h-[70%] w-auto">
                      {[
                        { fill: "#7d8287", y: 15 },
                        { fill: "#b9bec3", y: 14 },
                      ].map(({ fill, y }) => (
                        <text
                          key={fill}
                          x="20"
                          y={y}
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="500"
                          letterSpacing="1.2"
                          fill={fill}
                        >
                          {site.business.address?.street.split(" ")[0]}
                        </text>
                      ))}
                    </svg>
                  </span>
                  {/* The glass, with the Fable decal */}
                  <span className="absolute inset-x-[12%] top-[14%] flex h-[35%] flex-col items-center justify-center gap-0.5 bg-[#2e3430] shadow-[inset_0_0_0_3px_#e2e1d8]">
                    <span className="absolute inset-y-[10%] left-[10%] w-[18%] -skew-x-12 bg-white/6" />
                    <span className="font-editorial relative text-3xl leading-none text-[#f4f3ec] italic sm:text-4xl">
                      {site.shortName}
                    </span>
                    <span className="relative h-px w-[64%] bg-[#f4f3ec]/70" />
                    <span className="font-editorial relative text-[10px] text-[#f4f3ec]/90 sm:text-xs">
                      Hair Collective
                    </span>
                  </span>
                  {/* Three wide raised panels below the glass */}
                  {["top-[55%]", "top-[68%]", "top-[81%]"].map((top) => (
                    <span
                      key={top}
                      className={`absolute inset-x-[12%] h-[10%] shadow-[inset_0_0_0_2px_#d8d7ce,inset_0_0_0_5px_#efeee7] ${top}`}
                    />
                  ))}
                  {/* Brass deadbolt beside the lower glass, and the round brass knob just below the glass */}
                  <span className="absolute top-[43%] left-[4%] flex size-3 -translate-y-1/2 items-center justify-center rounded-full bg-[#b08a3e] shadow-[inset_0_0_0_1.5px_#d9b866] sm:size-3.5">
                    <span className="h-1.5 w-0.5 rounded-full bg-[#3a2c18]" />
                  </span>
                  <span className="absolute top-[53%] left-[3%] flex size-3.5 -translate-y-1/2 items-center justify-center rounded-full bg-[#a8843a] sm:size-3.75">
                    <span className="size-[70%] rounded-full bg-[radial-gradient(circle_at_35%_35%,#f0d78c,#c9a24e_55%,#8f6d2a)] shadow-[0_1px_2px_rgba(0,0,0,0.35)] transition-[filter,box-shadow] duration-300 group-hover:shadow-[0_0_8px_2px_rgba(232,197,106,0.6)] group-hover:brightness-110" />
                  </span>
                </span>
              </span>
            </label>
            <Steps />
            <Handrail />
          </div>

          <div className="flex flex-1 items-end gap-10">
            <div data-fit="pillar" data-fit-keep className="relative">
              {/* The neighbor on the right starts where the brick pillar ends */}
              <div
                aria-hidden
                className="pointer-events-auto absolute bottom-0 left-full -z-10 opacity-30"
              >
                <NeighborRight />
              </div>
              <BrickPillar className="h-126 sm:h-155 md:h-174" />
              {/* After dark, a soft warm glow around the hanging sign */}
              <div
                aria-hidden
                className="pointer-events-none absolute top-0 left-full -z-10 hidden size-64 -translate-x-10 rounded-full bg-[radial-gradient(circle,rgba(255,226,160,0.22),transparent_65%)] dark:block"
              />
              <div
                data-fit="sign"
                className="pointer-events-auto absolute top-14 left-full origin-top-left max-sm:scale-75"
              >
                <BladeSign />
              </div>
            </div>
            {/* The "walk-ins welcome!" sidewalk sign, at every size; on the narrowest phones it
                sits just past the edge of the screen */}
            <div data-fit="chalk" aria-hidden style={{ marginBottom: -50 }}>
              <ChalkSign />
            </div>
          </div>
        </div>
      </div>
      {/* Fits the storefront to this screen before the page first paints (see lib/fit-street) */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(${fitStreet.toString()})(document.currentScript.parentElement)`,
        }}
      />
    </section>
  );
}
