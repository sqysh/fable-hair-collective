"use client";

import { useState } from "react";
import { useNightLook } from "@/lib/salon-clock";

// A window with wooden blinds on a brass rail; tap to roll them up or down. Drawn at x=500 and
// moved to its place on the wall
export function BlindWindow({ x }: { x: number }) {
  const [up, setUp] = useState(false);
  // Evening sky through the glass after sunset
  const night = useNightLook();

  return (
    <g
      onClick={() => setUp(!up)}
      transform={`translate(${x - 500} 0)`}
      className="cursor-pointer"
    >
      <rect x="500" y="46" width="100" height="164" fill="#f6f3ec" />
      <rect
        x="510"
        y="56"
        width="80"
        height="144"
        fill={night ? "#1d2a3a" : "#e3ebe8"}
        className="transition-[fill] duration-1000"
      />
      <rect
        x="510"
        y="150"
        width="80"
        height="50"
        fill={night ? "#16212e" : "#cfdcd6"}
        className="transition-[fill] duration-1000"
      />
      <rect
        x="510"
        y="56"
        width="80"
        height={up ? 22 : 84}
        fill="#c99a6a"
        className="transition-[height] duration-700 ease-in-out motion-reduce:transition-none"
      />
      {Array.from({ length: 14 }, (_, i) => 62 + i * 6).map((y) => (
        <rect
          key={y}
          x="510"
          y={y}
          width="80"
          height="1.2"
          fill="#a87a4c"
          opacity={!up || y < 78 ? 1 : 0}
          className="transition-opacity duration-500 motion-reduce:transition-none"
        />
      ))}
      <rect x="506" y="52" width="88" height="6" rx="1" fill="#c9a24e" />
    </g>
  );
}
