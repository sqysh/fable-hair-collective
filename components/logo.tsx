// The salon's logo, from their own artwork: script "Fable" over "Hair Collective" in a circle
// wrapped with leafy branches (public/logo.svg). It's drawn in the current text color through a
// mask, so it can be ink by day, cream at night, or white on the door glass. Give it a height;
// the width follows. With a `label` it's announced as an image, otherwise it's decoration.
export function Logo({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block aspect-636/558 shrink-0 bg-current mask-[url(/logo.svg)] mask-contain mask-center mask-no-repeat ${className}`}
    />
  );
}
