"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FigTree, useBlip } from "@/components/home/storefront";

// The waiting corner behind the front door, drawn from the salon's own video: the cognac leather
// couch with its channelled back, a fig behind it, a black oval coffee table on a shag rug, and
// across the room a tan stool beside the black coffee cabinet with its little drinks fridge.
// It sits on the dark wood floor along the bottom of the room, either side of the styling chairs;
// on smaller screens there's only room for the floor (and, from tablet width, the fig), so the
// chairs still have something to stand on.
// The fig, the mints, the coffee maker and the drinks fridge each do something when tapped.
export function WaitingRoom() {
  return (
    <div
      aria-hidden
      className="short:h-33.25! shorter:h-25! tight:h-57.5 pointer-events-none absolute inset-x-0 bottom-0 h-68 sm:h-71.25 lg:h-75"
    >
      <WoodFloor />

      {/* The fig shows from tablet width up: in the left corner of the floor, behind the couch
          once there's room for it, or between the text and the stations on short wide screens */}
      <WaterableFig className="short:bottom-12! short:left-[42.5%]! shorter:hidden! short:h-72! short:w-24! absolute hidden h-82.5 w-27.5 sm:bottom-10 sm:left-[2%] sm:block lg:bottom-27.5" />

      <div className="absolute inset-0 hidden lg:block">
        {/* Left: rug, couch, coffee table */}
        <div className="absolute bottom-2.5 left-[3%] h-17.5 w-130 bg-[#e6dfd0] opacity-90 [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)] dark:opacity-60">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_5px,rgba(120,100,70,0.12)_5px,rgba(120,100,70,0.12)_7px)]" />
        </div>
        <Couch className="absolute bottom-11.5 left-[calc(2%+60px)] w-85" />
        <CoffeeTable className="absolute bottom-3.5 left-[calc(2%+190px)] w-52.5" />

        {/* Right: stool and coffee cabinet */}
        <Stool className="absolute right-[calc(3%+236px)] bottom-13 w-23" />
        <CoffeeCabinet className="absolute right-[3%] bottom-12 w-57" />
      </div>
    </div>
  );
}

// Times the fig can be watered before it's fully grown, and when in the pour it takes the water
const FIG_FULL_GROWN = 3;
const FIG_DRINKS_AT_MS = 900;

// The fig behind the couch. Tap it and a watering can swings in and tips over the pot; as the
// water goes in the fig stands a little taller and unfolds a new leaf, up to three times.
function WaterableFig({ className = "" }: { className?: string }) {
  const water = useBlip(1800);
  const [grown, setGrown] = useState(0);
  const drink = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(drink.current), []);

  function pour() {
    if (water.on) return;
    water.trigger();
    clearTimeout(drink.current);
    drink.current = setTimeout(
      () => setGrown((n) => Math.min(FIG_FULL_GROWN, n + 1)),
      FIG_DRINKS_AT_MS,
    );
  }

  return (
    <div
      onClick={pour}
      className={`pointer-events-auto cursor-pointer ${className}`}
    >
      <div
        key={`fig-${water.count}`}
        className={`h-full w-full origin-bottom ${water.count ? "motion-safe:animate-rustle [animation-delay:1s]" : ""}`}
      >
        <FigTree grown={grown} className="h-full w-full" />
      </div>
      {water.on && (
        <div
          key={`can-${water.count}`}
          className="pointer-events-none absolute top-[60%] left-[50%] z-10 motion-reduce:hidden"
        >
          <svg
            viewBox="0 0 56 36"
            style={{ transformOrigin: "80% 80%" }}
            className="animate-can-pour w-14 overflow-visible"
          >
            {/* Watering can: body, rim, handle and a long spout out to the left */}
            <path
              d="M2 10 L18 18"
              stroke="#7d8a86"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M0 8 L5 12"
              stroke="#7d8a86"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect x="16" y="10" width="28" height="22" rx="3" fill="#8fa39d" />
            <rect x="16" y="10" width="28" height="4" rx="2" fill="#a9bbb5" />
            <path
              d="M44 14 Q55 16 44 28"
              stroke="#7d8a86"
              strokeWidth="3"
              fill="none"
            />
          </svg>
          {/* Water falling from the spout into the pot */}
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              style={{ animationDelay: `${500 + delay}ms` }}
              className="animate-pour-drop absolute top-3 -left-1 h-2.5 w-1 rounded-full bg-[#9fd0ea] opacity-0 [animation-iteration-count:2]"
            />
          ))}
        </div>
      )}
    </div>
  );
}

