import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
};

// Small spaced-caps label, display-font heading, optional intro line
export function SectionHeading({ eyebrow, title, intro, align = "left", as: Heading = "h2", className = "" }: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={`flex flex-col gap-4 ${centered ? "items-center text-center" : ""} ${className}`}>
      {eyebrow && <p className="text-xs font-medium tracking-[0.24em] text-accent uppercase">{eyebrow}</p>}
      <Heading className="font-display text-4xl leading-[1.1] tracking-wide uppercase sm:text-5xl">{title}</Heading>
      {intro && <p className="max-w-xl text-lg text-muted">{intro}</p>}
    </div>
  );
}
