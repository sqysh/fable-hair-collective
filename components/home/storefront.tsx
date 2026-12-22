"use client";

// The storefront around the front door, drawn from the salon's photo: sidewalk, window, pillar, steps, sign, and the room inside.
// A few pieces respond to a tap: the hanging sign swings, the chalkboard changes its message, the
// window lights come up, and the street lamp switches on and off.

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { hoursSummary } from "@/lib/hours";
import { lessMotion, useLessMotion } from "@/lib/motion";
import { useSalonStatus } from "@/lib/salon-clock";

// Height of the ground (street, curb, brick) under the storefront wall, in px
export const SIDEWALK_HEIGHT = 88;

// The sidewalk's brick pavers, seen at a low angle: rows farther from you (near the wall) look
// thinner, so they grow toward the curb. Weathered, dusty reds with the odd grayed paver.
const PAVER_ROWS = [3, 3.4, 3.9, 4.4, 5, 5.6, 6.4, 7.3, 8.3, 9.4];
const PAVER_AREA = SIDEWALK_HEIGHT - 28;
const PAVER_SHADES = [
  "#8f5848",
  "#7f4d40",
  "#996251",
  "#86584d",
  "#7a4a3e",
  "#a06a58",
  "#8b5a4f",
  "#8e7268",
];

const paverRows = (() => {
  const scale = PAVER_AREA / PAVER_ROWS.reduce((sum, h) => sum + h, 0);
  let y = 10;
  return PAVER_ROWS.map((raw, row) => {
    const h = raw * scale;
    const w = h * 3.2;
    const joint = Math.max(0.6, h * 0.12);
    // Each row repeats five pavers in different shades, shifted so joints never line up row to row
    const pavers = Array.from(
      { length: 5 },
      (_, i) => PAVER_SHADES[(i * 3 + row * 5) % PAVER_SHADES.length],
    );
    const shift = (row % 2) * (w / 2) + ((row * 7) % 5) * w * 0.13;
    const rowData = { y, h, w, joint, pavers, shift };
    y += h;
    return rowData;
  });
})();

// Downtown Portsmouth: brick pavers, a granite curb and a strip of street, seen straight on
export function Sidewalk() {
  const curbTop = 10 + PAVER_AREA;
  return (
    <svg
      aria-hidden
      className="shortest:scale-y-50 absolute inset-x-0 bottom-0 w-full origin-bottom"
      style={{ height: SIDEWALK_HEIGHT + 10 }}
    >
      <defs>
        {paverRows.map(({ h, w, joint, pavers, shift }, row) => (
          <pattern
            key={row}
            id={`paver-row-${row}`}
            width={w * pavers.length}
            height={h}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${shift} 0)`}
          >
            <rect width={w * pavers.length} height={h} fill="#b8a58c" />
            {pavers.map((fill, i) => (
              <rect
                key={i}
                x={i * w + joint / 2}
                y={joint / 2}
                width={w - joint}
                height={h - joint}
                fill={fill}
              />
            ))}
          </pattern>
        ))}
        {/* Long-period blotches so the pavers look worn rather than printed */}
        <pattern
          id="paver-wear"
          width="640"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <ellipse cx="90" cy="34" rx="70" ry="10" fill="#000" opacity="0.07" />
          <ellipse cx="330" cy="18" rx="50" ry="6" fill="#fff" opacity="0.05" />
          <ellipse
            cx="470"
            cy="44"
            rx="90"
            ry="12"
            fill="#000"
            opacity="0.06"
          />
          <ellipse cx="600" cy="22" rx="40" ry="7" fill="#000" opacity="0.05" />
        </pattern>
        {/* Granite: pale gray with dark and light flecks */}
        <pattern
          id="granite"
          width="23"
          height="11"
          patternUnits="userSpaceOnUse"
        >
          <rect width="23" height="11" fill="#a8a9a1" />
          <rect x="3" y="2" width="1.2" height="1.2" fill="#6f706a" />
          <rect x="11" y="6" width="1" height="1" fill="#5f605a" />
          <rect x="17" y="3" width="1.4" height="1" fill="#c9cac2" />
          <rect x="7" y="8" width="1" height="1.2" fill="#c4c5bd" />
          <rect x="20" y="8" width="1" height="1" fill="#7a7b74" />
        </pattern>
        <pattern
          id="asphalt"
          width="17"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <rect width="17" height="9" fill="#34362f" />
          <rect x="4" y="2" width="1" height="1" fill="#44463e" />
          <rect x="12" y="6" width="1" height="1" fill="#2a2c26" />
        </pattern>
        <pattern
          id="curb-joints"
          width="150"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <rect x="149" width="1.2" height="14" fill="#7d7e77" />
        </pattern>
      </defs>
      {/* Stone base where the wall meets the sidewalk */}
      <rect y="0" width="100%" height="10" fill="url(#granite)" />
      <rect y="0" width="100%" height="10" fill="#000" opacity="0.25" />
      <rect y="0" width="100%" height="1.5" fill="#9fa098" />
      {/* Pavers, row by row, worn, with the building's shadow along the wall */}
      {paverRows.map(({ y, h }, row) => (
        <rect
          key={row}
          y={y}
          width="100%"
          height={h}
          fill={`url(#paver-row-${row})`}
        />
      ))}
      <rect y="10" width="100%" height={PAVER_AREA} fill="url(#paver-wear)" />
      <rect y="10" width="100%" height="6" fill="#000" opacity="0.22" />
      <rect y="10" width="100%" height="2" fill="#000" opacity="0.2" />
      {/* Granite curb: its top edge, then the face toward the street */}
      <rect y={curbTop} width="100%" height="4" fill="#c3c4bb" />
      <rect y={curbTop + 4} width="100%" height="10" fill="url(#granite)" />
      <rect y={curbTop} width="100%" height="14" fill="url(#curb-joints)" />
      <rect
        y={curbTop + 13}
        width="100%"
        height="1"
        fill="#000"
        opacity="0.3"
      />
      {/* The street, darker in the gutter */}
      <rect y={curbTop + 14} width="100%" height="14" fill="url(#asphalt)" />
      <rect
        y={curbTop + 14}
        width="100%"
        height="3"
        fill="#000"
        opacity="0.25"
      />
      {/* Dims the street a touch at night */}
      <rect
        width="100%"
        height="100%"
        className="fill-black/0 dark:fill-black/25"
      />
    </svg>
  );
}

// The big shop window left of the door, as tall as the entry, with a transom pane across the top,
// on a glass-block base. Glass, sill and base add up to the door plus its steps at each size,
// so the tops line up
// Calls `onChange(true)` now and `onChange(false)` after `ms`, restarting the clock on each call
export function useBlip(ms: number) {
  const [on, setOn] = useState(false);
  const [count, setCount] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const trigger = () => {
    setOn(true);
    setCount((n) => n + 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), ms);
  };
  return { on, count, trigger };
}

