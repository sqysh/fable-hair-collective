// The cognac leather of the couch and the stool: its base, its creases and where the light catches it
export const LEATHER = { base: "#a8683a", dark: "#844e2a", light: "#c48551" };

// Channel-tufted cognac leather couch, seen from the front
export function Couch({ className = "" }: { className?: string }) {
  const channels = Array.from({ length: 11 }, (_, i) => 40 + i * 22);
  return (
    <svg viewBox="0 0 300 130" className={className}>
      {/* Back, with its vertical channels */}
      <rect x="14" y="8" width="272" height="72" rx="16" fill={LEATHER.base} />
      {channels.map((x) => (
        <path
          key={x}
          d={`M${x} 14 L${x} 72`}
          stroke={LEATHER.dark}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      <rect
        x="14"
        y="8"
        width="272"
        height="10"
        rx="8"
        fill={LEATHER.light}
        opacity="0.5"
      />
      {/* Seat cushions */}
      <rect x="32" y="66" width="120" height="34" rx="8" fill={LEATHER.light} />
      <rect
        x="148"
        y="66"
        width="120"
        height="34"
        rx="8"
        fill={LEATHER.light}
      />
      <path d="M150 70 L150 98" stroke={LEATHER.dark} strokeWidth="1.5" />
      <rect
        x="32"
        y="66"
        width="236"
        height="6"
        rx="3"
        fill="#d79a63"
        opacity="0.6"
      />
      {/* Arms */}
      <rect x="2" y="38" width="38" height="74" rx="12" fill={LEATHER.base} />
      <rect x="260" y="38" width="38" height="74" rx="12" fill={LEATHER.base} />
      <rect
        x="2"
        y="38"
        width="38"
        height="9"
        rx="6"
        fill={LEATHER.light}
        opacity="0.55"
      />
      <rect
        x="260"
        y="38"
        width="38"
        height="9"
        rx="6"
        fill={LEATHER.light}
        opacity="0.55"
      />
      {/* Front rail and short dark legs */}
      <rect x="30" y="98" width="240" height="14" rx="4" fill={LEATHER.dark} />
      {[14, 120, 180, 286].map((x) => (
        <rect
          key={x}
          x={x - 3}
          y="111"
          width="6"
          height="14"
          rx="1.5"
          fill="#2a1d14"
        />
      ))}
    </svg>
  );
}
