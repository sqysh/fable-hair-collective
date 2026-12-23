"use client";

import { useBlip } from "@/lib/use-blip";

// The kitchenette on the cream wall: the black retro fridge, the microwave on its wire rack, and
// the wicker hamper. Tap the fridge and its door swings open, the microwave and it lights up
export function Kitchenette() {
  const fridge = useBlip(1800);
  const microwave = useBlip(2200);
  return (
    <>
        <g transform="translate(-244 0)">
          <ellipse
            cx="298"
            cy="265"
            rx="54"
            ry="4"
            fill="#000"
            opacity="0.25"
          />
          <ellipse
            cx="420"
            cy="265"
            rx="76"
            ry="3.5"
            fill="#000"
            opacity="0.2"
          />
          <g onClick={fridge.trigger} className="cursor-pointer">
            <path
              d="M250 262 L250 112 Q250 92 270 92 L326 92 Q346 92 346 112 L346 262 Z"
              fill="#121212"
            />
            {/* Inside, seen when the lower door swings open */}
            <rect x="254" y="154" width="88" height="104" fill="#f1eee2" />
            {[186, 220].map((y) => (
              <rect
                key={y}
                x="254"
                y={y}
                width="88"
                height="2"
                fill="#cfcabb"
              />
            ))}
            <rect
              x="262"
              y="166"
              width="10"
              height="20"
              rx="2"
              fill="#9fc3a0"
            />
            <rect
              x="276"
              y="170"
              width="10"
              height="16"
              rx="2"
              fill="#e0b452"
            />
            <rect
              x="262"
              y="202"
              width="22"
              height="18"
              rx="3"
              fill="#d98c6a"
            />
            <g
              style={{
                transform: fridge.on ? "scaleX(0.12)" : "none",
                transformBox: "fill-box",
                transformOrigin: "right",
              }}
              className="transition-transform duration-500 ease-out motion-reduce:transition-none"
            >
              <rect x="250" y="152" width="96" height="110" fill="#161616" />
              <rect
                x="256"
                y="164"
                width="16"
                height="4"
                rx="2"
                fill="#c7cacd"
              />
              <rect
                x="334"
                y="158"
                width="4"
                height="96"
                fill="#fff"
                opacity="0.06"
              />
            </g>
            <rect x="250" y="148" width="96" height="4" fill="#c7cacd" />
            <rect x="256" y="132" width="16" height="4" rx="2" fill="#c7cacd" />
            <rect
              x="334"
              y="100"
              width="4"
              height="44"
              fill="#fff"
              opacity="0.08"
            />
          </g>

          {/* Wire rack: posts, shelves, the red boxes and the green tray on it */}
          <g stroke="#2a2a2a" strokeWidth="3">
            <path d="M356 200 L356 262 M432 200 L432 262" />
            <path d="M354 232 L434 232 M354 258 L434 258" strokeWidth="2.5" />
          </g>
          <rect x="352" y="198" width="84" height="5" rx="1" fill="#3a2a20" />
          <rect x="366" y="212" width="11" height="20" fill="#c8463a" />
          <rect x="379" y="214" width="11" height="18" fill="#d65a4a" />
          <rect x="374" y="244" width="46" height="14" rx="2" fill="#5bb04a" />
          <g onClick={microwave.trigger} className="cursor-pointer">
            <rect
              x="354"
              y="160"
              width="80"
              height="38"
              rx="3"
              fill="#141414"
            />
            <rect
              x="360"
              y="166"
              width="52"
              height="26"
              rx="2"
              fill={microwave.on ? "#e8b85a" : "#2a2a2a"}
              className="transition-colors duration-300 motion-reduce:transition-none"
            />
            <rect
              x="416"
              y="168"
              width="13"
              height="5"
              fill={microwave.on ? "#7fe08a" : "#2f3a30"}
            />
            {[178, 183, 188].map((y) => (
              <rect
                key={y}
                x="417"
                y={y}
                width="11"
                height="2"
                fill="#3a3a3a"
              />
            ))}
          </g>

          {/* Wicker hamper with its lid */}
          <rect x="440" y="200" width="54" height="62" rx="2" fill="#c9a878" />
          {[208, 216, 224, 232, 240, 248, 256].map((y) => (
            <path
              key={y}
              d={`M442 ${y} L492 ${y}`}
              stroke="#a8875a"
              strokeWidth="2"
              strokeDasharray="5 3"
              strokeDashoffset={y % 16 ? 0 : 4}
            />
          ))}
          <rect x="437" y="194" width="60" height="8" rx="2" fill="#bf9d6c" />
          <rect x="460" y="210" width="14" height="4" rx="2" fill="#7a5c3a" />
        </g>
    </>
  );
}