const LEATHER = { base: "#a8683a", dark: "#844e2a", light: "#c48551" };

// The salon's dark wood floor with the baseboard along the top, boards running across.
// Fills whatever box it's put in.
export function WoodFloor() {
  return (
    <>
      <div className="bg-trim/70 absolute inset-x-0 top-0 h-2" />
      <div className="absolute inset-x-0 top-2 bottom-0 bg-[repeating-linear-gradient(to_bottom,#4a3527_0,#4a3527_17px,#3a291e_17px,#3a291e_18px)] dark:brightness-75">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.35),transparent_40%,rgba(255,255,255,0.04))]" />
      </div>
    </>
  );
}

// Channel-tufted cognac leather couch, seen from the front
export function Couch({ className = "" }: { className?: string }) {
  const channels = Array.from({ length: 11 }, (_, i) => 40 + i * 22);
  return (
    <svg viewBox="0 0 300 130" className={className}>
      {/* Back, with its vertical channels */}
      <rect x="14" y="8" width="272" height="72" rx="16" fill={LEATHER.base} />
      {channels.map((x) => (
        <path
          key={x}
          d={`M${x} 14 L${x} 72`}
          stroke={LEATHER.dark}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      <rect
        x="14"
        y="8"
        width="272"
        height="10"
        rx="8"
        fill={LEATHER.light}
        opacity="0.5"
      />
      {/* Seat cushions */}
      <rect x="32" y="66" width="120" height="34" rx="8" fill={LEATHER.light} />
      <rect
        x="148"
        y="66"
        width="120"
        height="34"
        rx="8"
        fill={LEATHER.light}
      />
      <path d="M150 70 L150 98" stroke={LEATHER.dark} strokeWidth="1.5" />
      <rect
        x="32"
        y="66"
        width="236"
        height="6"
        rx="3"
        fill="#d79a63"
        opacity="0.6"
      />
      {/* Arms */}
      <rect x="2" y="38" width="38" height="74" rx="12" fill={LEATHER.base} />
      <rect x="260" y="38" width="38" height="74" rx="12" fill={LEATHER.base} />
      <rect
        x="2"
        y="38"
        width="38"
        height="9"
        rx="6"
        fill={LEATHER.light}
        opacity="0.55"
      />
      <rect
        x="260"
        y="38"
        width="38"
        height="9"
        rx="6"
        fill={LEATHER.light}
        opacity="0.55"
      />
      {/* Front rail and short dark legs */}
      <rect x="30" y="98" width="240" height="14" rx="4" fill={LEATHER.dark} />
      {[14, 120, 180, 286].map((x) => (
        <rect
          key={x}
          x={x - 3}
          y="111"
          width="6"
          height="14"
          rx="1.5"
          fill="#2a1d14"
        />
      ))}
    </svg>
  );
}

// Mints thrown up out of the bowl when it's tapped: sideways and upward reach, and a stagger
const MINT_HOPS = [
  { dx: -9, up: -16, delay: 0 },
  { dx: 2, up: -22, delay: 80 },
  { dx: 10, up: -15, delay: 160 },
];
// Little four-point sparkles around the bowl as the mints land
const SPARKLES = [
  { x: 44, y: 4, delay: 500 },
  { x: 77, y: 2, delay: 620 },
  { x: 61, y: -6, delay: 740 },
];
const sparkle = (x: number, y: number) =>
  `M${x} ${y - 3} L${x + 0.8} ${y - 0.8} L${x + 3} ${y} L${x + 0.8} ${y + 0.8} L${x} ${y + 3} L${x - 0.8} ${y + 0.8} L${x - 3} ${y} L${x - 0.8} ${y - 0.8} Z`;

// Black oval coffee table with a cane shelf underneath, a glass bowl of mints and a wood box on
// top. Tap the bowl and a few mints jump out, spin, and drop back in with a sparkle.
export function CoffeeTable({ className = "" }: { className?: string }) {
  const mints = useBlip(1400);
  return (
    <svg viewBox="0 0 200 80" className={`overflow-visible ${className}`}>
      {/* Bowl of green mints */}
      <g onClick={mints.trigger} className="pointer-events-auto cursor-pointer">
        <rect x="42" y="-4" width="36" height="28" fill="transparent" />
        <path d="M46 14 Q60 26 74 14 Z" fill="#dfe8ea" opacity="0.8" />
        <ellipse cx="60" cy="13" rx="13" ry="4" fill="#2f8a62" />
        <ellipse cx="56" cy="11.5" rx="3" ry="1.6" fill="#5fc495" />
        <ellipse cx="64" cy="12" rx="2.5" ry="1.4" fill="#5fc495" />
        <rect x="57" y="20" width="6" height="4" fill="#dfe8ea" opacity="0.8" />
      </g>
      {mints.on && (
        <g key={`mints-${mints.count}`} className="motion-reduce:hidden">
          {MINT_HOPS.map(({ dx, up, delay }) => (
            <ellipse
              key={dx}
              cx="60"
              cy="12"
              rx="3"
              ry="1.6"
              fill="#5fc495"
              stroke="#2f8a62"
              strokeWidth="0.5"
              style={
                {
                  "--dx": `${dx}px`,
                  "--up": `${up}px`,
                  animationDelay: `${delay}ms`,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                } as CSSProperties
              }
              className="animate-mint-pop"
            />
          ))}
          {SPARKLES.map(({ x, y, delay }) => (
            <path
              key={x}
              d={sparkle(x, y)}
              fill="#f4f3ec"
              style={{
                animationDelay: `${delay}ms`,
                transformBox: "fill-box",
                transformOrigin: "center",
              }}
              className="animate-sparkle"
            />
          ))}
        </g>
      )}
      {/* Wood box */}
      <rect x="120" y="12" width="32" height="12" rx="1.5" fill="#9b6b3e" />
      <rect x="120" y="12" width="32" height="3" fill="#b98353" />
      {/* Top */}
      <rect x="0" y="24" width="200" height="9" rx="4.5" fill="#1c1c1a" />
      <rect x="6" y="24" width="188" height="2" rx="1" fill="#4a4a46" />
      {/* Legs and the cane shelf */}
      {[24, 176].map((x) => (
        <rect
          key={x}
          x={x - 3}
          y="32"
          width="6"
          height="46"
          rx="2"
          fill="#1c1c1a"
        />
      ))}
      <rect x="22" y="56" width="156" height="7" fill="#c9a46c" />
      <rect
        x="22"
        y="56"
        width="156"
        height="7"
        fill="none"
        stroke="#1c1c1a"
        strokeWidth="2"
      />
      {Array.from({ length: 26 }, (_, i) => (
        <path
          key={i}
          d={`M${25 + i * 6} 57 l3 5`}
          stroke="#8a6a3e"
          strokeWidth="0.8"
        />
      ))}
    </svg>
  );
}

// Tan leather stool on a black X-braced frame
function Stool({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 80" className={className}>
      <rect x="4" y="4" width="82" height="16" rx="7" fill={LEATHER.light} />
      <rect
        x="4"
        y="4"
        width="82"
        height="5"
        rx="3"
        fill="#d79a63"
        opacity="0.6"
      />
      <rect x="8" y="17" width="74" height="4" fill={LEATHER.dark} />
      <g stroke="#1c1c1a" strokeWidth="2.5" strokeLinecap="round">
        <path d="M12 21 L10 78" />
        <path d="M78 21 L80 78" />
        <path d="M12 52 L78 70" />
        <path d="M78 52 L12 70" />
      </g>
    </svg>
  );
}

// Cans and bottles on the fridge shelves, a row each
const FRIDGE_ROWS = [
  ["#c8c9cc", "#e04848", "#c8c9cc", "#e04848", "#d9d9d9", "#e04848"],
  ["#d9d9d9", "#e7b3c2", "#9fc9e0", "#d9d9d9", "#7fbf8a", "#e7b3c2"],
  ["#e0c25a", "#7fbf8a", "#7fbf8a", "#e0c25a", "#7fbf8a", "#d9d9d9"],
  ["#b9dcef", "#b9dcef", "#b9dcef", "#b9dcef", "#b9dcef", "#b9dcef"],
];

// Wisps of steam over the brewing cup: [x offset, stagger]
const STEAM = [
  [-2, 0],
  [2, 600],
  [0, 1200],
];

// The coffee cabinet: dark wood top with a kettle, a pod coffee maker, cups, a rack of snacks and
// two pink bowls; below, a black fluted cupboard and a glass-front drinks fridge. Tap the coffee
// maker and it lights up and brews a cup, steam and all; tap the fridge and its glass door swings
// open on its hinge, the inside lights up, cold air rolls out and a can hops on its shelf.
function CoffeeCabinet({ className = "" }: { className?: string }) {
  const brew = useBlip(3800);
  const fridge = useBlip(2600);
  return (
    <svg viewBox="0 0 200 220" className={`overflow-visible ${className}`}>
      {/* Kettle */}
      <path d="M14 70 L16 48 Q26 42 36 48 L38 70 Z" fill="#f1f0ec" />
      <path
        d="M38 52 Q46 58 38 66"
        stroke="#f1f0ec"
        strokeWidth="3"
        fill="none"
      />
      <rect x="12" y="68" width="28" height="4" rx="1" fill="#bdbcb7" />
      {/* Coffee maker, which brews a cup when tapped */}
      <g onClick={brew.trigger} className="pointer-events-auto cursor-pointer">
        <rect x="48" y="30" width="28" height="42" rx="3" fill="#8e9093" />
        <rect x="48" y="30" width="28" height="8" rx="3" fill="#a9abae" />
        <rect x="54" y="50" width="16" height="16" fill="#3c3d3f" />
        <circle
          cx="71"
          cy="34"
          r="1.6"
          fill={brew.on ? "#8ee07e" : "#5a5c5e"}
          className="transition-[fill] duration-300"
        />
      </g>
      {brew.on && (
        <g key={`brew-${brew.count}`} className="pointer-events-none">
          {/* The stream of coffee, then the cup filling */}
          <path
            d="M62 50 L62 60"
            stroke="#5a3a22"
            strokeWidth="1.3"
            strokeDasharray="2 1.5"
            className="motion-safe:animate-coffee-pour"
          />
          <path d="M56 58 L68 58 L67 66 L57 66 Z" fill="#f4f1ea" />
          <path
            d="M68 60 Q71 61 68 64"
            stroke="#f4f1ea"
            strokeWidth="1.2"
            fill="none"
          />
          <rect
            x="57.5"
            y="59"
            width="9"
            height="6"
            fill="#6b4329"
            style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
            className="motion-safe:animate-cup-fill"
          />
          {STEAM.map(([dx, delay]) => (
            <path
              key={delay}
              d={`M${62 + dx} 56 q-1.5 -2 0 -4 q1.5 -2 0 -4`}
              stroke="white"
              strokeWidth="0.9"
              strokeLinecap="round"
              fill="none"
              opacity="0"
              style={{ animationDelay: `${1000 + delay}ms` }}
              className="motion-safe:animate-steam"
            />
          ))}
        </g>
      )}
      <rect x="80" y="40" width="12" height="32" rx="2" fill="#efe9de" />
      {/* Snack rack */}
      <rect
        x="104"
        y="28"
        width="56"
        height="44"
        fill="none"
        stroke="#2a2a28"
        strokeWidth="1.5"
      />
      {[
        ["#e8762f", 106],
        ["#f2c230", 119],
        ["#d9472f", 132],
        ["#f2c230", 145],
      ].map(([fill, x], i) => (
        <g key={i}>
          <rect
            x={Number(x)}
            y="22"
            width="12"
            height="20"
            rx="2"
            fill={String(fill)}
          />
          <rect
            x={Number(x)}
            y="46"
            width="12"
            height="20"
            rx="2"
            fill={String(fill)}
            opacity="0.85"
          />
        </g>
      ))}
      {/* Pink bowls */}
      <path d="M164 62 Q172 74 180 62 Z" fill="#e8a593" />
      <path d="M182 62 Q190 74 198 62 Z" fill="#e8a593" />
      {/* Top */}
      <rect x="0" y="72" width="200" height="9" fill="#4a3a2e" />
      {/* Cupboard, fluted */}
      <rect x="4" y="81" width="192" height="130" fill="#1c1c1b" />
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          d={`M${12 + i * 6} 104 L${12 + i * 6} 206`}
          stroke="#2e2e2c"
          strokeWidth="2"
        />
      ))}
      <path d="M8 100 L96 100" stroke="#2e2e2c" strokeWidth="1.5" />
      <rect x="40" y="90" width="18" height="2" rx="1" fill="#b39a6a" />
      <rect x="88" y="142" width="2" height="16" rx="1" fill="#b9bcbf" />
      {/* Drinks fridge: the cabinet, the lit-up inside, the cans, then the glass door */}
      <g
        onClick={fridge.trigger}
        className="pointer-events-auto cursor-pointer"
      >
        <rect x="104" y="88" width="86" height="118" rx="2" fill="#b9bcbf" />
        <rect x="110" y="94" width="74" height="106" fill="#1f2326" />
        <rect
          x="110"
          y="94"
          width="74"
          height="106"
          fill="#fff3c4"
          opacity={fridge.on ? 0.5 : 0}
          className="transition-opacity duration-300"
        />
        {FRIDGE_ROWS.map((row, r) =>
          row.map((fill, c) => (
            <rect
              key={`${r}-${c}${r === 0 && c === 2 ? `-${fridge.count}` : ""}`}
              x={113 + c * 11.5}
              y={98 + r * 25}
              width="8"
              height={r === 3 ? 18 : 15}
              rx={r === 3 ? 3 : 1}
              fill={fill}
              opacity="0.85"
              className={
                r === 0 && c === 2 && fridge.on
                  ? "motion-safe:animate-can-hop"
                  : undefined
              }
            />
          )),
        )}
        {/* The glass door, hinged on the right, folding back as it swings open */}
        <g
          style={{ transformBox: "fill-box", transformOrigin: "right" }}
          className={`transition-[scale] duration-500 ease-out motion-reduce:transition-none ${fridge.on ? "scale-x-[0.12]" : ""}`}
        >
          <rect
            x="107"
            y="91"
            width="80"
            height="112"
            fill="#9fb4c0"
            fillOpacity="0.28"
            stroke="#c8cbce"
            strokeWidth="3"
          />
          <path
            d="M118 96 L132 198"
            stroke="white"
            strokeOpacity="0.12"
            strokeWidth="6"
          />
          <rect x="111" y="130" width="2" height="22" rx="1" fill="#e3e6e8" />
        </g>
      </g>
      {fridge.on && (
        <g
          key={`fridge-${fridge.count}`}
          className="pointer-events-none motion-reduce:hidden"
        >
          {[
            [116, 150, -14, 0],
            [118, 172, -18, 120],
            [114, 192, -12, 240],
          ].map(([cx, cy, dx, delay]) => (
            <ellipse
              key={cy}
              cx={cx}
              cy={cy}
              rx="7"
              ry="4"
              fill="white"
              style={
                {
                  "--dx": `${dx}px`,
                  animationDelay: `${200 + delay}ms`,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                } as CSSProperties
              }
              className="animate-fridge-mist"
            />
          ))}
        </g>
      )}
      {/* Feet */}
      {[10, 190].map((x) => (
        <rect key={x} x={x - 4} y="210" width="8" height="8" fill="#141413" />
      ))}
    </svg>
  );
}
