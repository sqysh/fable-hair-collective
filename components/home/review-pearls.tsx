"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";

export type PearlLetter = { id: string; comment: string; reviewerName: string };

// One big pot of string of pearls on a live-edge shelf, its strands trailing down. Every review is
// a real pearl among the green ones, creamy white and a little larger; tap one and its letter
// opens beside the plant. The first letter is open to begin with.

// The drawing, in its own units (it scales to fit its column)
const WIDTH = 300;
const CENTER = WIDTH / 2;
const RIM = 46;
const SHELF_TOP = 70;
const SHELF_DEPTH = 18;
const PEARL_STEP = 7;

const round1 = (n: number) => Math.round(n * 10) / 10;

// Pearls along a gentle curve from (x0, y0) to (x1, y1), bowing `sag` sideways mid-way
function strand(x0: number, y0: number, x1: number, y1: number, sag: number) {
  const cx = (x0 + x1) / 2 + sag;
  const cy = (y0 + y1) / 2;
  const count = Math.max(
    2,
    Math.round(Math.hypot(x1 - x0, y1 - y0) / PEARL_STEP),
  );
  const at = (t: number) => {
    const u = 1 - t;
    return [
      round1(u * u * x0 + 2 * u * t * cx + t * t * x1),
      round1(u * u * y0 + 2 * u * t * cy + t * t * y1),
    ];
  };
  return {
    pearls: Array.from({ length: count + 1 }, (_, i) => at(i / count)),
  };
}

// The strands: where each leaves the rim, how far it drifts sideways, how far down it falls
// below the rim, and how much it bows
const STRANDS = [
  { from: -46, drift: -62, fall: 230, sag: -16 },
  { from: -40, drift: -44, fall: 340, sag: -12 },
  { from: -34, drift: -30, fall: 430, sag: 9 },
  { from: -28, drift: -38, fall: 290, sag: -8 },
  { from: -21, drift: -16, fall: 500, sag: 7 },
  { from: -14, drift: -22, fall: 380, sag: -6 },
  { from: -7, drift: -6, fall: 540, sag: 5 },
  { from: 0, drift: -1, fall: 450, sag: -5 },
  { from: 7, drift: 8, fall: 520, sag: 6 },
  { from: 14, drift: 20, fall: 360, sag: -7 },
  { from: 21, drift: 14, fall: 480, sag: 8 },
  { from: 28, drift: 36, fall: 310, sag: -9 },
  { from: 34, drift: 28, fall: 410, sag: 10 },
  { from: 40, drift: 46, fall: 330, sag: 12 },
  { from: 46, drift: 60, fall: 250, sag: 16 },
].map(({ from, drift, fall, sag }) =>
  strand(CENTER + from, RIM, CENTER + from + drift, RIM + fall, sag),
);
const HEIGHT = Math.max(...STRANDS.map(({ pearls }) => pearls.at(-1)![1])) + 12;

// Each strand sways on its own: a little more or less, slower or faster, and out of step with
// its neighbors, so the plant never moves as one piece
const SWAY = STRANDS.map((_, s) => ({
  amp: round1(0.5 + ((s * 0.37) % 1) * 0.9),
  duration: round1(5 + ((s * 0.61) % 1) * 3),
  delay: -round1(((s * 0.83) % 1) * 6),
}));

