"use client";

import { useState } from "react";
import { FigTree, Monstera } from "@/components/plants";
import { useBlip } from "@/lib/use-blip";
import { CoffeeTable } from "@/components/waiting-room/coffee-table";
import { Couch } from "@/components/waiting-room/couch";

// The scene is drawn on a 760 × 420 grid, with the floor line along the bottom edge. The plants
// and furniture are the home page's own drawings, placed over it by percentages of that grid
const W = 760;
const H = 420;
const place = (x: number, y: number, w: number, h?: number) => ({
  left: `${(x / W) * 100}%`,
  top: `${(y / H) * 100}%`,
  width: `${(w / W) * 100}%`,
  ...(h ? { height: `${(h / H) * 100}%` } : {}),
});

// Windows across the street: a grid of panes centered between x0 and x1
function windowGrid(
  x0: number,
  x1: number,
  y: number,
  rows: number,
  w: number,
  h: number,
  gap: number,
) {
  const across = Math.floor((x1 - x0 + gap) / (w + gap));
  const start = x0 + (x1 - x0 - (across * w + (across - 1) * gap)) / 2;
  return Array.from({ length: rows * across }, (_, i) => ({
    x: start + (i % across) * (w + gap),
    y: y + Math.floor(i / across) * (h + 26),
    w,
    h,
  }));
}

// The three buildings across Pleasant Street: [left, right, top, siding, cornice, panes, glass]
const BUILDINGS = [
  {
    x0: 182,
    x1: 392,
    top: 78,
    fill: "#cfc8b6",
    siding: "#bdb5a1",
    cornice: "#ece9df",
    panes: windowGrid(196, 380, 108, 2, 34, 62, 30),
    glass: "#4b5651",
  },
  {
    x0: 392,
    x1: 604,
    top: 56,
    fill: "#a8705b",
    cornice: "#e4ddcf",
    panes: windowGrid(408, 590, 92, 3, 30, 48, 30),
    glass: "#3f4946",
  },
  {
    x0: 604,
    x1: 738,
    top: 92,
    fill: "#b9c0ad",
    siding: "#a7af9b",
    cornice: "#ece9df",
    panes: windowGrid(614, 736, 124, 2, 34, 62, 28),
    glass: "#4b5651",
  },
];

const BEAMS = [274, 404, 534, 664];

