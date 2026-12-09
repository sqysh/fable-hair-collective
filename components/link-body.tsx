"use client";

import { useLinkStatus } from "next/link";
import type { ReactNode } from "react";

type LinkBodyProps = {
  children: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  className?: string;
};

// Use as the child of a <Link> to show a loader while that navigation is pending.
// The loader takes the icon's place (the end icon if there are two); with no icon
// it floats after the text. Neither case shifts the layout.
export function LinkBody({ children, startIcon, endIcon, className = "" }: LinkBodyProps) {
  const { pending } = useLinkStatus();
  const loaderSide = endIcon ? "end" : startIcon ? "start" : "text";

  return (
    <span className={`inline-flex items-center gap-[0.5em] ${className}`}>
      {startIcon && <IconSlot icon={startIcon} pending={pending && loaderSide === "start"} />}

      <span className={loaderSide === "text" ? "relative" : undefined}>
        {children}
        {loaderSide === "text" && (
          <span
            aria-hidden
            className={`pointer-events-none absolute top-1/2 left-full ml-[0.4em] flex -translate-y-1/2 transition-opacity duration-150 ${
              pending ? "opacity-100 delay-100" : "opacity-0"
            }`}
          >
            <Spinner />
          </span>
        )}
      </span>

      {endIcon && <IconSlot icon={endIcon} pending={pending && loaderSide === "end"} />}

      <span className="sr-only" aria-live="polite">
        {pending ? "Loading" : ""}
      </span>
    </span>
  );
}

// Icon and spinner share one 1em cell and cross-fade, so swapping never moves anything.
// The 100ms delay keeps near-instant (prefetched) navigations from flickering.
function IconSlot({ icon, pending }: { icon: ReactNode; pending: boolean }) {
  return (
    <span aria-hidden className="inline-grid size-[1em] shrink-0 place-items-center *:col-start-1 *:row-start-1">
      <span className={`flex transition-opacity duration-150 ${pending ? "opacity-0 delay-100" : "opacity-100"}`}>
        {icon}
      </span>
      <span className={`flex transition-opacity duration-150 ${pending ? "opacity-100 delay-100" : "opacity-0"}`}>
        <Spinner />
      </span>
    </span>
  );
}

function Spinner() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-[1em] motion-safe:animate-spin">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
