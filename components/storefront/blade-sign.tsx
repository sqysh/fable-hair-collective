"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useLessMotion } from "@/lib/motion";

// The hanging sign as a damped pendulum swinging toward you and away (about one swing a second).
// A light breeze keeps it moving a little; a tap pushes it away from you from wherever it is, so
// it never jumps, and taps add up like pushing a swing. Returns the push. Holds still when the
// visitor prefers reduced motion or has paused the site's animations.
const SWING_RATE = 2 * Math.PI; // radians per second: about one swing a second
const SWING_DAMPING = 0.09;
const MAX_SWING = 32; // degrees
const BREEZE = 5; // degrees

function usePendulum(target: RefObject<HTMLDivElement | null>) {
  const motion = useRef({ angle: 0, speed: 0 });
  const still = useLessMotion();

  useEffect(() => {
    if (still) {
      // Paused or reduced motion: settle to hanging straight on the next frame
      const settle = requestAnimationFrame(() => {
        motion.current.angle = 0;
        motion.current.speed = 0;
        if (target.current) target.current.style.transform = "";
      });
      return () => cancelAnimationFrame(settle);
    }
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const m = motion.current;
      // Spring back toward where the breeze is nudging it, minus a little friction
      const breeze = BREEZE * Math.sin((now / 1000) * ((2 * Math.PI) / 3.8));
      const accel =
        -(SWING_RATE ** 2) * (m.angle - breeze) -
        2 * SWING_DAMPING * SWING_RATE * m.speed;
      m.speed += accel * dt;
      m.angle = Math.max(
        -MAX_SWING,
        Math.min(MAX_SWING, m.angle + m.speed * dt),
      );
      if (target.current)
        target.current.style.transform = `perspective(500px) rotateX(${m.angle.toFixed(2)}deg)`;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, still]);

  return () => {
    // Negative is away from you
    motion.current.speed -= 160;
  };
}

// The hanging blade sign off the brick pillar: an iron scroll bracket and a board with
// the salon's logo painted on, swinging on its chains. Drawn face-on, as an illustration would.
export function BladeSign() {
  const swing = useRef<HTMLDivElement>(null);
  const push = usePendulum(swing);
  return (
    <div aria-hidden className="relative h-46 w-30">
      {/* Iron bracket: the arm runs out from the wall with a scroll bracing it from above, so the
          chains hang clear underneath from two eye rings */}
      <svg viewBox="0 0 120 34" className="h-8.5 w-30">
        <rect x="0" y="26" width="120" height="3.5" fill="#1f211c" />
        <path
          d="M2 4 C 40 4, 60 26, 100 27"
          stroke="#1f211c"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M2 4 q 10 2 8 10 q -2 6 -8 3"
          stroke="#1f211c"
          strokeWidth="2"
          fill="none"
        />
        <rect x="0" y="0" width="4" height="34" fill="#1f211c" />
        <circle cx="117" cy="27.7" r="3" fill="#1f211c" />
        {[25, 103].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="31.5"
            r="2.2"
            fill="none"
            stroke="#1f211c"
            strokeWidth="1.3"
          />
        ))}
      </svg>
      {/* Hangs from the eye rings and swings toward you and away, pivoting on them */}
      <div
        ref={swing}
        onClick={push}
        className="absolute top-8 left-3 flex w-26 origin-top cursor-pointer flex-col"
      >
        <svg viewBox="0 0 104 24" className="h-6 w-26">
          {[13, 91].map((x) =>
            [3, 8.5, 14, 19.5].map((y, i) => (
              <ellipse
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                rx={i % 2 ? 1 : 1.6}
                ry="2.8"
                fill="none"
                stroke="#1f211c"
                strokeWidth="1.1"
              />
            )),
          )}
        </svg>
        <svg
          viewBox="0 0 104 128"
          className="-mt-1.75 h-32 w-26 drop-shadow-[0_6px_8px_rgba(0,0,0,0.25)]"
        >
          <rect x="2" y="2" width="100" height="124" rx="8" fill="#3f4526" />
          {/* Eye screws the chains hook into */}
          {[13, 91].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="4.5"
              r="2"
              fill="none"
              stroke="#1f211c"
              strokeWidth="1.2"
            />
          ))}
          <rect
            x="7"
            y="7"
            width="90"
            height="114"
            rx="5"
            fill="none"
            stroke="#f4f3ec"
            strokeWidth="1.5"
          />
          {/* The salon's logo, painted on the board */}
          <image href="/logo-white.svg" x="10" y="27" width="84" height="74" />
        </svg>
      </div>
    </div>
  );
}
