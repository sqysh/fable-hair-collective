"use client";

import { type CSSProperties } from "react";
import { useBlip } from "@/lib/use-blip";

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
