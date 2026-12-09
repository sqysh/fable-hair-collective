import { Fragment, type CSSProperties, type ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  // Seconds per full loop; higher is slower
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  // Repeats the children inside each half so short content still fills wide screens
  repeat?: number;
  className?: string;
};

// Endless horizontal scroll in pure CSS (no client JS). The content is rendered twice
// and the track slides by half its width, so the loop has no seam.
export function Marquee({ children, duration = 40, reverse = false, pauseOnHover = false, repeat = 2, className = "" }: MarqueeProps) {
  const half = Array.from({ length: repeat }, (_, i) => <Fragment key={i}>{children}</Fragment>);

  return (
    <div className={`flex overflow-hidden ${className}`}>
      <div
        className={`flex w-max shrink-0 animate-marquee motion-reduce:animate-none ${pauseOnHover ? "hover:[animation-play-state:paused]" : ""}`}
        style={{ "--marquee-duration": `${duration}s`, animationDirection: reverse ? "reverse" : undefined } as CSSProperties}
      >
        <div className="flex shrink-0 items-center">{half}</div>
        <div aria-hidden className="flex shrink-0 items-center">
          {half}
        </div>
      </div>
    </div>
  );
}
