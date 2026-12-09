type GhostWordProps = {
  children: string;
  vertical?: boolean;
  // Position and size it, e.g. "-bottom-6 left-0 text-[18vw]"
  className?: string;
};

// A giant, barely-there word behind a section. The parent needs `relative` and usually `overflow-hidden`.
export function GhostWord({ children, vertical = false, className = "" }: GhostWordProps) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute -z-10 font-display leading-none whitespace-nowrap text-foreground/5 uppercase select-none ${
        vertical ? "rotate-180 [writing-mode:vertical-rl]" : ""
      } ${className}`}
    >
      {children}
    </span>
  );
}
