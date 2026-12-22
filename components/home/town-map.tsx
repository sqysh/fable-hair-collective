"use client";

import { useRef, type ReactNode } from "react";
import { lessMotion } from "@/lib/motion";

// A hand-drawn style map of downtown Portsmouth, in the same flat earth tones as the storefront:
// Market Square with the North Church steeple, the streets around it out to the mill ponds, the
// Piscataqua River with the Memorial Bridge over to Kittery and a tugboat, Prescott Park and
// Strawbery Banke by the water, and Fable on Pleasant Street by the Court Street corner, with a
// dotted walk to it from the square. Stylized, not to scale. Drawn in a wider frame than the map
// shows, then zoomed out to fit, so the streets carry on past the old edges.
// Tap the steeple to ring the bell, the tugboat to send it up the river, and Fable for directions.

const ROAD = "#fbf8ef";
const ROAD_EDGE = "#d4cbb2";
const LABEL = "#7d7764";

// Streets as [name label position and angle, path]
const STREETS = [
  {
    d: "M-200 150 L20 168 L420 190",
    label: [200, 172, 3],
    name: "CONGRESS ST",
  },
  { d: "M-200 150 L20 168", label: [-170, 146, 4], name: "ISLINGTON ST" },
  { d: "M-200 70 L500 58", label: [-60, 60, -1], name: "HANOVER ST" },
  { d: "M420 190 L568 72", label: [488, 122, -38], name: "MARKET ST" },
  {
    d: "M520 112 C480 60 430 10 360 -100",
    label: [380, -60, 58],
    name: "BOW ST",
  },
  { d: "M420 190 L662 178", label: [560, 178, -3], name: "DANIEL ST" },
  { d: "M556 182 L548 300", label: [561, 200, 94], name: "PENHALLOW" },
  { d: "M-200 312 L40 306 L742 300", label: [316, 298, 0], name: "STATE ST" },
  { d: "M-200 432 L60 426 L786 430", label: [520, 422, 0], name: "COURT ST" },
  { d: "M332 64 L336 432", label: [326, 82, 88], name: "FLEET ST" },
  {
    d: "M176 168 C182 300 192 420 210 600 C216 660 224 710 232 760",
    label: [168, 206, 86],
    name: "MIDDLE ST",
  },
  {
    d: "M176 168 C170 60 160 -40 140 -160",
    label: [158, 120, -84],
    name: "MAPLEWOOD AVE",
  },
  {
    d: "M700 300 C710 350 724 400 742 470 C752 540 760 640 770 760",
    label: [688, 400, 72],
    name: "MARCY ST",
  },
  {
    d: "M456 560 C420 600 380 640 300 668",
    label: [368, 618, -30],
    name: "JUNKINS AVE",
  },
] as const;

// City blocks between the streets: [x, y, width, height]
const BLOCKS = [
  [-180, 86, 150, 52],
  [-10, 86, 160, 58],
  [200, -96, 110, 140],
  [-180, 190, 150, 100],
  [-180, 330, 150, 80],
  [-180, 452, 150, 140],
  [-180, 612, 150, 140],
  [40, 600, 140, 150],
  [500, 600, 240, 150],
  [196, 40, 120, 110],
  [330, 60, 120, 100],
  [460, 110, 70, 50],
  [40, 200, 120, 86],
  [196, 208, 210, 78],
  [452, 206, 200, 78],
  [40, 324, 120, 84],
  [214, 324, 200, 84],
  [456, 324, 230, 84],
  [40, 446, 150, 120],
  [222, 446, 196, 130],
  [466, 446, 250, 130],
] as const;

// Little trees dotted along the streets: [x, y]
const TREES = [
  [-100, 172],
  [-60, 420],
  [100, 680],
  [620, 690],
  [250, -20],
  [120, 150],
  [360, 150],
  [250, 252],
  [520, 290],
  [380, 318],
  [130, 412],
  [380, 412],
  [600, 412],
  [300, 540],
  [560, 540],
];

// Flowers in Prescott Park's gardens: [x, y, color]
const FLOWERS = [
  [726, 330, "#d98c6a"],
  [736, 352, "#e0b452"],
  [744, 376, "#d98c6a"],
  [752, 398, "#c9a0c9"],
  [734, 392, "#e0b452"],
] as const;

// The walk from Market Square down Pleasant Street to the door
const WALK = "M432 200 C436 262 440 330 446 380";

