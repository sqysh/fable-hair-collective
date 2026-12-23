"use client";

import { type CSSProperties } from "react";
import { useBlip } from "@/lib/use-blip";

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
export function CoffeeCabinet({ className = "" }: { className?: string }) {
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