// Each strand bends rather than swinging stiff: it's three linked sections, each hinged to the
// end of the one above. A lower section adds its own share of the movement a beat later, so
// sway and swings travel down the strand and the tip trails behind like a real trailing stem.
const SECTIONS = 3;
const SECTION_SWAY = [0.55, 0.35, 0.3];
const SECTION_SWING = [1, 0.75, 0.6];
const SECTION_LAG_S = 0.7;
const SECTION_LAG_MS = 80;
// Where each section starts along its strand's pearls (and the last one ends)
const BOUNDS = STRANDS.map(({ pearls }) =>
  Array.from({ length: SECTIONS + 1 }, (_, k) =>
    Math.round((k / SECTIONS) * pearls.length),
  ),
);
// Where a section hinges: the first pearl of the section
const hinge = (s: number, k: number) => {
  const [x, y] = STRANDS[s].pearls[BOUNDS[s][k]];
  return {
    transformBox: "view-box",
    transformOrigin: `${x}px ${y}px`,
  } as CSSProperties;
};
const sectionStyle = (s: number, k: number) => {
  return {
    ...hinge(s, k),
    animationDuration: `${SWAY[s].duration}s`,
    animationDelay: `${round1(SWAY[s].delay - k * SECTION_LAG_S)}s`,
    "--sway-amp": `${round1(SWAY[s].amp * SECTION_SWAY[k])}deg`,
  } as CSSProperties;
};

// A tap's swing as a damped spring: it eases in, overshoots, and dies away over a few bounces.
// Sampled finely so it plays back smoothly with linear timing between the samples.
const SPRING = (() => {
  const wave = (t: number) =>
    Math.sin(2 * Math.PI * 2.2 * t) *
    Math.exp(-3.6 * t) *
    (1 - Math.exp(-28 * t));
  const samples = Array.from({ length: 41 }, (_, i) => wave(i / 40));
  const peak = Math.max(...samples.map(Math.abs));
  return samples.map((v) => Math.round((v / peak) * 1000) / 1000);
})();

// The mound of pearls heaped over the rim, in loose rows
const MOUND = [
  ...Array.from({ length: 15 }, (_, i) => [
    CENTER - 56 + i * 8,
    RIM + 2 - (i % 2) * 3,
  ]),
  ...Array.from({ length: 13 }, (_, i) => [
    CENTER - 48 + i * 8,
    RIM - 7 - (i % 3),
  ]),
  ...Array.from({ length: 11 }, (_, i) => [
    CENTER - 40 + i * 8,
    RIM - 15 - (i % 2),
  ]),
  ...Array.from({ length: 8 }, (_, i) => [
    CENTER - 28 + i * 8,
    RIM - 22 - (i % 2),
  ]),
  ...Array.from({ length: 4 }, (_, i) => [CENTER - 12 + i * 8, RIM - 28]),
];

// Where each review's pearl sits: spread across the strands (stepping 4 at a time, which visits
// every strand before repeating, so neighbors land apart) and at varied depths below the shelf, using the golden ratio so none bunch up
function reviewSpots(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const s = (i * 4) % STRANDS.length;
    const { pearls } = STRANDS[s];
    const depth = 0.35 + ((i * 0.618) % 1) * 0.55;
    return { strand: s, pearl: Math.round(depth * (pearls.length - 1)) };
  });
}