export function TownMap({
  directionsUrl,
  children,
}: {
  directionsUrl: string;
  // The map key: set into the map's lower-left corner on wider screens, under it on phones
  children?: ReactNode;
}) {
  const bell = useRef<SVGGElement>(null);
  const tug = useRef<SVGGElement>(null);
  const reduce = lessMotion;

  function ringBell() {
    if (reduce()) return;
    bell.current?.animate(
      [0, 14, -11, 8, -5, 2, 0].map((deg) => ({ rotate: `${deg}deg` })),
      { duration: 1100, easing: "ease-out" },
    );
  }

  function sendTug() {
    if (reduce()) return;
    tug.current?.animate(
      [
        { translate: "0 0" },
        { translate: "-14px -24px", offset: 0.45 },
        { translate: "-14px -24px", offset: 0.55 },
        { translate: "0 0" },
      ],
      { duration: 3200, easing: "ease-in-out" },
    );
  }

  return (
    <div className="relative -rotate-1 bg-[#efe8d6] p-3 shadow-[0_1px_2px_rgba(0,0,0,.12),0_14px_36px_rgba(0,0,0,.12)] sm:p-4">
      <svg
        viewBox="0 0 900 600"
        role="group"
        aria-label="Illustrated map of downtown Portsmouth: Fable is at 92 Pleasant Street, by the Court Street corner, a short walk south of Market Square"
        className="h-auto w-full"
      >
        <g transform="translate(126 84) scale(0.72)">
          {/* Everything but the directions link is drawing only; screen readers get the
              description on the map instead of a jumble of street names */}
          <g aria-hidden>
            {/* Land and the river */}
            <rect x="-200" y="-160" width="1320" height="940" fill="#efe8d6" />
            <path
              d="M330 -160 C400 -70 440 -30 470 0 C520 50 560 90 640 150 C680 180 690 200 700 230 C730 290 760 330 790 450 C800 500 800 560 806 600 C810 650 820 700 830 780 L1000 780 L1000 -160 Z"
              fill="#9db7b1"
            />
            <path
              d="M330 -160 C400 -70 440 -30 470 0 C520 50 560 90 640 150 C680 180 690 200 700 230 C730 290 760 330 790 450 C800 500 800 560 806 600 C810 650 820 700 830 780"
              fill="none"
              stroke="#7f9f98"
              strokeWidth="3"
            />
            {[
              [800, 120],
              [840, 260],
              [860, 420],
              [830, 540],
            ].map(([x, y]) => (
              <path
                key={`${x}-${y}`}
                d={`M${x} ${y} q8 -5 16 0 q8 5 16 0`}
                stroke="#c9dcd6"
                strokeWidth="2"
                fill="none"
              />
            ))}

            {/* Kittery, Maine across the river, and the mill ponds */}
            <path
              d="M1000 -160 C985 0 1010 200 990 300 C978 450 1004 600 994 780 L1120 780 L1120 -160 Z"
              fill="#efe8d6"
            />
            <path
              d="M1000 -160 C985 0 1010 200 990 300 C978 450 1004 600 994 780"
              fill="none"
              stroke="#7f9f98"
              strokeWidth="3"
            />
            <ellipse cx="30" cy="-112" rx="180" ry="44" fill="#9db7b1" />
            <ellipse cx="320" cy="712" rx="150" ry="52" fill="#9db7b1" />

            {/* City blocks */}
            {BLOCKS.map(([x, y, w, h]) => (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width={w}
                height={h}
                rx="6"
                fill="#dcdcc0"
              />
            ))}

            {/* Strawbery Banke, the old neighborhood south of Court Street */}
            <rect
              x="474"
              y="452"
              width="234"
              height="118"
              rx="6"
              fill="#c3cf9f"
            />

            {/* Prescott Park, by the water */}
            <path
              d="M712 306 L744 304 C756 340 768 380 778 424 L744 426 C736 390 724 346 712 306 Z"
              fill="#a9bf86"
            />
            {FLOWERS.map(([x, y, color]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill={color} />
            ))}

            {/* Streets: edge, then road */}
            {STREETS.map(({ d }) => (
              <path
                key={`edge-${d}`}
                d={d}
                stroke={ROAD_EDGE}
                strokeWidth="18"
                strokeLinecap="round"
                fill="none"
              />
            ))}
            <path
              d="M420 190 C426 280 436 400 452 600 C456 650 462 710 470 780"
              stroke={ROAD_EDGE}
              strokeWidth="20"
              strokeLinecap="round"
              fill="none"
            />
            {STREETS.map(({ d }) => (
              <path
                key={`road-${d}`}
                d={d}
                stroke={ROAD}
                strokeWidth="14"
                strokeLinecap="round"
                fill="none"
              />
            ))}
            <path
              d="M420 190 C426 280 436 400 452 600 C456 650 462 710 470 780"
              stroke={ROAD}
              strokeWidth="16"
              strokeLinecap="round"
              fill="none"
            />

            {/* Memorial Bridge over the river */}
            <rect x="742" y="290" width="252" height="16" fill="#cfc8b8" />
            {[760, 800, 840, 880, 920, 960].map((x) => (
              <rect
                key={x}
                x={x}
                y="286"
                width="4"
                height="24"
                fill="#9c9585"
              />
            ))}

            {/* Market Square */}
            <circle
              cx="420"
              cy="190"
              r="22"
              fill={ROAD}
              stroke={ROAD_EDGE}
              strokeWidth="2"
            />

            {/* Trees */}
            {TREES.map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="7" fill="#7f9a5a" />
                <circle cx={x - 2} cy={y - 2} r="3" fill="#9db474" />
              </g>
            ))}

            {/* Street names */}
            {STREETS.map(({ name, label: [x, y, angle] }) => (
              <text
                key={name}
                x={x}
                y={y}
                transform={`rotate(${angle} ${x} ${y})`}
                fill={LABEL}
                fontSize="15"
                fontWeight="600"
                letterSpacing="2.5"
              >
                {name}
              </text>
            ))}
            <text
              x="417"
              y="244"
              transform="rotate(84 417 244)"
              fill={LABEL}
              fontSize="15"
              fontWeight="600"
              letterSpacing="2.5"
            >
              PLEASANT ST
            </text>
            <text
              x="612"
              y="22"
              transform="rotate(44 612 22)"
              fill="#5e7f78"
              fontSize="19"
              fontStyle="italic"
              letterSpacing="3"
            >
              Piscataqua River
            </text>
            <text
              x="750"
              y="280"
              fill="#5e7f78"
              fontSize="12"
              fontWeight="600"
              letterSpacing="1.5"
            >
              MEMORIAL BRIDGE
            </text>
            <text
              x="790"
              y="318"
              transform="rotate(70 790 318)"
              fill="#4f6b2e"
              fontSize="16"
              fontStyle="italic"
            >
              Prescott Park
            </text>

            {/* The walk from the square to the door */}
            <path
              d={WALK}
              stroke="#c27a4f"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="1 9"
              fill="none"
              className="motion-safe:animate-map-walk"
            />

            {/* North Church; tap the steeple to ring the bell */}
            <g onClick={ringBell} className="cursor-pointer">
              {/* A generous tap area around the church, which is small on screen */}
              <rect x="414" y="66" width="74" height="122" fill="transparent" />
              <rect
                x="434"
                y="150"
                width="34"
                height="30"
                fill="#f6f3ec"
                stroke="#b9b29f"
              />
              <rect
                x="444"
                y="118"
                width="14"
                height="34"
                fill="#f6f3ec"
                stroke="#b9b29f"
              />
              <path d="M444 118 L451 86 L458 118 Z" fill="#8a9a9c" />
              <line
                x1="451"
                y1="86"
                x2="451"
                y2="76"
                stroke="#8a9a9c"
                strokeWidth="2"
              />
              <g
                ref={bell}
                style={{ transformBox: "fill-box", transformOrigin: "top" }}
              >
                <path
                  d="M447 128 Q451 122 455 128 L456 136 L446 136 Z"
                  fill="#c9a24e"
                />
              </g>
            </g>
            <text
              x="420"
              y="230"
              textAnchor="middle"
              fill="#4a4737"
              fontSize="18"
              fontStyle="italic"
            >
              Market Square
            </text>

            {/* Tugboat on the river; tap to send it up the river and back */}
            <g onClick={sendTug} className="cursor-pointer">
              <g ref={tug}>
                {/* A generous tap area that travels with the tug, which is small and bobbing */}
                <rect
                  x="782"
                  y="170"
                  width="108"
                  height="84"
                  fill="transparent"
                />
                <g className="motion-safe:animate-tug-bob">
                  <path
                    d="M806 214 L866 214 L858 230 L814 230 Z"
                    fill="#b5533c"
                  />
                  <rect x="822" y="200" width="24" height="14" fill="#f1ece2" />
                  <rect x="826" y="204" width="6" height="5" fill="#7f9f98" />
                  <rect x="836" y="204" width="6" height="5" fill="#7f9f98" />
                  <rect x="848" y="194" width="6" height="20" fill="#2a2a28" />
                  <rect x="848" y="194" width="6" height="4" fill="#b5533c" />
                  <path
                    d="M802 234 q10 -4 20 0 q10 4 20 0"
                    stroke="#c9dcd6"
                    strokeWidth="2"
                    fill="none"
                  />
                </g>
              </g>
            </g>
          </g>
          {/* Fable: the little white door, pinned; tap for directions */}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            // Starts with the card's own words, so voice control users can say what they see
            aria-label="Fable 92 Pleasant St, directions"
            className="group outline-none"
          >
            <circle
              cx="460"
              cy="372"
              r="16"
              fill="#e0b452"
              opacity="0.35"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              className="motion-safe:animate-map-ping"
            />
            <rect
              x="450"
              y="372"
              width="20"
              height="28"
              rx="2"
              fill="#f7f6f0"
              stroke="#b9b29f"
            />
            <rect x="454" y="377" width="12" height="9" fill="#2e3430" />
            <circle cx="453" cy="390" r="1.4" fill="#b08a3e" />
            <path
              d="M460 312 C448 312 440 321 440 332 C440 346 460 364 460 364 C460 364 480 346 480 332 C480 321 472 312 460 312 Z"
              fill="#c9a24e"
              stroke="#8f6d2a"
              strokeWidth="1.5"
              className="transition-transform duration-200 group-hover:-translate-y-1 group-focus-visible:-translate-y-1"
            />
            <circle cx="460" cy="331" r="7" fill="#f6f3ec" />
            <g className="transition-transform duration-200 group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
              <rect
                x="486"
                y="344"
                width="156"
                height="58"
                rx="5"
                fill="#fbfaf5"
                stroke="#d6d0bd"
                // A clear outline when the link has keyboard focus
                className="group-focus-visible:stroke-[#3f4a1f] group-focus-visible:stroke-3"
              />
              {/* One text with a space between the lines, so it reads as "Fable 92 Pleasant St"
                  and matches the link's name */}
              <text x="498" y="370">
                <tspan
                  fill="#1b1c16"
                  fontSize="25"
                  fontStyle="italic"
                  fontFamily="var(--font-bodoni), serif"
                >
                  Fable
                </tspan>{" "}
                <tspan
                  x="498"
                  y="390"
                  fill="#6a6656"
                  fontSize="13"
                  fontWeight="600"
                  letterSpacing="1.2"
                >
                  92 PLEASANT ST
                </tspan>
              </text>
            </g>
          </a>
          <g aria-hidden>
            {/* Place names on the water and across it */}
            <text
              x="1046"
              y="120"
              transform="rotate(90 1046 120)"
              fill={LABEL}
              fontSize="16"
              fontWeight="600"
              letterSpacing="3"
            >
              KITTERY, MAINE
            </text>
            <text
              x="-40"
              y="-86"
              fill="#5e7f78"
              fontSize="17"
              fontStyle="italic"
            >
              North Mill Pond
            </text>
            <text
              x="250"
              y="700"
              fill="#5e7f78"
              fontSize="17"
              fontStyle="italic"
            >
              South Mill Pond
            </text>
            <text
              x="514"
              y="516"
              fill="#4f6b2e"
              fontSize="16"
              fontStyle="italic"
            >
              Strawbery Banke
            </text>
          </g>
        </g>

        {/* Compass */}
        <g aria-hidden transform="translate(64 62)">
          <circle r="22" fill="#f6f3ec" stroke="#cfc6ad" />
          <path d="M0 -16 L5 0 L0 16 L-5 0 Z" fill="#c27a4f" />
          <path d="M0 0 L5 0 L0 16 L-5 0 Z" fill="#8a8470" />
          <text
            y="-26"
            textAnchor="middle"
            fill={LABEL}
            fontSize="15"
            fontWeight="700"
          >
            N
          </text>
        </g>

        {/* Folds in the paper */}
        <rect x="299" width="2" height="600" fill="#000" opacity="0.05" />
        <rect x="599" width="2" height="600" fill="#000" opacity="0.05" />
        <rect y="299" width="900" height="2" fill="#000" opacity="0.04" />
      </svg>
      <p
        aria-hidden
        className="font-hand text-muted pointer-events-none absolute -top-9 right-2 text-2xl"
      >
        tap the church, the tug, or us
      </p>
      {children && (
        <div className="mt-3 bg-[#fbfaf5] p-6 text-[#1b1c16] shadow-[0_1px_2px_rgba(0,0,0,.12)] sm:p-7 lg:absolute lg:bottom-10 lg:left-10 lg:mt-0 lg:w-84 lg:rotate-1 lg:shadow-[0_2px_4px_rgba(0,0,0,.12),0_12px_28px_rgba(0,0,0,.14)]">
          {children}
        </div>
      )}
    </div>
  );
}
