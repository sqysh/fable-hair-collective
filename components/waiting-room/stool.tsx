import { LEATHER } from "@/components/waiting-room/couch";

// Tan leather stool on a black X-braced frame
export function Stool({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 80" className={className}>
      <rect x="4" y="4" width="82" height="16" rx="7" fill={LEATHER.light} />
      <rect
        x="4"
        y="4"
        width="82"
        height="5"
        rx="3"
        fill="#d79a63"
        opacity="0.6"
      />
      <rect x="8" y="17" width="74" height="4" fill={LEATHER.dark} />
      <g stroke="#1c1c1a" strokeWidth="2.5" strokeLinecap="round">
        <path d="M12 21 L10 78" />
        <path d="M78 21 L80 78" />
        <path d="M12 52 L78 70" />
        <path d="M78 52 L12 70" />
      </g>
    </svg>
  );
}
