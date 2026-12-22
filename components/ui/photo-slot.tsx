// Stands in for a photo the salon hasn't sent yet. Size it like the photo, e.g. "aspect-3/4 rounded-t-full"
export function PhotoSlot({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Photo coming soon: ${label}`}
      className={`bg-foreground/8 text-muted flex items-center justify-center p-4 text-center text-sm ${className}`}
    >
      {label}
    </div>
  );
}
