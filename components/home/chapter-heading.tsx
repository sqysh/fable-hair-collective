import type { ReactNode } from "react";

type ChapterHeadingProps = {
  chapter: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  // On the moss wall the labels switch to the wall's own tones
  onWall?: boolean;
};

// "Chapter I" label over a big editorial title, with an optional intro on the right
export function ChapterHeading({
  chapter,
  title,
  intro,
  id,
  onWall = false,
}: ChapterHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
      <div>
        <p
          className={`mb-4 text-xs font-semibold tracking-[0.24em] uppercase ${onWall ? "text-wall-muted" : "text-accent"}`}
        >
          {chapter}
        </p>
        <h2
          id={id}
          className="font-editorial text-6xl leading-[0.9] tracking-tight sm:text-8xl"
        >
          {title}
        </h2>
      </div>
      {intro && (
        <p
          className={`max-w-sm text-lg ${onWall ? "text-wall-muted" : "text-muted"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
