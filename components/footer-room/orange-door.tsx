"use client";

import { useBlip } from "@/lib/use-blip";

// The orange front door at the end of the moss wall, in its white trim, with the brass knob and
// deadbolt; tap it and it opens a crack onto the daylight
export function OrangeDoor() {
  const door = useBlip(1600);
  return (
    <>
        <g onClick={door.trigger} className="cursor-pointer">
          <rect x="1426" y="54" width="92" height="208" fill="#ece8df" />
          <rect x="1432" y="60" width="80" height="202" fill="#f6f1e2" />
          <g
            style={{
              transform: door.on ? "scaleX(0.82)" : "none",
              transformBox: "fill-box",
              transformOrigin: "right",
            }}
            className="transition-transform duration-500 ease-out motion-reduce:transition-none"
          >
            <rect x="1432" y="60" width="80" height="202" fill="#c8613f" />
            <rect
              x="1442"
              y="72"
              width="60"
              height="78"
              rx="1"
              fill="none"
              stroke="#b0532f"
              strokeWidth="2"
            />
            <rect
              x="1442"
              y="164"
              width="60"
              height="86"
              rx="1"
              fill="none"
              stroke="#b0532f"
              strokeWidth="2"
            />
            <circle cx="1440" cy="160" r="3.5" fill="#c9a24e" />
            <rect
              x="1436"
              y="142"
              width="7"
              height="7"
              rx="1.5"
              fill="#c9a24e"
            />
          </g>
        </g>
    </>
  );
}
