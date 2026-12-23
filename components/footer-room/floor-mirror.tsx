"use client";

import { useBlip } from "@/lib/use-blip";

// The scalloped frame of the floor mirror: bumps along every edge, [x, y]
const MIRROR_SCALLOPS = [
  ...Array.from({ length: 8 }, (_, i) => [616 + i * 10, 64]),
  ...Array.from({ length: 8 }, (_, i) => [616 + i * 10, 264]),
  ...Array.from({ length: 20 }, (_, i) => [612, 69 + i * 10]),
  ...Array.from({ length: 20 }, (_, i) => [688, 69 + i * 10]),
];

// Tall floor mirror in a scalloped sage frame standing straight against the cream wall, with only a
// shine on the glass; tap it and light glints across
export function FloorMirror() {
  const glint = useBlip(1200);
  return (
    <>
        <g onClick={glint.trigger} className="cursor-pointer">
          <rect
            x="618"
            y="70"
            width="76"
            height="192"
            fill="#000"
            opacity="0.07"
          />
          <rect x="612" y="64" width="76" height="200" rx="4" fill="#949f68" />
          {MIRROR_SCALLOPS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#949f68" />
          ))}
          <rect x="620" y="72" width="60" height="184" fill="#dfe6e3" />
          <clipPath id="footer-mirror-glass">
            <rect x="620" y="72" width="60" height="184" />
          </clipPath>
          <g clipPath="url(#footer-mirror-glass)">
            <path
              d="M620 150 L680 90 L680 112 L620 172 Z"
              fill="white"
              opacity="0.5"
            />
            <path
              d="M620 186 L680 126 L680 134 L620 194 Z"
              fill="white"
              opacity="0.4"
            />
            <path
              key={`glint-${glint.count}`}
              d="M600 120 L630 72 L646 72 L616 120 Z"
              fill="white"
              opacity="0.5"
              className={glint.count ? "motion-safe:animate-mirror-glint" : ""}
            />
          </g>
        </g>
    </>
  );
}
