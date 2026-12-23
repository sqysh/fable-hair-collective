// The building's brick corner right of the door: wall brick, brighter and more orange than the
// pavers, laid in running bond with pale mortar, lit from above and rounded off at the edges
const WALL_BRICKS = [
  ["#a8553c", "#b4643f", "#9b4a33"],
  ["#ad5a43", "#a14e36", "#b86a4a"],
  ["#9f4c35", "#b25e40", "#a95840"],
  ["#b56545", "#a3503a", "#ab5b41"],
];

export function BrickPillar({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden className={`w-18 ${className}`}>
      <defs>
        <pattern
          id="wall-brick"
          width="72"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <rect width="72" height="32" fill="#cfc7b8" />
          {WALL_BRICKS.map((course, row) =>
            [-1, 0, 1, 2].map((col) => {
              const x = col * 24 + (row % 2) * 12 + 0.75;
              const fill = course[(col + 3) % 3];
              return (
                <g key={`${row}-${col}`}>
                  <rect
                    x={x}
                    y={row * 8 + 0.75}
                    width="22.5"
                    height="6.5"
                    fill={fill}
                  />
                  <rect
                    x={x}
                    y={row * 8 + 0.75}
                    width="22.5"
                    height="1"
                    fill="#fff"
                    opacity="0.14"
                  />
                  <rect
                    x={x}
                    y={row * 8 + 6.25}
                    width="22.5"
                    height="1"
                    fill="#000"
                    opacity="0.12"
                  />
                </g>
              );
            }),
          )}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#wall-brick)" />
      {/* Light catches the left edge; the right falls into shadow */}
      <rect width="6" height="100%" fill="#fff" opacity="0.1" />
      <rect x="64" width="8" height="100%" fill="#000" opacity="0.22" />
    </svg>
  );
}
