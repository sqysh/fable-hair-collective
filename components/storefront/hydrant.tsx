"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { lessMotion } from "@/lib/motion";
import { round2 } from "@/lib/round";
import { useBlip } from "@/lib/use-blip";

// Water drops thrown from the top of a tapped hydrant: sideways and upward reach in px, and a
// stagger so they don't all leave at once
const SPRAY = [
  { dx: -34, up: -44, delay: 0 },
  { dx: -18, up: -62, delay: 60 },
  { dx: -4, up: -72, delay: 20 },
  { dx: 12, up: -64, delay: 90 },
  { dx: 28, up: -50, delay: 40 },
  { dx: -10, up: -52, delay: 180 },
  { dx: 20, up: -42, delay: 220 },
];

// The hydrant's three outlets around the barrel, as degrees from facing you: the two hose
// nozzles either side and the big pumper cap on the front, with the radius of each cap
const OUTLETS = [
  { at: -90, cap: 4 },
  { at: 0, cap: 5 },
  { at: 90, cap: 4 },
];
const SPIN_MS = 900;

// Turns the hydrant once round, easing in and out, by stepping the angle its outlets sit at
function useSpin() {
  const [angle, setAngle] = useState(0);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const spin = () => {
    if (lessMotion()) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / SPIN_MS);
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      setAngle(t < 1 ? eased * 360 : 0);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };
  return { angle, spin };
}

// One outlet at its place round the barrel (centred on x 17, radius 7): a short stub out from
// the surface ending in a cap, foreshortened as it turns edge-on and darker facing away
function Outlet({
  at,
  cap,
  angle,
}: {
  at: number;
  cap: number;
  angle: number;
}) {
  const turn = ((at + angle) * Math.PI) / 180;
  const sin = round2(Math.sin(turn));
  const cos = round2(Math.cos(turn));
  const base = round2(17 + sin * 7);
  const end = round2(17 + sin * 13);
  // Everything below changes smoothly with the angle, so nothing pops as an outlet comes round
  const away = round2(Math.max(0, -cos) * 0.35);
  const nut = round2(cap * 0.4 * Math.max(0, cos));
  return (
    <g>
      <rect
        x={Math.min(base, end)}
        y="26.5"
        width={round2(Math.abs(end - base))}
        height="7"
        fill="url(#hydrant-trim)"
      />
      <ellipse
        cx={end}
        cy="30"
        rx={Math.max(0.8, round2(cap * Math.abs(cos)))}
        ry={cap}
        fill="#c99a2a"
      />
      {away > 0 && (
        <ellipse
          cx={end}
          cy="30"
          rx={Math.max(0.8, round2(cap * Math.abs(cos)))}
          ry={cap}
          fill="black"
          opacity={away}
        />
      )}
      {nut > 0 && <circle cx={end} cy="30" r={nut} fill="#a87e1c" />}
    </g>
  );
}

// The yellow fire hydrant with its white bonnet, out on the neighbor's sidewalk as on Pleasant
// Street. A tap spins it round
// once, its outlets turning round the barrel while the light on it stays put, and sends a
// little water spouting out of the top.
export function Hydrant() {
  const spray = useBlip(1500);
  const { angle, spin } = useSpin();
  // Rounded like the drawing, so an outlet pointing straight sideways stays on one side
  const facing = (at: number) =>
    round2(Math.cos(((at + angle) * Math.PI) / 180)) >= 0;
  const outlets = (front: boolean) =>
    OUTLETS.filter(({ at }) => facing(at) === front).map(({ at, cap }) => (
      <Outlet key={at} at={at} cap={cap} angle={angle} />
    ));

  return (
    <div
      aria-hidden
      onClick={() => {
        spin();
        spray.trigger();
      }}
      className="pointer-events-auto relative cursor-pointer"
    >
      <svg viewBox="0 0 34 56" className="h-37.5 w-22.75">
        <defs>
          {/* Light from the left: a round barrel, bright on one side and shaded on the other */}
          <linearGradient id="hydrant-body">
            <stop offset="0" stopColor="#c0921f" />
            <stop offset="0.3" stopColor="#f3cb57" />
            <stop offset="0.6" stopColor="#e0b23c" />
            <stop offset="1" stopColor="#a47a19" />
          </linearGradient>
          {/* The white bonnet and top flange, lit the same way */}
          <linearGradient id="hydrant-cap">
            <stop offset="0" stopColor="#c9cac4" />
            <stop offset="0.3" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#efefea" />
            <stop offset="1" stopColor="#aeafa8" />
          </linearGradient>
          <linearGradient id="hydrant-trim">
            <stop offset="0" stopColor="#a47a19" />
            <stop offset="0.35" stopColor="#dcae42" />
            <stop offset="1" stopColor="#87640f" />
          </linearGradient>
        </defs>
        <ellipse cx="17" cy="54" rx="13" ry="2" fill="#000" opacity="0.2" />
        {/* Outlets turned away from you sit behind the barrel */}
        {outlets(false)}
        <path d="M9 14 Q17 2 25 14 Z" fill="url(#hydrant-cap)" />
        <rect x="15.5" y="3" width="3" height="4" fill="url(#hydrant-cap)" />
        <rect
          x="7"
          y="14"
          width="20"
          height="4"
          rx="1"
          fill="url(#hydrant-cap)"
        />
        <rect x="10" y="18" width="14" height="30" fill="url(#hydrant-body)" />
        <rect
          x="6"
          y="48"
          width="22"
          height="5"
          rx="1"
          fill="url(#hydrant-trim)"
        />
        {outlets(true)}
      </svg>
      {spray.on && (
        <span key={`spray-${spray.count}`} className="absolute top-2 left-1/2">
          <span className="motion-safe:animate-water-spout absolute bottom-0 h-12 w-1.5 origin-bottom -translate-x-1/2 rounded-full bg-linear-to-t from-[#9fd0ea] to-transparent [animation-delay:250ms] motion-reduce:hidden" />
          {SPRAY.map(({ dx, up, delay }) => (
            <span
              key={`${dx}-${up}`}
              style={
                {
                  "--dx": `${dx}px`,
                  "--up": `${up}px`,
                  animationDelay: `${250 + delay}ms`,
                } as CSSProperties
              }
              className="motion-safe:animate-water-drop absolute -mt-1.25 -ml-1.25 size-2.5 rounded-full bg-[#9fd0ea] motion-reduce:hidden"
            />
          ))}
        </span>
      )}
    </div>
  );
}