// The About page's title band: inside the salon, looking out through the big front window onto
// Pleasant Street. The front door on the left (terracotta on the inside, with the "Fable" decal on
// its glass reading backwards, as does the logo on the window), the monstera, the cognac couch
// with the coffee table in front, and the fig. After dark (with the site's dark colors) it's evening outside, with lit windows across
// the street. The plants rustle when tapped, the track lights switch, and the mints still jump.
export function FrontWindow({ className = "" }: { className?: string }) {
  const [lightsOn, setLightsOn] = useState(true);
  const monstera = useBlip(1200);
  const fig = useBlip(1200);

  return (
    <div
      aria-hidden
      style={{ aspectRatio: `${W} / ${H}` }}
      className={`relative ${className}`}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        overflow="visible"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="front-window-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9e6ea" />
            <stop offset="1" stopColor="#f1efe6" />
          </linearGradient>
          <linearGradient id="front-window-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff4d6" stopOpacity="0.5" />
            <stop offset="1" stopColor="#fff4d6" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="front-window-shadow">
            <stop offset="0" stopColor="#000" stopOpacity="0.45" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <clipPath id="front-window-glass">
            <rect x="182" y="30" width="556" height="328" />
          </clipPath>
        </defs>

        {/* The front door from inside: white trim, terracotta door, the transom above */}
        <rect x="6" y="22" width="140" height="398" fill="#ece9e0" />
        <rect
          x="18"
          y="34"
          width="116"
          height="52"
          fill="url(#front-window-sky)"
        />
        <rect
          x="18"
          y="34"
          width="116"
          height="52"
          fill="#16203a"
          className="opacity-0 transition-opacity duration-700 dark:opacity-100"
        />
        <rect
          x="18"
          y="34"
          width="116"
          height="52"
          fill="none"
          stroke="#dcd8cd"
          strokeWidth="3"
        />
        <rect x="18" y="94" width="116" height="326" fill="#c8613f" />
        {/* Its glass, with the decal seen from behind */}
        <rect x="34" y="120" width="84" height="116" fill="#c3d0cd" />
        <rect
          x="34"
          y="120"
          width="84"
          height="116"
          fill="#1b2536"
          className="opacity-0 transition-opacity duration-700 dark:opacity-100"
        />
        <path
          d="M34 200 L62 120 H76 L48 236 H34 Z"
          fill="#fff"
          opacity="0.25"
        />
        <g
          transform="translate(152 0) scale(-1 1)"
          fill="#fff"
          opacity="0.9"
          textAnchor="middle"
          className="font-editorial"
        >
          <text x="76" y="182" fontSize="22" fontStyle="italic">
            Fable
          </text>
          <text x="76" y="198" fontSize="7.5">
            Hair Collective
          </text>
        </g>
        <rect
          x="34"
          y="120"
          width="84"
          height="116"
          fill="none"
          stroke="#a94f31"
          strokeWidth="3"
        />
        {/* Three wide panels below, brass hinges on the left, the deadbolt and knob on the right */}
        {[
          [254, 40],
          [306, 40],
          [358, 48],
        ].map(([y, h]) => (
          <rect
            key={y}
            x="34"
            y={y}
            width="84"
            height={h}
            fill="none"
            stroke="#a94f31"
            strokeWidth="2.5"
          />
        ))}
        <rect x="19" y="140" width="3" height="18" fill="#c9a24e" />
        <rect x="19" y="340" width="3" height="18" fill="#c9a24e" />
        <circle cx="122" cy="266" r="3.5" fill="#b38a3c" />
        <circle cx="122" cy="296" r="5.5" fill="#c9a24e" />
        <circle cx="120.5" cy="294.5" r="1.8" fill="#f1d589" />

        {/* The big window, and Pleasant Street through it */}
        <rect x="168" y="16" width="584" height="356" fill="#ece9e0" />
        <g clipPath="url(#front-window-glass)">
          <rect
            x="182"
            y="30"
            width="556"
            height="328"
            fill="url(#front-window-sky)"
          />
          {BUILDINGS.map(
            ({ x0, x1, top, fill, siding, cornice, panes, glass }) => (
              <g key={x0}>
                <rect
                  x={x0}
                  y={top}
                  width={x1 - x0}
                  height={300 - top}
                  fill={fill}
                />
                {siding &&
                  Array.from(
                    { length: Math.floor((300 - top - 8) / 9) },
                    (_, i) => (
                      <path
                        key={i}
                        d={`M${x0} ${top + 8 + i * 9} H${x1}`}
                        stroke={siding}
                        strokeWidth="1"
                      />
                    ),
                  )}
                <rect
                  x={x0 - 6}
                  y={top - 8}
                  width={x1 - x0 + 12}
                  height="10"
                  fill={cornice}
                />
                {panes.map(({ x, y, w, h }) => (
                  <g key={`${x}-${y}`}>
                    <rect
                      x={x - 3}
                      y={y - 3}
                      width={w + 6}
                      height={h + 6}
                      fill={cornice}
                    />
                    <rect x={x} y={y} width={w} height={h} fill={glass} />
                    <path
                      d={`M${x + w / 2} ${y} V${y + h}`}
                      stroke={cornice}
                      strokeWidth="2"
                    />
                  </g>
                ))}
              </g>
            ),
          )}
          {/* The far curb, the road with its center line, then the brick sidewalk out front */}
          <rect x="182" y="292" width="556" height="8" fill="#d6d2c7" />
          <rect x="182" y="300" width="556" height="30" fill="#6f6c66" />
          <path
            d="M200 315 H250 M300 315 H350 M400 315 H450 M500 315 H550 M600 315 H650 M700 315 H738"
            stroke="#e8d9a0"
            strokeWidth="2"
            opacity="0.6"
          />
          <rect x="182" y="328" width="556" height="5" fill="#a9a69d" />
          <rect x="182" y="333" width="556" height="25" fill="#9a6050" />
          {[336, 342, 348, 354].map((y) => (
            <path
              key={y}
              d={`M182 ${y} H738`}
              stroke="#7d4a3c"
              strokeWidth="0.8"
              opacity="0.6"
            />
          ))}
          {/* A little haze, since it's through the glass */}
          <rect
            x="182"
            y="30"
            width="556"
            height="328"
            fill="#f4f6f2"
            opacity="0.22"
          />

          {/* Evening: the street goes dark, a moon and a few stars come out, rooms light up
              across the road and the street light pools on the sidewalk */}
          <g className="opacity-0 transition-opacity duration-700 dark:opacity-100">
            <rect
              x="182"
              y="30"
              width="556"
              height="328"
              fill="#0e1626"
              opacity="0.62"
              style={{ mixBlendMode: "multiply" }}
            />
            <rect
              x="182"
              y="30"
              width="556"
              height="328"
              fill="#0b1220"
              opacity="0.35"
            />
            <circle cx="300" cy="50" r="10" fill="#f3efe0" />
            <circle cx="305" cy="46" r="9" fill="#16203a" />
            {[
              [240, 50, 1],
              [350, 40, 0.8],
              [560, 44, 1],
              [626, 64, 0.8],
            ].map(([cx, cy, r]) => (
              <circle key={cx} cx={cx} cy={cy} r={r} fill="#fff" />
            ))}
            <ellipse
              cx="520"
              cy="345"
              rx="150"
              ry="26"
              fill="#ffd98a"
              opacity="0.22"
            />
            {BUILDINGS.flatMap(({ panes }) => panes).map(
              ({ x, y, w, h }, i) =>
                // About a third of the rooms stay dark
                i % 3 !== 0 && (
                  <rect
                    key={`${x}-${y}`}
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    fill="#f4c76e"
                    opacity={i % 2 ? 0.95 : 0.7}
                  />
                ),
            )}
          </g>

          {/* The logo decal on the glass, read from inside, so backwards */}
          <image
            href="/logo-white.svg"
            x="390"
            y="142"
            width="140"
            height="123"
            opacity="0.85"
            transform="translate(920 0) scale(-1 1)"
          />
          {/* Reflections on the glass, by day */}
          <path
            d="M240 358 L360 30 H420 L300 358 Z M470 358 L590 30 H612 L492 358 Z"
            fill="#fff"
            className="opacity-12 transition-opacity duration-700 dark:opacity-0"
          />
        </g>
        {/* Transom bar, glass edge and the sill */}
        <rect x="182" y="106" width="556" height="12" fill="#ece9e0" />
        <rect
          x="182"
          y="30"
          width="556"
          height="328"
          fill="none"
          stroke="#dcd8cd"
          strokeWidth="3"
        />
        <rect x="160" y="366" width="600" height="10" fill="#f4f1ea" />
        <rect
          x="160"
          y="376"
          width="600"
          height="3"
          fill="#000"
          opacity="0.12"
        />

        {/* Track lights just inside the glass: tap to switch them */}
        <g
          onClick={() => setLightsOn((on) => !on)}
          className="pointer-events-auto cursor-pointer"
        >
          <rect x="200" y="118" width="520" height="30" fill="transparent" />
          <rect x="200" y="126" width="520" height="4" rx="2" fill="#2a2a27" />
          <g
            className={`transition-opacity duration-500 motion-reduce:transition-none ${lightsOn ? "opacity-100" : "opacity-0"}`}
          >
            {BEAMS.map((x) => (
              <path
                key={x}
                d={`M${x - 12} 142 L${x - 42} 330 H${x + 42} L${x + 12} 142 Z`}
                fill="url(#front-window-beam)"
              />
            ))}
          </g>
          {BEAMS.map((x) => (
            <path key={x} d={`M${x - 6} 130 h12 l3 12 h-18 Z`} fill="#2a2a27" />
          ))}
        </g>

        {/* Shadows on the floor under the plants, the couch and the table */}
        {[
          [276, 438, 80, 8],
          [470, 424, 190, 9],
          [475, 448, 120, 7],
          [690, 442, 60, 7],
        ].map(([cx, cy, rx, ry]) => (
          <ellipse
            key={cx + cy}
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="url(#front-window-shadow)"
          />
        ))}
      </svg>

      {/* The monstera on the left, in front of the glass. Through the splits in its leaves is the
          street by day and the night outside after dark */}
      <span
        key={`monstera-${monstera.count}`}
        onClick={monstera.trigger}
        style={place(176, 186, 200, 250)}
        className={`pointer-events-auto absolute origin-bottom cursor-pointer text-[#d4d8cd] dark:text-[#1c2433] ${monstera.count ? "motion-safe:animate-rustle" : ""}`}
      >
        <Monstera
          id="about-monstera"
          behind="currentColor"
          className="h-full w-full"
        />
      </span>

      {/* The couch under the window, and the coffee table in front of it */}
      <div style={place(300, 282, 340)} className="absolute">
        <Couch className="w-full" />
      </div>
      <div style={place(370, 364, 210)} className="absolute">
        <CoffeeTable className="w-full" />
      </div>

      {/* The fiddle-leaf fig on the right */}
      <span
        key={`fig-${fig.count}`}
        onClick={fig.trigger}
        style={place(636, 44, 120, 400)}
        className={`pointer-events-auto absolute origin-bottom cursor-pointer ${fig.count ? "motion-safe:animate-rustle" : ""}`}
      >
        <FigTree className="h-full w-full" />
      </span>
    </div>
  );
}
