"use client";

import { type CSSProperties } from "react";
import { useBlip } from "@/lib/use-blip";

// Bubbles that rise out of the basin when the tap runs: sideways drift and a stagger
const BUBBLES = [
  { dx: -14, size: 7, delay: 0 },
  { dx: 6, size: 9, delay: 150 },
  { dx: -4, size: 6, delay: 300 },
  { dx: 16, size: 8, delay: 420 },
  { dx: -18, size: 5, delay: 560 },
  { dx: 2, size: 10, delay: 700 },
  { dx: 12, size: 6, delay: 860 },
];

// One wash station: the backwash sink and chair with the mustard corduroy pouf beside it,
// drawn at x=736 and moved to its place on the wall. Tap the sink and the water runs, the pouf
// and it squishes
export function WashStation({ x }: { x: number }) {
  const water = useBlip(2000);
  const squish = useBlip(700);

  return (
    <g transform={`translate(${x - 736} 0)`}>
      {/* Backwash sink and chair; tap to run the water */}
      <g onClick={water.trigger} className="cursor-pointer">
        {/* Soft shadows where the cabinet and chair meet the floor */}
        <ellipse cx="767" cy="264" rx="28" ry="3" fill="#000" opacity="0.3" />
        <ellipse
          cx="858"
          cy="264"
          rx="40"
          ry="3.5"
          fill="#000"
          opacity="0.35"
        />
        {/* The sink in side view: the black cabinet on its kick base, the neck, and the
            glossy bowl tilted toward the chair with the dip where the client's neck rests,
            and the spray tap at the back */}
        <rect x="744" y="170" width="46" height="92" rx="3" fill="#161616" />
        <rect x="744" y="170" width="46" height="3" rx="1.5" fill="#262626" />
        <rect x="748" y="255" width="38" height="7" fill="#0e0e0e" />
        <rect x="762" y="150" width="20" height="22" fill="#141414" />
        <path
          d="M736 116 Q737 113 741 113 L806 120 Q814 130 822 122 L830 121 Q832 121 831 124 Q824 146 796 154 L770 156 Q748 150 738 124 Z"
          fill="#1d1d1d"
        />
        <path
          d="M741 115 L806 121 Q814 131 822 123 L829 122"
          stroke="#4a4a4a"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M748 128 Q760 146 786 150"
          stroke="#3a3a3a"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M752 116 L752 106 Q752 101 758 101 L766 101"
          stroke="#c7cacd"
          strokeWidth="2.5"
          fill="none"
        />
        {/* The chair in side view, facing out of the room: the back cushion reclined so
            the client's head rests in the bowl's dip, the squared arm panel that hides the
            seat, and the angled black foot on a footplate that ties
            it to the sink */}
        <rect x="788" y="258" width="52" height="4" fill="#101010" />
        <g transform="rotate(-21 829 168)">
          <rect x="813" y="128" width="32" height="80" rx="8" fill="#202020" />
          <rect x="840" y="133" width="2" height="70" rx="1" fill="#363636" />
        </g>
        <rect x="808" y="186" width="84" height="54" rx="7" fill="#242424" />
        <rect x="811" y="186" width="78" height="5" rx="2.5" fill="#3a3a3a" />
        <rect x="884" y="191" width="7" height="46" rx="3" fill="#1c1c1c" />
        <path d="M814 234 L882 234" stroke="#1a1a1a" strokeWidth="1.5" />
        <path
          d="M830 240 L872 240 L888 259 Q889 262 885 262 L836 262 Q833 262 833 259 Z"
          fill="#121212"
        />
      </g>
      {water.on && (
        <g key={`water-${water.count}`} className="motion-reduce:hidden">
          <path
            d="M765 103 Q767 110 765 118"
            stroke="#9fd0ea"
            strokeWidth="2.5"
            strokeDasharray="4 3"
            fill="none"
            className="animate-coffee-pour"
          />
          {BUBBLES.map(({ dx, size, delay }) => (
            <circle
              key={dx}
              cx={772}
              cy={124}
              r={size / 2}
              fill="white"
              fillOpacity="0.35"
              stroke="white"
              strokeOpacity="0.8"
              strokeWidth="1"
              style={
                {
                  "--dx": `${dx}px`,
                  animationDelay: `${delay}ms`,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                } as CSSProperties
              }
              className="animate-bubble-rise"
            />
          ))}
        </g>
      )}

      {/* Mustard corduroy pouf; tap to squish it */}
      <ellipse cx="950" cy="267" rx="48" ry="4" fill="#000" opacity="0.3" />
      <g
        key={`pouf-${squish.count}`}
        onClick={squish.trigger}
        style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
        className={`cursor-pointer ${squish.count ? "motion-safe:animate-pouf-squish" : ""}`}
      >
        <rect x="906" y="204" width="88" height="62" rx="18" fill="#d4a52a" />
        {Array.from({ length: 8 }, (_, i) => 916 + i * 9.5).map((x) => (
          <path
            key={x}
            d={`M${x} 208 L${x} 262`}
            stroke="#b98a1c"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
        <ellipse cx="950" cy="208" rx="40" ry="7" fill="#e2b947" />
      </g>
    </g>
  );
}
