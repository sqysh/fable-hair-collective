"use client";

import { BlindWindow } from "@/components/footer-room/blind-window";
import { CaneCabinet } from "@/components/footer-room/cane-cabinet";
import { FloorMirror } from "@/components/footer-room/floor-mirror";
import { Kitchenette } from "@/components/footer-room/kitchenette";
import { OrangeDoor } from "@/components/footer-room/orange-door";
import { TowelBaskets } from "@/components/footer-room/towel-baskets";
import { WashStation } from "@/components/footer-room/wash-station";
import { useNightLook } from "@/lib/salon-clock";

// The salon's back room, drawn from their own video, along the top of the site footer: the cream
// wall with the black retro fridge, the microwave on its wire rack and the wicker hamper, two
// windows with wooden blinds and the round baskets of rolled towels between them, and the tall
// scalloped floor mirror, with the cane cabinet of product bottles under the baskets; the moss
// wall with the two wash stations, each a black backwash sink and chair with a mustard corduroy
// pouf, and the orange front door at its end; and the dark wood floor that carries on down into the
// footer. The near window, mirror and first wash station sit in the middle so they stay in view
// on narrow screens.
// Tap the sink and the water runs, the pouf and it squishes, the blinds and they roll up or down,
// the mirror and light glints across it, the fridge and it opens, the microwave and it lights up,
// a towel basket and it rocks on its hook, the door and it opens a crack.
export function FooterRoom({ className = "" }: { className?: string }) {
  // After sunset (with the site's dark colors) the room dims and the ceiling lights come on
  const night = useNightLook();
  return (
    <div aria-hidden className={`relative overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1600 300"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id="footer-room-light" cx="0.3" cy="0" r="0.9">
            <stop offset="0" stopColor="#6d7a44" />
            <stop offset="1" stopColor="#4f5a2e" />
          </radialGradient>
          {/* A pool of warm light thrown down the wall by each ceiling light */}
          <radialGradient id="footer-room-pool" cx="0.5" cy="0" r="0.75">
            <stop offset="0" stopColor="#ffe7b0" stopOpacity="0.55" />
            <stop offset="0.55" stopColor="#ffe7b0" stopOpacity="0.14" />
            <stop offset="1" stopColor="#ffe7b0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Walls: cream on the left, moss on the right, and the recessed light */}
        <rect width="700" height="262" fill="#ece4d2" />
        <rect x="700" width="900" height="262" fill="url(#footer-room-light)" />
        <rect x="696" width="6" height="262" fill="#000" opacity="0.12" />
        <ellipse cx="880" cy="6" rx="22" ry="6" fill="#f8f3e6" />
        <ellipse cx="1240" cy="6" rx="22" ry="6" fill="#f8f3e6" />

        {/* The two windows, with the towel baskets on the wall between them */}
        <BlindWindow x={266} />
        <BlindWindow x={500} />
        <TowelBaskets />

        {/* Light switch */}
        <rect x="1398" y="130" width="16" height="22" rx="2" fill="#e9e4d6" />
        <rect x="1404" y="137" width="4" height="8" rx="1" fill="#c9c3b6" />

        {/* Baseboard and the dark wood floor, boards running across */}
        <rect y="254" width="1600" height="8" fill="#ece8df" />
        <rect y="262" width="1600" height="38" fill="#4a3527" />
        {[279, 297].map((y) => (
          <rect key={y} y={y} width="1600" height="1" fill="#3a291e" />
        ))}

        <Kitchenette />
        <FloorMirror />
        <CaneCabinet />
        <OrangeDoor />

        {/* The two wash stations along the moss wall */}
        <WashStation x={736} />
        <WashStation x={1096} />

        {/* Night: the room dims, then the two ceiling lights throw warm pools down the moss wall.
            None of it takes taps, so everything underneath still works */}
        <g
          pointerEvents="none"
          opacity={night ? 1 : 0}
          className="transition-opacity duration-1000 motion-reduce:transition-none"
        >
          <rect width="1600" height="262" fill="#0b0f14" opacity="0.42" />
          <rect y="262" width="1600" height="38" fill="#0b0f14" opacity="0.3" />
          {[880, 1240].map((cx) => (
            <g key={cx}>
              <ellipse
                cx={cx}
                cy="0"
                rx="190"
                ry="270"
                fill="url(#footer-room-pool)"
              />
              <ellipse cx={cx} cy="6" rx="22" ry="6" fill="#fff4d6" />
              <ellipse
                cx={cx}
                cy="8"
                rx="40"
                ry="12"
                fill="#ffe7b0"
                opacity="0.5"
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