export function ShopWindow() {
  // A tap brings the track lights up for a moment and sets the plants rustling. While the salon is
  // closed the lights are off and the shop is dark; a tap still flicks them on for a moment
  const lights = useBlip(1400);
  const status = useSalonStatus();
  const dark = status !== null && !status.open && !lights.on;
  return (
    <div
      aria-hidden
      className="pointer-events-auto flex w-100 shrink-0 flex-col"
    >
      <div className="relative h-98.5 border-10 border-[#d4d5ce] bg-[#26302b] shadow-[inset_0_0_0_2px_#b9bab1] sm:h-120 md:h-139">
        {/* The transom pane across the top, level with the one over the door */}
        <div className="absolute inset-x-0 top-[17%] h-2 bg-[#d4d5ce] shadow-[0_1px_0_#b9bab1]" />
        {/* Track lighting along the ceiling, each spot throwing a soft cone of warm light */}
        <div
          className={`absolute inset-x-[8%] top-[22%] transition-opacity duration-500 ${lights.on ? "opacity-100" : dark ? "opacity-0" : "opacity-70"}`}
        >
          <div className="h-0.75 rounded-full bg-[#d8d4c8]" />
          <div className="flex justify-around">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <span
                  className={`h-2.5 w-3.5 rounded-b-md bg-[#d8d4c8] ${i % 2 ? "rotate-12" : "-rotate-12"}`}
                />
                <span
                  className={`h-16 w-14 bg-[linear-gradient(to_bottom,rgba(255,240,205,0.22),transparent)] transition-[filter] duration-500 [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)] ${lights.on ? "brightness-[2.2]" : ""}`}
                />
              </div>
            ))}
          </div>
        </div>
        {/* Plants just inside the glass: a fiddle-leaf fig on the left, a monstera on the right */}
        <span
          key={`fig-${lights.count}`}
          className={`absolute bottom-0 left-[5%] h-[76%] w-[26%] origin-bottom ${lights.count ? "motion-safe:animate-rustle" : ""}`}
        >
          <FigTree className="h-full w-full opacity-90" />
        </span>
        <span
          key={`monstera-${lights.count}`}
          className={`absolute right-[7%] bottom-0 h-[40%] w-[32%] origin-bottom [animation-delay:120ms] ${lights.count ? "motion-safe:animate-rustle" : ""}`}
        >
          <Monstera id="window-monstera" className="h-full w-full opacity-90" />
        </span>
        {/* The shop after hours: the room goes dark behind the glass */}
        <div
          className={`pointer-events-none absolute inset-0 bg-[#0b0e0c] transition-opacity duration-700 ${dark ? "opacity-55" : "opacity-0"}`}
        />
        {/* Reflections of the street on the glass */}
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.09)_30%,rgba(255,255,255,0.09)_44%,transparent_44%,transparent_58%,rgba(255,255,255,0.05)_58%,rgba(255,255,255,0.05)_64%,transparent_64%)]" />
        {/* The whole pane takes the tap */}
        <span
          onClick={lights.trigger}
          className="absolute inset-0 cursor-pointer"
        />
      </div>
      {/* Stone sill */}
      <div className="-mx-1.5 h-2.5 bg-[#c3c4bb] shadow-[inset_0_-2px_0_#9fa098]" />
      <svg className="h-25 w-full sm:h-32.5">
        <defs>
          <pattern
            id="glass-block"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <rect width="28" height="28" fill="#9aa5a1" />
            <rect x="1.5" y="1.5" width="25" height="25" fill="#cdd5d2" />
            <rect x="5" y="5" width="18" height="18" fill="#dfe5e2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#glass-block)" />
        <rect width="100%" height="4" fill="#d4d5ce" />
      </svg>
    </div>
  );
}

// Shapes for the plants in the shop window, worked out once with rounded numbers so the server
// and the browser draw the same thing
const r1 = (n: number) => Math.round(n * 10) / 10;

// A fiddle leaf pointing up from its stem at (0, 0): narrow at the base, broad and rounded at
// the tip, with a midrib and three pairs of side veins
function fiddleLeaf(w: number, l: number) {
  const outline = `M0 0 C${r1(w * 0.4)} ${r1(-l * 0.1)} ${r1(w * 0.6)} ${r1(-l * 0.45)} ${r1(w * 0.45)} ${r1(-l * 0.6)} C${r1(w * 0.75)} ${r1(-l * 0.85)} ${r1(w * 0.3)} ${r1(-l)} 0 ${r1(-l)} C${r1(-w * 0.3)} ${r1(-l)} ${r1(-w * 0.75)} ${r1(-l * 0.85)} ${r1(-w * 0.45)} ${r1(-l * 0.6)} C${r1(-w * 0.6)} ${r1(-l * 0.45)} ${r1(-w * 0.4)} ${r1(-l * 0.1)} 0 0 Z`;
  const veins = [0.35, 0.55, 0.75]
    .map((t) => {
      const y = r1(-l * t);
      const reach = r1(w * 0.42);
      return `M0 ${y} L${reach} ${r1(y - l * 0.1)} M0 ${y} L${-reach} ${r1(y - l * 0.1)}`;
    })
    .join(" ");
  return { outline, veins, midrib: `M0 0 L0 ${r1(-l * 0.95)}` };
}

// Fiddle-leaf fig: [stem x, stem y, angle, width, length, tone]
const FIG_LEAVES = [
  [30, 30, 8, 16, 22, 0],
  [29, 40, -38, 15, 21, 1],
  [31, 42, 40, 15, 21, 0],
  [28, 56, -62, 14, 20, 1],
  [32, 58, 58, 14, 20, 0],
  [30, 50, -12, 13, 18, 2],
  [30, 50, 16, 13, 18, 1],
  [24, 76, -48, 13, 18, 2],
  [36, 80, 44, 13, 18, 1],
  [29, 70, -82, 12, 17, 0],
  [31, 92, 70, 12, 16, 2],
  [30, 24, -20, 13, 17, 2],
].map(([x, y, rot, w, l, tone]) => ({ x, y, rot, tone, ...fiddleLeaf(w, l) }));
const FIG_TONES = ["#3f6b33", "#4f7a34", "#5b8a44"];

// A fiddle-leaf fig: slim trunk with a couple of side branches, broad glossy leaves, dark pot
// New leaves the fig puts out at the top each time it's watered, in the order they appear
const FIG_NEW_LEAVES = [
  [30, 16, -30, 11, 15, 1],
  [30, 13, 26, 11, 15, 2],
  [30, 8, 2, 10, 14, 0],
].map(([x, y, rot, w, l, tone]) => ({ x, y, rot, tone, ...fiddleLeaf(w, l) }));

// `grown` (0 to 3) is how many times it's been watered: each time it stands a little taller out of
// its pot and unfolds a new leaf at the top
export function FigTree({
  className = "",
  grown = 0,
}: {
  className?: string;
  grown?: number;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 60 200"
      preserveAspectRatio="xMidYMax meet"
      overflow="visible"
      className={className}
    >
      <g
        style={{
          scale: `${1 + grown * 0.08}`,
          transformBox: "view-box",
          transformOrigin: "30px 172px",
        }}
        className="transition-[scale] duration-1000 ease-out motion-reduce:transition-none"
      >
        <path
          d="M30 172 C 29 140, 32 110, 30 60 S 31 34, 30 22"
          stroke="#6b5136"
          strokeWidth="2.4"
          fill="none"
        />
        {grown > 0 && (
          <path
            d="M30 23 L30 9"
            stroke="#6b5136"
            strokeWidth="1.6"
            fill="none"
          />
        )}
        <path
          d="M30 96 Q 26 86, 24 76"
          stroke="#6b5136"
          strokeWidth="1.3"
          fill="none"
        />
        <path
          d="M30 104 Q 34 92, 36 80"
          stroke="#6b5136"
          strokeWidth="1.3"
          fill="none"
        />
        {FIG_NEW_LEAVES.map(({ x, y, rot, tone, outline, midrib }, i) => (
          <g key={`new-${i}`} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path
              d={outline}
              fill={FIG_TONES[tone]}
              style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
              className={`transition-[scale] delay-500 duration-700 ease-out motion-reduce:transition-none ${grown > i ? "scale-100" : "scale-0"}`}
            />
            {grown > i && (
              <path
                d={midrib}
                stroke="#86b552"
                strokeWidth="0.6"
                fill="none"
                opacity="0.8"
              />
            )}
          </g>
        ))}
        {FIG_LEAVES.map(({ x, y, rot, tone, outline, veins, midrib }, i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path d={outline} fill={FIG_TONES[tone]} />
            <path
              d={midrib}
              stroke="#86b552"
              strokeWidth="0.6"
              fill="none"
              opacity="0.8"
            />
            <path
              d={veins}
              stroke="#86b552"
              strokeWidth="0.35"
              fill="none"
              opacity="0.6"
            />
            {/* Gloss along one side of the leaf */}
            <path
              d={outline}
              fill="#fff"
              opacity="0.06"
              transform="scale(0.45 0.9) translate(6 0)"
            />
          </g>
        ))}
      </g>
      <path d="M17 172 H43 L40 198 H20 Z" fill="#3a3a36" />
      <rect x="15" y="169" width="30" height="5" rx="1" fill="#4a4a45" />
      <rect x="18" y="169" width="24" height="2" rx="1" fill="#3b2c20" />
    </svg>
  );
}

