// The wood cabinet under the towel baskets: two arched cane doors with brass pulls, and the row of
// white pump bottles on top
export function CaneCabinet() {
  return (
    <>
      <ellipse cx="433" cy="264" rx="64" ry="3" fill="#000" opacity="0.2" />
      <rect x="372" y="198" width="122" height="58" rx="2" fill="#6b4a32" />
      <rect x="370" y="196" width="126" height="5" rx="1.5" fill="#7a5640" />
      {[378, 436].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 250 L${x} 222 Q${x} 206 ${x + 26} 206 Q${x + 52} 206 ${x + 52} 222 L${x + 52} 250 Z`}
            fill="#d9b77a"
            stroke="#5a3d28"
            strokeWidth="2"
          />
          {[0, 6, 12, 18, 24, 30, 36, 42].map((dy) => (
            <path
              key={dy}
              d={`M${x + 2} ${212 + dy} L${x + 50} ${212 + dy}`}
              stroke="#c09a5c"
              strokeWidth="0.8"
              opacity={212 + dy < 250 ? 1 : 0}
            />
          ))}
        </g>
      ))}
      <rect x="428" y="222" width="2" height="12" rx="1" fill="#c9a24e" />
      <rect x="436" y="222" width="2" height="12" rx="1" fill="#c9a24e" />
      <path
        d="M376 256 L376 262 M490 256 L490 262"
        stroke="#4a3322"
        strokeWidth="3"
      />
      {[380, 394, 408, 422, 444, 458, 472].map((x) => (
        <g key={x}>
          <rect x={x} y="176" width="10" height="20" rx="1.5" fill="#f6f5f0" />
          <rect
            x={x + 2}
            y="183"
            width="6"
            height="7"
            fill="#9ccbd2"
            opacity="0.7"
          />
          <rect x={x + 4} y="170" width="2" height="6" fill="#e6e4dc" />
          <rect x={x + 3} y="169" width="6" height="2" rx="1" fill="#e6e4dc" />
        </g>
      ))}
    </>
  );
}
