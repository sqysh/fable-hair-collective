"use client";

import { useEffect, useRef, useState } from "react";
import { FigTree } from "@/components/plants";
import { useBlip } from "@/lib/use-blip";

// Times the fig can be watered before it's fully grown, and when in the pour it takes the water
const FIG_FULL_GROWN = 3;
const FIG_DRINKS_AT_MS = 900;

// The fig behind the couch. Tap it and a watering can swings in and tips over the pot; as the
// water goes in the fig stands a little taller and unfolds a new leaf, up to three times.
export function WaterableFig({ className = "" }: { className?: string }) {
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