// A monstera leaf. Its stem joins at (0, 0), in the notch at the base of a broad heart that is
// wider than it is tall, and the leaf points up from there. Wedge-shaped splits, wide at the edge
// and closing to a point near the midrib, break the outline into broad fingers.
function monsteraLeaf(size: number, variant: number) {
  const s = size;
  const outline = `M0 0 C${r1(-s * 0.35)} ${r1(s * 0.22)} ${r1(-s)} ${r1(s * 0.05)} ${r1(-s)} ${r1(-s * 0.55)} C${r1(-s * 0.95)} ${r1(-s * 1.15)} ${r1(-s * 0.4)} ${r1(-s * 1.35)} 0 ${r1(-s * 1.5)} C${r1(s * 0.4)} ${r1(-s * 1.35)} ${r1(s * 0.95)} ${r1(-s * 1.15)} ${r1(s)} ${r1(-s * 0.55)} C${r1(s)} ${r1(s * 0.05)} ${r1(s * 0.35)} ${r1(s * 0.22)} 0 0 Z`;
  // Where each split meets the midrib, from the base up toward the tip
  // Shifted a little per leaf so no two are cut the same
  const shift = ((variant * 7) % 5) * 0.03 - 0.06;
  const roots = [-0.14, -0.44, -0.74, -1.02].map(
    (y, i) => y + (i % 2 ? shift : -shift),
  );
  const splits = roots.flatMap((y) =>
    [-1, 1].map((side) => {
      const yy = y * s;
      return `M${r1(side * s * 0.16)} ${r1(yy)} L${r1(side * s * 1.25)} ${r1(yy - s * 0.56)} L${r1(side * s * 1.25)} ${r1(yy - s * 0.42)} Z`;
    }),
  );
  // Faint side veins running out along the middle of each finger
  const veins = roots
    .map((y) => {
      const yy = y * s - s * 0.16;
      return `M0 ${r1(yy)} L${r1(-s * 0.85)} ${r1(yy - s * 0.42)} M0 ${r1(yy)} L${r1(s * 0.85)} ${r1(yy - s * 0.42)}`;
    })
    .join(" ");
  return { outline, splits, veins, midrib: `M0 0 L0 ${r1(-s * 1.42)}` };
}

// Monstera: [where the stem meets the leaf x, y, tilt, size, how side-on (1 = facing you), tone].
// Seven big leaves: one standing up in the middle, the rest tipping out and down to the sides.
const MONSTERA_LEAVES = [
  [48, 38, 0, 15, 1, 1],
  [31, 46, -48, 14, 0.95, 0],
  [65, 46, 48, 14, 0.95, 0],
  [22, 66, -92, 12, 0.9, 1],
  [74, 66, 92, 12, 0.9, 1],
  [38, 66, -24, 11, 0.85, 2],
  [58, 68, 26, 11, 0.85, 2],
].map(([x, y, rot, size, facing, tone], i) => ({
  x,
  y,
  rot,
  facing,
  tone,
  ...monsteraLeaf(size, i),
}));
const MONSTERA_TONES = ["#2a5225", "#33622d", "#3f7536"];

type MonsteraProps = {
  className?: string;
  // What shows through the leaf splits: the dark window glass, or the wall behind it inside
  behind?: string;
  // Keeps each plant's clip paths separate when there's more than one on the page
  id: string;
  // Position and size when drawn inside another SVG
  x?: number;
  y?: number;
  width?: number;
  height?: number;
};

// A monstera in a white pot
export function Monstera({
  className = "",
  behind = "#26302b",
  id,
  x: atX,
  y: atY,
  width,
  height,
}: MonsteraProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 96 120"
      preserveAspectRatio="xMidYMax meet"
      className={className}
      x={atX}
      y={atY}
      width={width}
      height={height}
    >
      {MONSTERA_LEAVES.map(
        ({ x, y, rot, facing, tone, outline, splits, veins, midrib }, i) => (
          <g key={i}>
            {/* Stem arching up out of the pot to the leaf */}
            <path
              d={`M48 88 Q ${r1(48 + (x - 48) * 0.35)} ${r1(y + (88 - y) * 0.2)} ${x} ${y}`}
              stroke="#4a7334"
              strokeWidth="1.5"
              fill="none"
            />
            <g
              transform={`translate(${x} ${y}) rotate(${rot}) scale(${facing} 1)`}
            >
              <clipPath id={`${id}-leaf-${i}`}>
                <path d={outline} />
              </clipPath>
              <g clipPath={`url(#${id}-leaf-${i})`}>
                <path d={outline} fill={MONSTERA_TONES[tone]} />
                <path
                  d={veins}
                  stroke="#5e9446"
                  strokeWidth="0.5"
                  fill="none"
                />
                {splits.map((d) => (
                  <path key={d} d={d} fill={behind} />
                ))}
              </g>
              <path d={midrib} stroke="#6fa352" strokeWidth="0.8" fill="none" />
            </g>
          </g>
        ),
      )}
      <path d="M31 90 H65 L61 118 H35 Z" fill="#f1eee6" />
      <path d="M33 100 H63" stroke="#e2ddd0" strokeWidth="0.8" />
      <rect x="29" y="87" width="38" height="4.5" rx="1" fill="#e2ddd0" />
      <rect x="32" y="87" width="32" height="2" rx="1" fill="#3b2c20" />
    </svg>
  );
}

// The building's brick corner right of the door: wall brick, brighter and more orange than the
// pavers, laid in running bond with pale mortar, lit from above and rounded off at the edges
const WALL_BRICKS = [
  ["#a8553c", "#b4643f", "#9b4a33"],
  ["#ad5a43", "#a14e36", "#b86a4a"],
  ["#9f4c35", "#b25e40", "#a95840"],
  ["#b56545", "#a3503a", "#ab5b41"],
];

export function BrickPillar({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden className={`w-18 ${className}`}>
      <defs>
        <pattern
          id="wall-brick"
          width="72"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <rect width="72" height="32" fill="#cfc7b8" />
          {WALL_BRICKS.map((course, row) =>
            [-1, 0, 1, 2].map((col) => {
              const x = col * 24 + (row % 2) * 12 + 0.75;
              const fill = course[(col + 3) % 3];
              return (
                <g key={`${row}-${col}`}>
                  <rect
                    x={x}
                    y={row * 8 + 0.75}
                    width="22.5"
                    height="6.5"
                    fill={fill}
                  />
                  <rect
                    x={x}
                    y={row * 8 + 0.75}
                    width="22.5"
                    height="1"
                    fill="#fff"
                    opacity="0.14"
                  />
                  <rect
                    x={x}
                    y={row * 8 + 6.25}
                    width="22.5"
                    height="1"
                    fill="#000"
                    opacity="0.12"
                  />
                </g>
              );
            }),
          )}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#wall-brick)" />
      {/* Light catches the left edge; the right falls into shadow */}
      <rect width="6" height="100%" fill="#fff" opacity="0.1" />
      <rect x="64" width="8" height="100%" fill="#000" opacity="0.22" />
    </svg>
  );
}

