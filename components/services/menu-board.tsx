"use client";

import { useBlip } from "@/components/home/storefront";

// The sandwich board for the Services page's title band: a chalkboard A-frame with today's menu
// chalked on, standing on the floor. A tap knocks it and it rocks on its legs.
export function MenuBoard({ className = "" }: { className?: string }) {
  const knock = useBlip(900);
  return (
    <span
      key={knock.count}
      aria-hidden
      onClick={knock.trigger}
      className={`block origin-bottom cursor-pointer drop-shadow-[12px_10px_12px_rgba(0,0,0,0.3)] ${knock.count ? "motion-safe:animate-rock" : ""} ${className}`}
    >
      <svg viewBox="0 0 180 250" className="h-full w-full">
        {/* Legs, splayed, then the board in its wood frame */}
        <path
          d="M30 20 L10 248 M150 20 L170 248"
          stroke="#6b4a32"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <rect
          x="22"
          y="14"
          width="136"
          height="186"
          rx="3"
          fill="#24271f"
          stroke="#6b4a32"
          strokeWidth="8"
        />
        {/* Old chalk smudged across the slate */}
        <path
          d="M36 70 Q90 60 144 74 M40 168 Q86 176 140 162"
          stroke="#f4f3ec"
          strokeWidth="10"
          opacity="0.04"
          fill="none"
        />
        <g className="font-hand" fill="#f4f3ec" textAnchor="middle">
          <text x="90" y="54" fontSize="23">
            today&rsquo;s menu
          </text>
          <text x="90" y="92" fontSize="18">
            cuts &middot; color
          </text>
          <text x="90" y="122" fontSize="18">
            curls &middot; blowouts
          </text>
          <text x="90" y="152" fontSize="18">
            walk-ins welcome
          </text>
          <text x="90" y="182" fontSize="18" fill="#e0b452">
            &#9825;
          </text>
        </g>
      </svg>
    </span>
  );
}
