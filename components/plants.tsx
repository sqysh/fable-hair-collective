// The salon's plants, drawn once and used wherever they turn up: in the shop window, the waiting
// room, the phone menu and the About page's front window.
// Their shapes are worked out once with rounded numbers so the server and the browser draw the
// same thing
const r1 = (n: number) => Math.round(n * 10) / 10;

// A fiddle leaf pointing up from its stem at (0, 0): narrow at the base, broad and rounded at
// the tip, with a midrib and three pairs of side veins
function fiddleLeaf(w: number, l: number) {
  const outline = `M0 0 C${r1(w * 0.4)} ${r1(-l * 0.1)} ${r1(w * 0.6)} ${r1(-l * 0.45)} ${r1(w * 0.45)} ${r1(-l * 0.6)} C${r1(w * 0.75)} ${r1(-l * 0.85)} ${r1(w * 0.3)} ${r1(-l)} 0 ${r1(-l)} C${r1(-w * 0.3)} ${r1(-l)} ${r1(-w * 0.75)} ${r1(-l * 0.85)} ${r1(-w * 0.45)} ${r1(-l * 0.6)} C${r1(-w * 0.6)} ${r1(-l * 0.45)} ${r1(-w * 0.4)} ${r1(-l * 0.1)} 0 0 Z`;
  const veins = [0.35, 0.55, 0.75]
    .map((t) => {
      const y = r1(-l * t);
      const reach = r1(w * 0.42);
      return `M0 ${y} L${reach} ${r1(y - l * 0.1)} M0 ${y} L${-reach} ${r1(y - l * 0.1)}`;
    })
    .join(" ");
  return { outline, veins, midrib: `M0 0 L0 ${r1(-l * 0.95)}` };
}

// Fiddle-leaf fig: [stem x, stem y, angle, width, length, tone]
const FIG_LEAVES = [
  [30, 30, 8, 16, 22, 0],
  [29, 40, -38, 15, 21, 1],
  [31, 42, 40, 15, 21, 0],
  [28, 56, -62, 14, 20, 1],
  [32, 58, 58, 14, 20, 0],
  [30, 50, -12, 13, 18, 2],
  [30, 50, 16, 13, 18, 1],
  [24, 76, -48, 13, 18, 2],
  [36, 80, 44, 13, 18, 1],
  [29, 70, -82, 12, 17, 0],
  [31, 92, 70, 12, 16, 2],
  [30, 24, -20, 13, 17, 2],
].map(([x, y, rot, w, l, tone]) => ({ x, y, rot, tone, ...fiddleLeaf(w, l) }));
const FIG_TONES = ["#3f6b33", "#4f7a34", "#5b8a44"];

// A fiddle-leaf fig: slim trunk with a couple of side branches, broad glossy leaves, dark pot
// New leaves the fig puts out at the top each time it's watered, in the order they appear
const FIG_NEW_LEAVES = [
  [30, 16, -30, 11, 15, 1],
  [30, 13, 26, 11, 15, 2],
  [30, 8, 2, 10, 14, 0],
].map(([x, y, rot, w, l, tone]) => ({ x, y, rot, tone, ...fiddleLeaf(w, l) }));

// `grown` (0 to 3) is how many times it's been watered: each time it stands a little taller out of
// its pot and unfolds a new leaf at the top
export function FigTree({
  className = "",
  grown = 0,
}: {
  className?: string;
  grown?: number;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 60 200"
      preserveAspectRatio="xMidYMax meet"
      overflow="visible"
      className={className}
    >
      <g
        style={{
          scale: `${1 + grown * 0.08}`,
          transformBox: "view-box",
          transformOrigin: "30px 172px",
        }}
        className="transition-[scale] duration-1000 ease-out motion-reduce:transition-none"
      >
        <path
          d="M30 172 C 29 140, 32 110, 30 60 S 31 34, 30 22"
          stroke="#6b5136"
          strokeWidth="2.4"
          fill="none"
        />
        {grown > 0 && (
          <path
            d="M30 23 L30 9"
            stroke="#6b5136"
            strokeWidth="1.6"
            fill="none"
          />
        )}
        <path
          d="M30 96 Q 26 86, 24 76"
          stroke="#6b5136"
          strokeWidth="1.3"
          fill="none"
        />
        <path
          d="M30 104 Q 34 92, 36 80"
          stroke="#6b5136"
          strokeWidth="1.3"
          fill="none"
        />
        {FIG_NEW_LEAVES.map(({ x, y, rot, tone, outline, midrib }, i) => (
          <g key={`new-${i}`} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path
              d={outline}
              fill={FIG_TONES[tone]}
              style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
              className={`transition-[scale] delay-500 duration-700 ease-out motion-reduce:transition-none ${grown > i ? "scale-100" : "scale-0"}`}
            />
            {grown > i && (
              <path
                d={midrib}
                stroke="#86b552"
                strokeWidth="0.6"
                fill="none"
                opacity="0.8"
              />
            )}
          </g>
        ))}
        {FIG_LEAVES.map(({ x, y, rot, tone, outline, veins, midrib }, i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path d={outline} fill={FIG_TONES[tone]} />
            <path
              d={midrib}
              stroke="#86b552"
              strokeWidth="0.6"
              fill="none"
              opacity="0.8"
            />
            <path
              d={veins}
              stroke="#86b552"
              strokeWidth="0.35"
              fill="none"
              opacity="0.6"
            />
            {/* Gloss along one side of the leaf */}
            <path
              d={outline}
              fill="#fff"
              opacity="0.06"
              transform="scale(0.45 0.9) translate(6 0)"
            />
          </g>
        ))}
      </g>
      <path d="M17 172 H43 L40 198 H20 Z" fill="#3a3a36" />
      <rect x="15" y="169" width="30" height="5" rx="1" fill="#4a4a45" />
      <rect x="18" y="169" width="24" height="2" rx="1" fill="#3b2c20" />
    </svg>
  );
}