// Three old granite steps up to the door, each a little wider than the one above: lit front
// edges and shaded risers, worn in the middle, a few stains, a hairline crack and a chipped corner
const STEPS = [
  {
    overhang: "-mr-2",
    stains: ["left-[18%] w-6", "right-[24%] w-4"],
  },
  { overhang: "-mr-4", stains: ["left-[62%] w-5"], crack: true },
  {
    overhang: "-mr-6",
    stains: ["left-[30%] w-8", "right-[12%] w-3"],
    chipped: true,
  },
];

export function Steps() {
  return (
    <div aria-hidden className="relative flex flex-col self-stretch">
      {STEPS.map(({ overhang, stains, crack, chipped }, i) => (
        <div
          key={overhang}
          style={
            chipped
              ? { clipPath: "polygon(0 0, 100% 0, 100% 55%, 97% 100%, 0 100%)" }
              : undefined
          }
          className={`${overhang} relative h-4.5 self-stretch overflow-hidden border-b-2 border-[#8f9088] bg-[#b9bab1] bg-[radial-gradient(ellipse_30%_90%_at_50%_40%,rgba(0,0,0,0.08),transparent)] sm:h-7.5`}
        >
          {/* The tread's lit front edge, and the step above's shadow on this one */}
          <span className="absolute inset-x-0 top-0 h-0.75 bg-[#d2d3ca]" />
          {i > 0 && (
            <span className="absolute inset-x-0 top-0.75 h-1.5 bg-linear-to-b from-black/15 to-transparent" />
          )}
          {stains.map((stain) => (
            <span
              key={stain}
              className={`absolute top-[45%] h-1.5 rounded-full bg-[#6f706a]/25 blur-[1px] ${stain}`}
            />
          ))}
          {crack && (
            <svg
              viewBox="0 0 30 14"
              className="absolute top-0.75 left-[28%] h-3.5 w-8"
            >
              <path
                d="M0 2 L7 5 L11 4 L17 9 L22 8 L30 13"
                stroke="#6f706a"
                strokeWidth="0.8"
                fill="none"
              />
            </svg>
          )}
        </div>
      ))}
      {/* Half-round coir doormat on the landing, flat edge to the door */}
      <span className="absolute -top-0.5 left-1/2 h-3 w-[58%] -translate-x-1/2 rounded-b-full border border-t-0 border-[#8a6a3e] bg-[#b8925c] bg-[repeating-conic-gradient(from_90deg_at_50%_0%,rgba(0,0,0,0.12)_0deg_4deg,transparent_4deg_12deg)] shadow-[0_1px_1px_rgba(0,0,0,0.2)]" />
    </div>
  );
}

// The black iron handrail beside the steps, seen straight on: a post and the rail heading to the door
export function Handrail() {
  return (
    <div
      aria-hidden
      className="absolute -right-9 bottom-0 h-24 w-8 rounded-tr-md border-t-[3px] border-r-[3px] border-[#2f312c] sm:h-40"
    >
      <span className="absolute -top-1.25 right-[-5.5px] size-2 rounded-full bg-[#2f312c]" />
      <span className="absolute -right-1.5 bottom-0 h-1 w-2.25 bg-[#2f312c]" />
    </div>
  );
}

// The hanging sign as a damped pendulum swinging toward you and away (about one swing a second).
// A light breeze keeps it moving a little; a tap pushes it away from you from wherever it is, so
// it never jumps, and taps add up like pushing a swing. Returns the push. Holds still when the
// visitor prefers reduced motion or has paused the site's animations.
const SWING_RATE = 2 * Math.PI; // radians per second: about one swing a second
const SWING_DAMPING = 0.09;
const MAX_SWING = 32; // degrees
const BREEZE = 5; // degrees

function usePendulum(target: RefObject<HTMLDivElement | null>) {
  const motion = useRef({ angle: 0, speed: 0 });
  const still = useLessMotion();

  useEffect(() => {
    if (still) {
      // Paused or reduced motion: settle to hanging straight on the next frame
      const settle = requestAnimationFrame(() => {
        motion.current.angle = 0;
        motion.current.speed = 0;
        if (target.current) target.current.style.transform = "";
      });
      return () => cancelAnimationFrame(settle);
    }
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const m = motion.current;
      // Spring back toward where the breeze is nudging it, minus a little friction
      const breeze = BREEZE * Math.sin((now / 1000) * ((2 * Math.PI) / 3.8));
      const accel =
        -(SWING_RATE ** 2) * (m.angle - breeze) -
        2 * SWING_DAMPING * SWING_RATE * m.speed;
      m.speed += accel * dt;
      m.angle = Math.max(
        -MAX_SWING,
        Math.min(MAX_SWING, m.angle + m.speed * dt),
      );
      if (target.current)
        target.current.style.transform = `perspective(500px) rotateX(${m.angle.toFixed(2)}deg)`;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, still]);

  return () => {
    // Negative is away from you
    motion.current.speed -= 160;
  };
}

// The hanging blade sign off the brick pillar: an iron scroll bracket and a painted board with
// "Fable / Hair Collective" in plain lettering, swinging on its chains. Only lettering, no logo:
// it's an illustration flourish, not a copy of the salon's mark. Drawn face-on, as an illustration would.
export function BladeSign() {
  const swing = useRef<HTMLDivElement>(null);
  const push = usePendulum(swing);
  return (
    <div aria-hidden className="relative h-46 w-30">
      {/* Iron bracket: the arm runs out from the wall with a scroll bracing it from above, so the
          chains hang clear underneath from two eye rings */}
      <svg viewBox="0 0 120 34" className="h-8.5 w-30">
        <rect x="0" y="26" width="120" height="3.5" fill="#1f211c" />
        <path
          d="M2 4 C 40 4, 60 26, 100 27"
          stroke="#1f211c"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M2 4 q 10 2 8 10 q -2 6 -8 3"
          stroke="#1f211c"
          strokeWidth="2"
          fill="none"
        />
        <rect x="0" y="0" width="4" height="34" fill="#1f211c" />
        <circle cx="117" cy="27.7" r="3" fill="#1f211c" />
        {[25, 103].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="31.5"
            r="2.2"
            fill="none"
            stroke="#1f211c"
            strokeWidth="1.3"
          />
        ))}
      </svg>
      {/* Hangs from the eye rings and swings toward you and away, pivoting on them */}
      <div
        ref={swing}
        onClick={push}
        className="absolute top-8 left-3 flex w-26 origin-top cursor-pointer flex-col"
      >
        <svg viewBox="0 0 104 24" className="h-6 w-26">
          {[13, 91].map((x) =>
            [3, 8.5, 14, 19.5].map((y, i) => (
              <ellipse
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                rx={i % 2 ? 1 : 1.6}
                ry="2.8"
                fill="none"
                stroke="#1f211c"
                strokeWidth="1.1"
              />
            )),
          )}
        </svg>
        <svg
          viewBox="0 0 104 128"
          className="-mt-1.75 h-32 w-26 drop-shadow-[0_6px_8px_rgba(0,0,0,0.25)]"
        >
          <rect x="2" y="2" width="100" height="124" rx="8" fill="#3f4526" />
          {/* Eye screws the chains hook into */}
          {[13, 91].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="4.5"
              r="2"
              fill="none"
              stroke="#1f211c"
              strokeWidth="1.2"
            />
          ))}
          <rect
            x="7"
            y="7"
            width="90"
            height="114"
            rx="5"
            fill="none"
            stroke="#f4f3ec"
            strokeWidth="1.5"
          />
          {/* Painted lettering: "Fable" over a thin rule and "Hair Collective" */}
          <text
            x="52"
            y="66"
            textAnchor="middle"
            className="font-editorial"
            fontSize="28"
            fontStyle="italic"
            fill="#f4f3ec"
          >
            Fable
          </text>
          <rect x="30" y="74" width="44" height="0.8" fill="#dfe1cf" />
          <text
            x="52"
            y="88"
            textAnchor="middle"
            fontSize="6"
            fontWeight="600"
            letterSpacing="1.6"
            fill="#dfe1cf"
          >
            HAIR COLLECTIVE
          </text>
        </svg>
      </div>
    </div>
  );
}

