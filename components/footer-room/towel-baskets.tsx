"use client";

import { useState } from "react";

// Where the three towel baskets hang between the windows, and how the rolled towels pack into
// each one, as offsets from its center
const TOWEL_BASKETS = [393, 434, 475];
const TOWEL_ROLLS = [
  [-5, -8],
  [5, -8],
  [-9, 1],
  [0, 0],
  [9, 1],
  [-4, 8],
  [5, 8],
];

// The three baskets hung on the wall between the windows; tap one and it rocks on its hook
export function TowelBaskets() {
  const [baskets, setBaskets] = useState([0, 0, 0]);
  return (
    <>
        {TOWEL_BASKETS.map((cx, n) => (
          <g
            key={`basket-${cx}-${baskets[n]}`}
            onClick={() =>
              setBaskets(baskets.map((c, k) => (k === n ? c + 1 : c)))
            }
            style={{ transformBox: "fill-box", transformOrigin: "top" }}
            className={`cursor-pointer ${baskets[n] ? "motion-safe:animate-basket-wiggle" : ""}`}
          >
            <TowelBasket cx={cx} />
          </g>
        ))}
    </>
  );
}

// A round wire basket hung sideways on the wall, full of rolled black towels inside its gold rim
function TowelBasket({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 112) scale(1.3)`}>
      <circle cx="2" cy="3" r="15" fill="#000" opacity="0.07" />
      <circle r="15" fill="#e3dccb" />
      {TOWEL_ROLLS.map(([dx, dy]) => (
        <g key={`${dx}-${dy}`}>
          <circle cx={dx} cy={dy} r="6.2" fill="#1c1c1c" />
          <circle
            cx={dx}
            cy={dy}
            r="2.6"
            fill="none"
            stroke="#2e2e2e"
            strokeWidth="0.8"
          />
        </g>
      ))}
      <circle r="15" fill="none" stroke="#c9a24e" strokeWidth="1.4" />
    </g>
  );
}