// A monstera leaf. Its stem joins at (0, 0), in the notch at the base of a broad heart that is
// wider than it is tall, and the leaf points up from there. Wedge-shaped splits, wide at the edge
// and closing to a point near the midrib, break the outline into broad fingers.
function monsteraLeaf(size: number, variant: number) {
  const s = size;
  const outline = `M0 0 C${r1(-s * 0.35)} ${r1(s * 0.22)} ${r1(-s)} ${r1(s * 0.05)} ${r1(-s)} ${r1(-s * 0.55)} C${r1(-s * 0.95)} ${r1(-s * 1.15)} ${r1(-s * 0.4)} ${r1(-s * 1.35)} 0 ${r1(-s * 1.5)} C${r1(s * 0.4)} ${r1(-s * 1.35)} ${r1(s * 0.95)} ${r1(-s * 1.15)} ${r1(s)} ${r1(-s * 0.55)} C${r1(s)} ${r1(s * 0.05)} ${r1(s * 0.35)} ${r1(s * 0.22)} 0 0 Z`;
  // Where each split meets the midrib, from the base up toward the tip
  // Shifted a little per leaf so no two are cut the same
  const shift = ((variant * 7) % 5) * 0.03 - 0.06;
  const roots = [-0.14, -0.44, -0.74, -1.02].map(
    (y, i) => y + (i % 2 ? shift : -shift),
  );
  const splits = roots.flatMap((y) =>
    [-1, 1].map((side) => {
      const yy = y * s;
      return `M${r1(side * s * 0.16)} ${r1(yy)} L${r1(side * s * 1.25)} ${r1(yy - s * 0.56)} L${r1(side * s * 1.25)} ${r1(yy - s * 0.42)} Z`;
    }),
  );
  // Faint side veins running out along the middle of each finger
  const veins = roots
    .map((y) => {
      const yy = y * s - s * 0.16;
      return `M0 ${r1(yy)} L${r1(-s * 0.85)} ${r1(yy - s * 0.42)} M0 ${r1(yy)} L${r1(s * 0.85)} ${r1(yy - s * 0.42)}`;
    })
    .join(" ");
  return { outline, splits, veins, midrib: `M0 0 L0 ${r1(-s * 1.42)}` };
}

// Monstera: [where the stem meets the leaf x, y, tilt, size, how side-on (1 = facing you), tone].
// Seven big leaves: one standing up in the middle, the rest tipping out and down to the sides.
const MONSTERA_LEAVES = [
  [48, 38, 0, 15, 1, 1],
  [31, 46, -48, 14, 0.95, 0],
  [65, 46, 48, 14, 0.95, 0],
  [22, 66, -92, 12, 0.9, 1],
  [74, 66, 92, 12, 0.9, 1],
  [38, 66, -24, 11, 0.85, 2],
  [58, 68, 26, 11, 0.85, 2],
].map(([x, y, rot, size, facing, tone], i) => ({
  x,
  y,
  rot,
  facing,
  tone,
  ...monsteraLeaf(size, i),
}));
const MONSTERA_TONES = ["#2a5225", "#33622d", "#3f7536"];

type MonsteraProps = {
  className?: string;
  // What shows through the leaf splits: the dark window glass, or the wall behind it inside
  behind?: string;
  // Keeps each plant's clip paths separate when there's more than one on the page
  id: string;
  // Position and size when drawn inside another SVG
  x?: number;
  y?: number;
  width?: number;
  height?: number;
};

// A monstera in a white pot
export function Monstera({
  className = "",
  behind = "#26302b",
  id,
  x: atX,
  y: atY,
  width,
  height,
}: MonsteraProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 96 120"
      preserveAspectRatio="xMidYMax meet"
      className={className}
      x={atX}
      y={atY}
      width={width}
      height={height}
    >
      {MONSTERA_LEAVES.map(
        ({ x, y, rot, facing, tone, outline, splits, veins, midrib }, i) => (
          <g key={i}>
            {/* Stem arching up out of the pot to the leaf */}
            <path
              d={`M48 88 Q ${r1(48 + (x - 48) * 0.35)} ${r1(y + (88 - y) * 0.2)} ${x} ${y}`}
              stroke="#4a7334"
              strokeWidth="1.5"
              fill="none"
            />
            <g
              transform={`translate(${x} ${y}) rotate(${rot}) scale(${facing} 1)`}
            >
              <clipPath id={`${id}-leaf-${i}`}>
                <path d={outline} />
              </clipPath>
              <g clipPath={`url(#${id}-leaf-${i})`}>
                <path d={outline} fill={MONSTERA_TONES[tone]} />
                <path
                  d={veins}
                  stroke="#5e9446"
                  strokeWidth="0.5"
                  fill="none"
                />
                {splits.map((d) => (
                  <path key={d} d={d} fill={behind} />
                ))}
              </g>
              <path d={midrib} stroke="#6fa352" strokeWidth="0.8" fill="none" />
            </g>
          </g>
        ),
      )}
      <path d="M31 90 H65 L61 118 H35 Z" fill="#f1eee6" />
      <path d="M33 100 H63" stroke="#e2ddd0" strokeWidth="0.8" />
      <rect x="29" y="87" width="38" height="4.5" rx="1" fill="#e2ddd0" />
      <rect x="32" y="87" width="32" height="2" rx="1" fill="#3b2c20" />
    </svg>
  );
}