// A glimpse of the buildings either side, in muted earth tones and fading out toward the edges of
// the screen, so Fable's white door is the only one that reads as a door. At every size they
// stand exactly as tall as Fable's brick pillar (BrickPillar in front-door.tsx: h-126 sm:h-155
// md:h-174), so Fable's building and its neighbors share a roofline. No signs: they're the
// neighbors.
// Each fades sideways toward the screen edge and upward, so neither has a hard edge
const FADE_UP = "linear-gradient(to bottom, transparent, black 18%)";
const FADE_LEFT = {
  maskImage: `linear-gradient(to left, black 20%, transparent 85%), ${FADE_UP}`,
  maskComposite: "intersect",
};
const FADE_RIGHT = {
  maskImage: `linear-gradient(to right, black 20%, transparent 85%), ${FADE_UP}`,
  maskComposite: "intersect",
};

// Clapboard siding: horizontal boards with a shadow line under each
function Clapboard({
  id,
  x,
  width,
  fill,
  line,
}: {
  id: string;
  x: number;
  width: number;
  fill: string;
  line: string;
}) {
  return (
    <>
      <defs>
        <pattern id={id} width="10" height="9" patternUnits="userSpaceOnUse">
          <rect width="10" height="9" fill={fill} />
          <rect y="7.8" width="10" height="1.2" fill={line} />
        </pattern>
      </defs>
      <rect x={x} y="0" width={width} height="520" fill={`url(#${id})`} />
    </>
  );
}

// A Greek revival entry seen straight on: flat columns, a pediment, an arched door with a
// fanlight, and granite steps. cx is its center.
function ArchedEntry({
  cx,
  trim,
  door,
  recess,
  stretch = 1,
}: {
  cx: number;
  trim: string;
  door: string;
  recess: string;
  // Widens the whole entry around its center
  stretch?: number;
}) {
  return (
    <g transform={`matrix(${stretch} 0 0 1 ${cx - stretch * cx} 0)`}>
      <polygon points={`${cx - 92},98 ${cx},58 ${cx + 92},98`} fill={trim} />
      <polyline
        points={`${cx - 80},94 ${cx},64 ${cx + 80},94`}
        fill="none"
        stroke="#000"
        strokeOpacity="0.15"
        strokeWidth="1.5"
      />
      <rect x={cx - 92} y="98" width="184" height="16" fill={trim} />
      <rect
        x={cx - 92}
        y="112"
        width="184"
        height="2"
        fill="#000"
        opacity="0.15"
      />
      {[-80, 60].map((dx) => (
        <g key={dx}>
          <rect x={cx + dx - 4} y="114" width="28" height="10" fill={trim} />
          <rect x={cx + dx} y="124" width="20" height="336" fill={trim} />
          <rect
            x={cx + dx + 14}
            y="124"
            width="6"
            height="336"
            fill="#000"
            opacity="0.12"
          />
        </g>
      ))}
      <rect x={cx - 60} y="124" width="120" height="336" fill={recess} />
      <path
        d={`M${cx - 48} 460 V 196 A 48 48 0 0 1 ${cx + 48} 196 V 460 Z`}
        fill={door}
      />
      {/* Fanlight over the doors */}
      <path
        d={`M${cx - 44} 196 A 44 44 0 0 1 ${cx + 44} 196 Z`}
        fill="#9aa3bd"
        opacity="0.45"
      />
      {[-30, -10, 10, 30].map((dx) => (
        <line
          key={dx}
          x1={cx}
          y1="196"
          x2={cx + dx}
          y2={dx === -30 || dx === 30 ? 170 : 156}
          stroke={door}
          strokeWidth="1.5"
        />
      ))}
      {/* A pair of paneled doors */}
      <rect
        x={cx - 1}
        y="200"
        width="2"
        height="260"
        fill="#000"
        opacity="0.3"
      />
      {[-40, 6].map((dx) => (
        <g
          key={dx}
          fill="none"
          stroke="#000"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        >
          <rect x={cx + dx} y="216" width="34" height="96" />
          <rect x={cx + dx} y="330" width="34" height="112" />
        </g>
      ))}
      {/* Granite steps */}
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={cx - 70 - i * 10}
          y={460 + i * 20}
          width={140 + i * 20}
          height="20"
          fill="#b2b3aa"
          stroke="#8f9088"
          strokeWidth="1"
        />
      ))}
    </g>
  );
}