export function ReviewPearls({ letters }: { letters: PearlLetter[] }) {
  const [open, setOpen] = useState(0);
  const letterBox = useRef<HTMLDivElement>(null);
  const plant = useRef<SVGSVGElement>(null);
  const spots = reviewSpots(letters.length);

  // Open a pearl's letter, bringing it into view if it's off-screen (on phones it sits below
  // the plant)
  function pick(i: number) {
    setOpen(i);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // Brushed by the tap, the pearl's strand swings most and first; its neighbors pick it up
    // a beat later and a little less, those farther off barely stir, and down each strand the
    // swing travels section by section, so it bends and settles in its own time. The swing turns
    // its own hinge, separate from the sway's, so the two always combine.
    if (!reduce) {
      const tapped = spots[i].strand;
      const side = STRANDS[tapped].pearls[spots[i].pearl][0] < CENTER ? 1 : -1;
      plant.current
        ?.querySelectorAll<SVGGElement>("[data-strand]")
        .forEach((section) => {
          const s = Number(section.dataset.strand);
          const k = Number(section.dataset.section);
          const apart = Math.abs(s - tapped);
          const swing =
            2.3 *
            Math.exp(-apart * 0.45) *
            (0.85 + ((s * 0.29) % 1) * 0.3) *
            SECTION_SWING[k];
          if (swing < 0.12) return;
          section.animate(
            SPRING.map((share) => ({
              rotate: `${Math.round(swing * share * side * 100) / 100}deg`,
            })),
            {
              duration: 1800 + ((s * 0.47) % 1) * 600,
              delay: apart * 55 + k * SECTION_LAG_MS,
              easing: "linear",
            },
          );
        });
    }
    const box = letterBox.current?.getBoundingClientRect();
    if (box && (box.top < 0 || box.bottom > window.innerHeight)) {
      letterBox.current?.scrollIntoView({
        block: "nearest",
        behavior: reduce ? "auto" : "smooth",
      });
    }
  }
  const isReview = (s: number, p: number) =>
    spots.findIndex((spot) => spot.strand === s && spot.pearl === p);
  // One section of a strand, holding the next section inside it so each hangs from the last.
  // The "strand" layer draws its stem and green pearls; the "reviews" layer, drawn on top,
  // holds only its review pearls, on identical hinges so the two move as one.
  function renderSection(
    s: number,
    k: number,
    layer: "strand" | "reviews",
  ): ReactNode {
    const { pearls } = STRANDS[s];
    const [from, to] = [BOUNDS[s][k], BOUNDS[s][k + 1]];
    const stem = pearls
      .slice(from, Math.min(to + 1, pearls.length))
      .map(([x, y], j) => `${j ? "L" : "M"}${x} ${y}`)
      .join(" ");
    // Two hinges on the same pivot: the outer one takes tap swings, the inner one sways
    return (
      <g
        key={`${layer}-${s}-${k}`}
        data-strand={s}
        data-section={k}
        style={hinge(s, k)}
      >
        <g
          style={sectionStyle(s, k)}
          className="motion-safe:animate-pearl-sway"
        >
          {layer === "strand" ? (
            <>
              <path d={stem} stroke="#5f7f45" strokeWidth="1" fill="none" />
              {pearls.slice(from, to).map(([x, y], j) =>
                isReview(s, from + j) >= 0 ? null : (
                  <g key={`pearl-${s}-${from + j}`}>
                    <circle cx={x} cy={y} r="3.3" fill="#6fa356" />
                    <circle cx={x - 1} cy={y - 1} r="1" fill="#c9e7a8" />
                  </g>
                ),
              )}
            </>
          ) : (
            spots.map((spot, i) =>
              spot.strand === s && spot.pearl >= from && spot.pearl < to
                ? reviewPearl(i)
                : null,
            )
          )}
          {k < SECTIONS - 1 && renderSection(s, k + 1, layer)}
        </g>
      </g>
    );
  }

  // A review's pearl: a button that opens its letter
  function reviewPearl(i: number) {
    const [x, y] = STRANDS[spots[i].strand].pearls[spots[i].pearl];
    const selected = i === open;
    return (
      <g
        key={letters[i].id}
        role="button"
        tabIndex={0}
        aria-label={`Letter from ${letters[i].reviewerName}`}
        aria-pressed={selected}
        onClick={() => pick(i)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            pick(i);
          }
        }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        className="group cursor-pointer transition-transform duration-200 outline-none hover:scale-125 focus-visible:scale-125"
      >
        {/* A larger invisible target, so the pearl is easy to hit with a finger */}
        <circle cx={x} cy={y} r="13" fill="transparent" />
        <circle
          cx={x}
          cy={y}
          r="9"
          fill="none"
          stroke="#e0b452"
          strokeWidth="2"
          className={`transition-opacity ${selected ? "opacity-100" : "opacity-0 group-hover:opacity-60 group-focus-visible:opacity-100"}`}
        />
        <circle cx={x} cy={y} r="6.5" fill="url(#review-pearl)" />
        <circle cx={x - 2} cy={y - 2.2} r="1.8" fill="white" opacity="0.9" />
      </g>
    );
  }

  const letter = letters[open];
  const step = (by: number) =>
    setOpen((i) => (i + by + letters.length) % letters.length);

  return (
    <div className="grid items-start gap-12 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:gap-16">
      <div className="flex flex-col items-center gap-3">
        <p aria-hidden className="font-hand text-2xl">
          tap a pearl to read a letter
        </p>
        <svg
          ref={plant}
          viewBox={`0 -30 ${WIDTH} ${HEIGHT + 30}`}
          className="h-auto w-full max-w-90 overflow-visible max-md:h-115"
        >
          <defs>
            {/* A real pearl: creamy white with a pink-gold sheen toward its edge */}
            <radialGradient id="review-pearl" cx="0.38" cy="0.35" r="0.7">
              <stop offset="0" stopColor="#fffdf7" />
              <stop offset="0.55" stopColor="#efe6d6" />
              <stop offset="0.85" stopColor="#dcc8b4" />
              <stop offset="1" stopColor="#c7a98f" />
            </radialGradient>
            <linearGradient id="pearl-shelf" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#9a7350" />
              <stop offset="0.35" stopColor="#7a5a3c" />
              <stop offset="1" stopColor="#5e4430" />
            </linearGradient>
          </defs>
          {/* Live-edge shelf and the pot on it */}
          <rect
            x="-10"
            y={SHELF_TOP}
            width={WIDTH + 20}
            height={SHELF_DEPTH}
            rx="3"
            fill="url(#pearl-shelf)"
          />
          <rect
            x="-6"
            y={SHELF_TOP + SHELF_DEPTH}
            width={WIDTH + 12}
            height="5"
            fill="black"
            opacity="0.2"
          />
          <path
            d={`M${CENTER - 46} ${RIM} L${CENTER + 46} ${RIM} L${CENTER + 38} ${SHELF_TOP} L${CENTER - 38} ${SHELF_TOP} Z`}
            fill="#ece8df"
          />
          <rect
            x={CENTER - 50}
            y={RIM - 4}
            width="100"
            height="7"
            rx="2.5"
            fill="#f6f3ec"
          />

          {/* The strands, each a chain of hinged sections swaying on its own */}
          {STRANDS.map((_, s) => renderSection(s, 0, "strand"))}
          {/* Review pearls on top, so they're easy to tap, riding the same hinges as their strand */}
          {STRANDS.map((_, s) =>
            spots.some((spot) => spot.strand === s)
              ? renderSection(s, 0, "reviews")
              : null,
          )}

          {MOUND.map(([x, y]) => (
            <g key={`mound-${x}-${y}`}>
              <circle cx={x} cy={y} r="3.8" fill="#649a4c" />
              <circle cx={x - 1.2} cy={y - 1.2} r="1.1" fill="#c9e7a8" />
            </g>
          ))}
        </svg>
      </div>

      {/* The open letter */}
      <div
        ref={letterBox}
        aria-live="polite"
        className="scroll-mt-24 md:sticky md:top-24"
      >
        <figure
          key={letter.id}
          className="motion-safe:animate-chalk relative flex rotate-[-1deg] flex-col gap-4 bg-[#fbfaf5] px-8 pt-9 pb-7 text-[#1b1c16] shadow-[0_1px_2px_rgba(0,0,0,.15),0_10px_24px_rgba(0,0,0,.12)] sm:px-10"
        >
          <p className="font-editorial text-3xl italic">Dear Fable,</p>
          <blockquote className="text-lg leading-relaxed whitespace-pre-line">
            {letter.comment}
          </blockquote>
          <figcaption className="mt-1 text-[11px] font-semibold tracking-[0.24em] text-[#4a4c42] uppercase">
            {letter.reviewerName} · Google review
          </figcaption>
        </figure>
        <div className="text-wall-muted mt-6 flex items-center gap-4 text-sm">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous letter"
            className="border-on-wall/40 flex size-11 cursor-pointer items-center justify-center rounded-full border text-2xl leading-none hover:opacity-80"
          >
            ‹
          </button>
          <span>
            {open + 1} of {letters.length}
          </span>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next letter"
            className="border-on-wall/40 flex size-11 cursor-pointer items-center justify-center rounded-full border text-2xl leading-none hover:opacity-80"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
