"use client";

import { PiPauseBold, PiPlayBold } from "react-icons/pi";
import { setMotionPaused, useMotionPaused } from "@/lib/motion";

// The footer's switch for pausing everything on the site that moves on its own
export function MotionToggle({ className = "" }: { className?: string }) {
  const paused = useMotionPaused();

  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 ${className}`}
    >
      {paused ? (
        <PiPlayBold aria-hidden className="size-3.5" />
      ) : (
        <PiPauseBold aria-hidden className="size-3.5" />
      )}
      {paused ? "Play animations" : "Pause animations"}
    </button>
  );
}