// To the left: the rest of the blue-purple building. Its wide arched entry with lighter trim,
// a tall six-over-six window, a red brick foundation, and the black street lamp out front.
export function NeighborLeft({
  className = "",
  lampOn,
  onLampTap,
}: {
  className?: string;
  // The hero owns the lamp, so its light (drawn outside this faded building) stays in step
  lampOn: boolean;
  onLampTap: () => void;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 -20 560 540"
      className={`h-126 w-130.75 sm:h-155 sm:w-160.75 md:h-174 md:w-180.5 ${className}`}
      style={FADE_LEFT}
    >
      <Clapboard
        id="neighbor-left-siding"
        x={0}
        width={560}
        fill="#6f6a5e"
        line="#625d52"
      />
      {/* Red brick foundation under the siding */}
      <defs>
        <pattern
          id="neighbor-left-brick"
          width="24"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <rect width="24" height="10" fill="#6e4334" />
          <rect x="0.5" y="0.5" width="11" height="4" fill="#8f4f3d" />
          <rect x="12.5" y="0.5" width="11" height="4" fill="#9a5844" />
          <rect x="-5.5" y="5.5" width="11" height="4" fill="#94533f" />
          <rect x="6.5" y="5.5" width="11" height="4" fill="#8a4c3a" />
          <rect x="18.5" y="5.5" width="11" height="4" fill="#94533f" />
        </pattern>
      </defs>
      <rect
        x="0"
        y="476"
        width="560"
        height="44"
        fill="url(#neighbor-left-brick)"
      />
      {/* Tall six-over-six window */}
      <rect x="92" y="150" width="108" height="250" fill="#7d776a" />
      <rect x="102" y="160" width="88" height="230" fill="#3d3a33" />
      {[0, 1].map((half) => (
        <g key={half} stroke="#7d776a" strokeWidth="3">
          <line x1="131" y1={160 + half * 117} x2="131" y2={273 + half * 117} />
          <line x1="161" y1={160 + half * 117} x2="161" y2={273 + half * 117} />
          <line x1="102" y1={216 + half * 117} x2="190" y2={216 + half * 117} />
        </g>
      ))}
      <rect x="102" y="273" width="88" height="5" fill="#7d776a" />
      <rect x="86" y="398" width="120" height="8" fill="#7d776a" />
      <ArchedEntry
        cx={420}
        stretch={1.2}
        trim="#7d776a"
        door="#5f5a4f"
        recess="#4e4a41"
      />
      {/* Black Portsmouth street lamp on the sidewalk; a tap switches it on and off */}
      <g onClick={onLampTap} className="cursor-pointer">
        {lampOn && (
          <ellipse cx="321.5" cy="43" rx="46" ry="46" fill="url(#lamp-glow)" />
        )}
        <g fill="#1a1b18">
          <rect x="318" y="74" width="7" height="446" />
          <rect x="312" y="500" width="19" height="20" />
          <rect x="314" y="70" width="15" height="8" />
          <path d="M306 70 L337 70 L332 16 L311 16 Z" />
          <path d="M303 16 L340 16 L321.5 -4 Z" />
          <rect x="319" y="-14" width="5" height="12" />
        </g>
        <path
          d="M310 66 L333 66 L329 20 L314 20 Z"
          fill={lampOn ? "#ffe3a6" : "#4a4840"}
          opacity="0.85"
          className="transition-[fill] duration-300"
        />
        <line
          x1="321.5"
          y1="20"
          x2="321.5"
          y2="66"
          stroke="#1a1b18"
          strokeWidth="1.5"
        />
      </g>
      <defs>
        <radialGradient id="lamp-glow">
          <stop offset="0" stopColor="#ffe3a6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffe3a6" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

// To the right, starting right at the brick pillar: the navy arched entry next door, then the
// white clapboard building with a dark wood fascia over its storefront window (no lettering)
export function NeighborRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 -20 560 540"
      className={`h-126 w-130.75 sm:h-155 sm:w-160.75 md:h-174 md:w-180.5 ${className}`}
      style={FADE_RIGHT}
    >
      <rect x="0" y="0" width="236" height="520" fill="#5a5748" />
      <ArchedEntry cx={118} trim="#6a6756" door="#57544a" recess="#47453b" />
      <Clapboard
        id="neighbor-right-siding"
        x={236}
        width={324}
        fill="#d6cfbd"
        line="#c2baa6"
      />
      <rect x="250" y="96" width="310" height="62" fill="#2b2622" />
      <rect x="250" y="156" width="310" height="4" fill="#1d1a17" />
      <rect
        x="262"
        y="160"
        width="298"
        height="300"
        fill="#2b2d2a"
        stroke="#1f201e"
        strokeWidth="6"
      />
      {[360, 460].map((x) => (
        <rect key={x} x={x} y="160" width="5" height="300" fill="#1f201e" />
      ))}
      <rect x="262" y="460" width="298" height="60" fill="#4a4b46" />
    </svg>
  );
}

// Water drops thrown from the top of a tapped hydrant: sideways and upward reach in px, and a
// stagger so they don't all leave at once
const SPRAY = [
  { dx: -34, up: -44, delay: 0 },
  { dx: -18, up: -62, delay: 60 },
  { dx: -4, up: -72, delay: 20 },
  { dx: 12, up: -64, delay: 90 },
  { dx: 28, up: -50, delay: 40 },
  { dx: -10, up: -52, delay: 180 },
  { dx: 20, up: -42, delay: 220 },
];

// The hydrant's three outlets around the barrel, as degrees from facing you: the two hose
// nozzles either side and the big pumper cap on the front, with the radius of each cap
const OUTLETS = [
  { at: -90, cap: 4 },
  { at: 0, cap: 5 },
  { at: 90, cap: 4 },
];
const SPIN_MS = 900;

// Turns the hydrant once round, easing in and out, by stepping the angle its outlets sit at
function useSpin() {
  const [angle, setAngle] = useState(0);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const spin = () => {
    if (lessMotion()) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / SPIN_MS);
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      setAngle(t < 1 ? eased * 360 : 0);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };
  return { angle, spin };
}

// One outlet at its place round the barrel (centred on x 17, radius 7): a short stub out from
// the surface ending in a cap, foreshortened as it turns edge-on and darker facing away
function Outlet({
  at,
  cap,
  angle,
}: {
  at: number;
  cap: number;
  angle: number;
}) {
  const turn = ((at + angle) * Math.PI) / 180;
  const sin = round2(Math.sin(turn));
  const cos = round2(Math.cos(turn));
  const base = round2(17 + sin * 7);
  const end = round2(17 + sin * 13);
  // Everything below changes smoothly with the angle, so nothing pops as an outlet comes round
  const away = round2(Math.max(0, -cos) * 0.35);
  const nut = round2(cap * 0.4 * Math.max(0, cos));
  return (
    <g>
      <rect
        x={Math.min(base, end)}
        y="26.5"
        width={round2(Math.abs(end - base))}
        height="7"
        fill="url(#hydrant-trim)"
      />
      <ellipse
        cx={end}
        cy="30"
        rx={Math.max(0.8, round2(cap * Math.abs(cos)))}
        ry={cap}
        fill="#c99a2a"
      />
      {away > 0 && (
        <ellipse
          cx={end}
          cy="30"
          rx={Math.max(0.8, round2(cap * Math.abs(cos)))}
          ry={cap}
          fill="black"
          opacity={away}
        />
      )}
      {nut > 0 && <circle cx={end} cy="30" r={nut} fill="#a87e1c" />}
    </g>
  );
}

// The yellow fire hydrant with its white bonnet, out on the neighbor's sidewalk as on Pleasant
// Street. A tap spins it round
// once, its outlets turning round the barrel while the light on it stays put, and sends a
// little water spouting out of the top.
export function Hydrant() {
  const spray = useBlip(1500);
  const { angle, spin } = useSpin();
  // Rounded like the drawing, so an outlet pointing straight sideways stays on one side
  const facing = (at: number) =>
    round2(Math.cos(((at + angle) * Math.PI) / 180)) >= 0;
  const outlets = (front: boolean) =>
    OUTLETS.filter(({ at }) => facing(at) === front).map(({ at, cap }) => (
      <Outlet key={at} at={at} cap={cap} angle={angle} />
    ));

  return (
    <div
      aria-hidden
      onClick={() => {
        spin();
        spray.trigger();
      }}
      className="pointer-events-auto relative cursor-pointer"
    >
      <svg viewBox="0 0 34 56" className="h-37.5 w-22.75">
        <defs>
          {/* Light from the left: a round barrel, bright on one side and shaded on the other */}
          <linearGradient id="hydrant-body">
            <stop offset="0" stopColor="#c0921f" />
            <stop offset="0.3" stopColor="#f3cb57" />
            <stop offset="0.6" stopColor="#e0b23c" />
            <stop offset="1" stopColor="#a47a19" />
          </linearGradient>
          {/* The white bonnet and top flange, lit the same way */}
          <linearGradient id="hydrant-cap">
            <stop offset="0" stopColor="#c9cac4" />
            <stop offset="0.3" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#efefea" />
            <stop offset="1" stopColor="#aeafa8" />
          </linearGradient>
          <linearGradient id="hydrant-trim">
            <stop offset="0" stopColor="#a47a19" />
            <stop offset="0.35" stopColor="#dcae42" />
            <stop offset="1" stopColor="#87640f" />
          </linearGradient>
        </defs>
        <ellipse cx="17" cy="54" rx="13" ry="2" fill="#000" opacity="0.2" />
        {/* Outlets turned away from you sit behind the barrel */}
        {outlets(false)}
        <path d="M9 14 Q17 2 25 14 Z" fill="url(#hydrant-cap)" />
        <rect x="15.5" y="3" width="3" height="4" fill="url(#hydrant-cap)" />
        <rect
          x="7"
          y="14"
          width="20"
          height="4"
          rx="1"
          fill="url(#hydrant-cap)"
        />
        <rect x="10" y="18" width="14" height="30" fill="url(#hydrant-body)" />
        <rect
          x="6"
          y="48"
          width="22"
          height="5"
          rx="1"
          fill="url(#hydrant-trim)"
        />
        {outlets(true)}
      </svg>
      {spray.on && (
        <span key={`spray-${spray.count}`} className="absolute top-2 left-1/2">
          <span className="motion-safe:animate-water-spout absolute bottom-0 h-12 w-1.5 origin-bottom -translate-x-1/2 rounded-full bg-linear-to-t from-[#9fd0ea] to-transparent [animation-delay:250ms] motion-reduce:hidden" />
          {SPRAY.map(({ dx, up, delay }) => (
            <span
              key={`${dx}-${up}`}
              style={
                {
                  "--dx": `${dx}px`,
                  "--up": `${up}px`,
                  animationDelay: `${250 + delay}ms`,
                } as CSSProperties
              }
              className="motion-safe:animate-water-drop absolute -mt-1.25 -ml-1.25 size-2.5 rounded-full bg-[#9fd0ea] motion-reduce:hidden"
            />
          ))}
        </span>
      )}
    </div>
  );
}

