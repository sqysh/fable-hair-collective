// Height of the ground (street, curb, brick) under the storefront wall, in px
export const SIDEWALK_HEIGHT = 88;

// The sidewalk's brick pavers, seen at a low angle: rows farther from you (near the wall) look
// thinner, so they grow toward the curb. Weathered, dusty reds with the odd grayed paver.
const PAVER_ROWS = [3, 3.4, 3.9, 4.4, 5, 5.6, 6.4, 7.3, 8.3, 9.4];
const PAVER_AREA = SIDEWALK_HEIGHT - 28;
const PAVER_SHADES = [
  "#8f5848",
  "#7f4d40",
  "#996251",
  "#86584d",
  "#7a4a3e",
  "#a06a58",
  "#8b5a4f",
  "#8e7268",
];

const paverRows = (() => {
  const scale = PAVER_AREA / PAVER_ROWS.reduce((sum, h) => sum + h, 0);
  let y = 10;
  return PAVER_ROWS.map((raw, row) => {
    const h = raw * scale;
    const w = h * 3.2;
    const joint = Math.max(0.6, h * 0.12);
    // Each row repeats five pavers in different shades, shifted so joints never line up row to row
    const pavers = Array.from(
      { length: 5 },
      (_, i) => PAVER_SHADES[(i * 3 + row * 5) % PAVER_SHADES.length],
    );
    const shift = (row % 2) * (w / 2) + ((row * 7) % 5) * w * 0.13;
    const rowData = { y, h, w, joint, pavers, shift };
    y += h;
    return rowData;
  });
})();

// Downtown Portsmouth: brick pavers, a granite curb and a strip of street, seen straight on
export function Sidewalk() {
  const curbTop = 10 + PAVER_AREA;
  return (
    <svg
      aria-hidden
      className="wide-h420:scale-y-50 absolute inset-x-0 bottom-0 w-full origin-bottom"
      style={{ height: SIDEWALK_HEIGHT + 10 }}
    >
      <defs>
        {paverRows.map(({ h, w, joint, pavers, shift }, row) => (
          <pattern
            key={row}
            id={`paver-row-${row}`}
            width={w * pavers.length}
            height={h}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${shift} 0)`}
          >
            <rect width={w * pavers.length} height={h} fill="#b8a58c" />
            {pavers.map((fill, i) => (
              <rect
                key={i}
                x={i * w + joint / 2}
                y={joint / 2}
                width={w - joint}
                height={h - joint}
                fill={fill}
              />
            ))}
          </pattern>
        ))}
        {/* Long-period blotches so the pavers look worn rather than printed */}
        <pattern
          id="paver-wear"
          width="640"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <ellipse cx="90" cy="34" rx="70" ry="10" fill="#000" opacity="0.07" />
          <ellipse cx="330" cy="18" rx="50" ry="6" fill="#fff" opacity="0.05" />
          <ellipse
            cx="470"
            cy="44"
            rx="90"
            ry="12"
            fill="#000"
            opacity="0.06"
          />
          <ellipse cx="600" cy="22" rx="40" ry="7" fill="#000" opacity="0.05" />
        </pattern>
        {/* Granite: pale gray with dark and light flecks */}
        <pattern
          id="granite"
          width="23"
          height="11"
          patternUnits="userSpaceOnUse"
        >
          <rect width="23" height="11" fill="#a8a9a1" />
          <rect x="3" y="2" width="1.2" height="1.2" fill="#6f706a" />
          <rect x="11" y="6" width="1" height="1" fill="#5f605a" />
          <rect x="17" y="3" width="1.4" height="1" fill="#c9cac2" />
          <rect x="7" y="8" width="1" height="1.2" fill="#c4c5bd" />
          <rect x="20" y="8" width="1" height="1" fill="#7a7b74" />
        </pattern>
        <pattern
          id="asphalt"
          width="17"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <rect width="17" height="9" fill="#34362f" />
          <rect x="4" y="2" width="1" height="1" fill="#44463e" />
          <rect x="12" y="6" width="1" height="1" fill="#2a2c26" />
        </pattern>
        <pattern
          id="curb-joints"
          width="150"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <rect x="149" width="1.2" height="14" fill="#7d7e77" />
        </pattern>
      </defs>
      {/* Stone base where the wall meets the sidewalk */}
      <rect y="0" width="100%" height="10" fill="url(#granite)" />
      <rect y="0" width="100%" height="10" fill="#000" opacity="0.25" />
      <rect y="0" width="100%" height="1.5" fill="#9fa098" />
      {/* Pavers, row by row, worn, with the building's shadow along the wall */}
      {paverRows.map(({ y, h }, row) => (
        <rect
          key={row}
          y={y}
          width="100%"
          height={h}
          fill={`url(#paver-row-${row})`}
        />
      ))}
      <rect y="10" width="100%" height={PAVER_AREA} fill="url(#paver-wear)" />
      <rect y="10" width="100%" height="6" fill="#000" opacity="0.22" />
      <rect y="10" width="100%" height="2" fill="#000" opacity="0.2" />
      {/* Granite curb: its top edge, then the face toward the street */}
      <rect y={curbTop} width="100%" height="4" fill="#c3c4bb" />
      <rect y={curbTop + 4} width="100%" height="10" fill="url(#granite)" />
      <rect y={curbTop} width="100%" height="14" fill="url(#curb-joints)" />
      <rect
        y={curbTop + 13}
        width="100%"
        height="1"
        fill="#000"
        opacity="0.3"
      />
      {/* The street, darker in the gutter */}
      <rect y={curbTop + 14} width="100%" height="14" fill="url(#asphalt)" />
      <rect
        y={curbTop + 14}
        width="100%"
        height="3"
        fill="#000"
        opacity="0.25"
      />
      {/* Dims the street a touch at night */}
      <rect
        width="100%"
        height="100%"
        className="fill-black/0 dark:fill-black/25"
      />
    </svg>
  );
}