// The shop seen through the open door, from their Instagram. The cream wall on the right runs
// flat from the door all the way to the back, with round gold mirrors over live-edge shelves.
// To the left the room opens up: the moss wall faces you across the front room with the product
// shelves, the AC, a small clock and a white console, and a small monstera at the hall's edge.
// Straight ahead the hall runs past mustard poufs and a wood dresser to the orange back door.
// The door swings in on its right hinge and ends up flat against the right wall.

const round2 = (n: number) => Math.round(n * 100) / 100;
// The moss wall across the front room is drawn as if 84 wide by 166 tall (y 70 to 236), then
// pushed back by scaling toward the vanishing point
const WALL_SCALE = 0.5;
const FRONT_ROOM = {
  right: round2(102 + (58 - 102) * WALL_SCALE),
  top: round2(160 + (70 - 160) * WALL_SCALE),
  bottom: round2(160 + (236 - 160) * WALL_SCALE),
};
// The far end of the hall, where the orange back door is: lines up with the front-room wall's
// ceiling and floor and with the right wall
const HALL_END = { left: 92.3, right: 109.2, top: 140.2, bottom: 176.7 };
const VANISH = { x: 102, y: 160 };
// A point on the right wall: x from 109 (end of the hall) to 160 (at the door), f from ceiling (0) to floor (1)
const onRight = (x: number, f: number) => {
  const d = (160 - x) * (HALL_END.top / (160 - HALL_END.right));
  return round2(d + f * (320 - 2 * d));
};
// How big things on the right wall look at that distance, 1 at the door
const nearness = (x: number) =>
  round2(1 - (160 - x) * (0.75 / (160 - HALL_END.right)));

// The product wall, off-center like the real one: three floating shelves, the middle one shifted
// left of the other two. [shelf top y, left x, width], in the wall's own coordinates
const SHELVES = [
  [112, 24, 54],
  [140, 8, 52],
  [170, 20, 58],
].map(([y, left, width], row) => ({
  y,
  left,
  width,
  // The top shelf keeps its left end for a little plant
  bottles: Array.from(
    { length: Math.floor((width - (row === 0 ? 13 : 6)) / 5.2) },
    (_, i) => {
      const h = 9 + ((i * 5 + row) % 4) * 2;
      return {
        x: left + (row === 0 ? 11 : 4) + i * 5.2,
        y: y - h,
        h,
        fill:
          (i + row * 2) % 7 === 3
            ? "#b5893b"
            : (i + row) % 3
              ? "#f4f3ec"
              : "#e6e2d5",
      };
    },
  ),
}));

// Floor boards running back toward the hall, with staggered end joints
const FLOOR_TONES = ["#3f2d22", "#473327", "#3a291f", "#4b3629", "#432f24"];
const boardEdges = Array.from({ length: 26 }, (_, i) => -380 + i * 26);
const FLOOR_TOP = HALL_END.bottom;
const toFar = (x: number) =>
  round2(
    VANISH.x + (x - VANISH.x) * ((FLOOR_TOP - VANISH.y) / (320 - VANISH.y)),
  );
const FLOOR_BOARDS = boardEdges.slice(0, -1).map((x, i) => {
  const next = boardEdges[i + 1];
  const jointY = 244 + ((i * 29) % 70);
  const t = (jointY - FLOOR_TOP) / (320 - FLOOR_TOP);
  const at = (px: number) => round2(toFar(px) + (px - toFar(px)) * t);
  return {
    points: `${x},320 ${next},320 ${toFar(next)},${FLOOR_TOP} ${toFar(x)},${FLOOR_TOP}`,
    tone: FLOOR_TONES[i % FLOOR_TONES.length],
    joint: { x1: at(x), x2: at(next), y: jointY },
  };
});
const FLOOR_OUTLINE = `0,320 160,320 ${HALL_END.right},${HALL_END.bottom} ${HALL_END.left},${HALL_END.bottom} ${FRONT_ROOM.right},${FRONT_ROOM.bottom} 0,${FRONT_ROOM.bottom}`;

// Round gold mirrors over live-edge shelves along the right wall: x, and size at that distance
const MIRRORS = [146, 124].map((x) => ({ x, s: nearness(x) }));

export function InteriorView({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 160 320"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <radialGradient
          id="interior-glow"
          cx="90"
          cy="30"
          r="190"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff4d6" stopOpacity="0.4" />
          <stop offset="1" stopColor="#fff4d6" stopOpacity="0" />
        </radialGradient>
        <clipPath id="interior-floor">
          <polygon points={FLOOR_OUTLINE} />
        </clipPath>
      </defs>

      {/* White ceiling with a track of spotlights running back */}
      <polygon
        points={`0,0 160,0 ${HALL_END.right},${HALL_END.top} ${HALL_END.left},${HALL_END.top} ${FRONT_ROOM.right},${FRONT_ROOM.top} 0,${FRONT_ROOM.top}`}
        fill="#f1eee6"
      />
      <line
        x1="112"
        y1="0"
        x2={VANISH.x}
        y2={HALL_END.top}
        stroke="#2f312c"
        strokeWidth="0.7"
      />
      {[
        [0.15, 2.6],
        [0.5, 1.7],
        [0.82, 1.1],
      ].map(([t, r]) => (
        <circle
          key={t}
          cx={round2(112 + (VANISH.x - 112) * t)}
          cy={round2(HALL_END.top * t + r)}
          r={r}
          fill="#fff4d6"
          stroke="#2f312c"
          strokeWidth="0.5"
        />
      ))}

      {/* To the left, the front room opens up: the moss wall faces you, well back from the door.
          It's drawn at its own size, then scaled toward the vanishing point by WALL_SCALE */}
      <g
        transform={`matrix(${WALL_SCALE} 0 0 ${WALL_SCALE} ${round2(VANISH.x * (1 - WALL_SCALE))} ${round2(VANISH.y * (1 - WALL_SCALE))})`}
      >
        <rect x="-150" y="70" width="208" height="166" fill="#5f6637" />
        {/* The display sits centered on the part of the wall you can see from the door */}
        <g transform="translate(-65 0)">
          {/* White wall AC up top left, a small round clock up top right */}
          <rect x="4" y="80" width="34" height="12" rx="2" fill="#efe9d6" />
          <rect x="7" y="88" width="28" height="1" fill="#cfc7ad" />
          <circle
            cx="70"
            cy="90"
            r="7"
            fill="#d8bfae"
            stroke="#c4a896"
            strokeWidth="0.8"
          />
          <line
            x1="70"
            y1="90"
            x2="70"
            y2="85.5"
            stroke="#5a4a40"
            strokeWidth="0.7"
          />
          <line
            x1="70"
            y1="90"
            x2="73"
            y2="91.5"
            stroke="#5a4a40"
            strokeWidth="0.7"
          />
          {/* Floating shelves of white bottles on black brackets, with a little plant up top */}
          {SHELVES.map(({ y, left, width, bottles }) => (
            <g key={y}>
              {bottles.map((b) => (
                <rect
                  key={b.x}
                  x={b.x}
                  y={b.y}
                  width="3.6"
                  height={b.h}
                  rx="0.5"
                  fill={b.fill}
                />
              ))}
              <rect x={left} y={y} width={width} height="2.4" fill="#8a6a48" />
              {[left + 6, left + width - 7].map((x) => (
                <rect
                  key={x}
                  x={x}
                  y={y + 2.4}
                  width="1.2"
                  height="4"
                  fill="#1f1f1d"
                />
              ))}
            </g>
          ))}
          <rect x="26" y="106" width="5" height="6" rx="1" fill="#f4f1e8" />
          <ellipse cx="28.5" cy="103" rx="4.5" ry="4" fill="#3f6b33" />
          {/* White console with a grille */}
          <rect x="4" y="196" width="46" height="40" fill="#f4f1e8" />
          <rect x="4" y="194" width="46" height="3" fill="#ffffff" />
          <rect x="10" y="202" width="34" height="28" fill="#4a4c47" />
        </g>
        {/* The one plant inside: a small monstera on the floor under the clock, at the edge of the hall opening */}
        <Monstera
          id="hall-monstera"
          behind="#5f6637"
          x={34}
          y={194}
          width={26}
          height={42}
        />
      </g>

      {/* The hall: its left wall in cream, the floor running back to the orange door at the end */}
      <polygon
        points={`${FRONT_ROOM.right},${FRONT_ROOM.top} ${HALL_END.left},${HALL_END.top} ${HALL_END.left},${HALL_END.bottom} ${FRONT_ROOM.right},${FRONT_ROOM.bottom}`}
        fill="#e3dbca"
      />
      <rect
        x={HALL_END.left}
        y={HALL_END.top}
        width={HALL_END.right - HALL_END.left}
        height={HALL_END.bottom - HALL_END.top}
        fill="#ebe3d1"
      />
      <rect
        x="98.5"
        y="157"
        width="6.5"
        height={HALL_END.bottom - 157}
        fill="#b4583f"
      />
      <rect
        x="99.4"
        y="159"
        width="4.7"
        height="5"
        fill="none"
        stroke="#9a4733"
        strokeWidth="0.3"
      />
      <rect
        x="99.4"
        y="166"
        width="4.7"
        height="7"
        fill="none"
        stroke="#9a4733"
        strokeWidth="0.3"
      />
      <circle cx="99.6" cy="168" r="0.45" fill="#e0b452" />

      {/* Right wall: light cream, flat from the door all the way back */}
      <polygon
        points={`160,0 ${HALL_END.right},${HALL_END.top} ${HALL_END.right},${HALL_END.bottom} 160,320`}
        fill="#ece5d5"
      />
      {/* Wainscoting: the chair rail a third of the way up, running back */}
      <polygon
        points={`${HALL_END.right},${onRight(HALL_END.right, 0.66)} 160,${onRight(160, 0.66)} 160,${round2(onRight(160, 0.66) + 2.6)} ${HALL_END.right},${round2(onRight(HALL_END.right, 0.66) + 0.7)}`}
        fill="#f6f3ea"
      />
      {MIRRORS.map(({ x, s }) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy={onRight(x, 0.36)}
            rx={round2(5 * s)}
            ry={round2(19 * s)}
            fill="#d9ddd3"
            stroke="#c9a24e"
            strokeWidth={round2(1.6 * s)}
          />
          <polygon
            points={`${x - 7 * s},${onRight(x - 7 * s, 0.56)} ${x + 7 * s},${onRight(x + 7 * s, 0.56)} ${x + 7 * s},${round2(onRight(x + 7 * s, 0.56) + 3 * s)} ${x - 7 * s},${round2(onRight(x - 7 * s, 0.56) + 3 * s)}`}
            fill="#8a5a35"
          />
        </g>
      ))}
      <polygon points="114,166 117,164 117,190 114,191" fill="#4a3324" />

      {/* Wood floor running back toward the hall */}
      <g clipPath="url(#interior-floor)">
        <rect width="160" height="320" fill={FLOOR_TONES[0]} />
        {FLOOR_BOARDS.map(({ points, tone, joint }) => (
          <g key={points}>
            <polygon points={points} fill={tone} />
            <line
              x1={joint.x1}
              y1={joint.y}
              x2={joint.x2}
              y2={joint.y}
              stroke="#2a1d15"
              strokeWidth="0.5"
            />
          </g>
        ))}
        {boardEdges.map((x) => (
          <line
            key={x}
            x1={x}
            y1="320"
            x2={toFar(x)}
            y2={FLOOR_TOP}
            stroke="#2a1d15"
            strokeWidth="0.6"
          />
        ))}
      </g>
      {/* Mustard poufs down the hall */}
      <ellipse cx="88" cy="189" rx="2.6" ry="1.8" fill="#c9952e" />
      <ellipse cx="91" cy="191.5" rx="2.4" ry="1.7" fill="#b8862a" />

      <rect width="160" height="320" fill="url(#interior-glow)" />
    </svg>
  );
}

// What the chalkboard says, one message per tap
const [openDays, openTimes] = (hoursSummary()[0] ?? "").split(" · ");
const CHALK_MESSAGES = [
  { text: "walk-ins\nwelcome!", heart: true },
  ...(openDays
    ? [{ text: `open ${openDays}\n${openTimes}`, heart: false }]
    : []),
  { text: "come say\nhello!", heart: false },
  { text: "no fuss,\njust hair", heart: true },
];

// The sandwich board out on the sidewalk; a tap rubs out the chalk and writes the next message
export function ChalkSign() {
  const [index, setIndex] = useState(0);
  // While the salon is closed, the board says when they're back, until it's tapped
  const status = useSalonStatus();
  const back =
    status && !status.open && /opens (\w+) at (.+)$/i.exec(status.label);
  const message =
    back && index === 0
      ? {
          text: `back\n${back[1].toLowerCase()}\n${back[2]}`,
          heart: true,
          small: true,
        }
      : CHALK_MESSAGES[index % CHALK_MESSAGES.length];
  return (
    <div aria-hidden className="pointer-events-auto flex flex-col items-center">
      <div
        onClick={() => setIndex((n) => n + 1)}
        className="flex h-37.5 w-30 cursor-pointer items-center justify-center border-[6px] border-[#7a5a3c] bg-[#2b2c26] px-2 text-center shadow-[0_4px_10px_rgba(0,0,0,0.25)]"
      >
        <p
          key={index}
          className={`font-hand leading-[1.05] whitespace-pre-line text-[#f4f3ec] ${"small" in message ? "text-2xl" : "text-3xl"} ${index ? "animate-chalk" : ""}`}
        >
          {message.text}
          {message.heart && (
            <span className="mt-1 block text-lg text-[#e0b452]">♡</span>
          )}
        </p>
      </div>
      <div className="flex w-30 justify-between px-1.5">
        <span className="h-7 w-2 -rotate-6 bg-[#5a4230]" />
        <span className="h-7 w-2 rotate-6 bg-[#5a4230]" />
      </div>
    </div>
  );
}
