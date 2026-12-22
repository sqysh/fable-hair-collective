// A top-down pixel-art Fable salon, drawn on a 320×180 grid of plain rectangles

type Pixel = { x: number; y: number; w: number; h: number; c: string };

const wall = "#565d33";
const trim = "#f4f3ec";
const wood = "#8a6a48";
const plank = "#7a5a3c";
const dark = "#5a4230";

function buildScene() {
  const room: Pixel[] = [];
  // People are split in two groups that bob out of step
  const groupA: Pixel[] = [];
  const groupB: Pixel[] = [];
  const px = (
    list: Pixel[],
    x: number,
    y: number,
    w: number,
    h: number,
    c: string,
  ) => list.push({ x, y, w, h, c });

  // Wood floor with staggered plank joints
  px(room, 0, 0, 320, 180, wood);
  for (let y = 44, row = 0; y < 172; y += 8, row++) {
    px(room, 0, y, 320, 1, plank);
    for (let x = (row % 2) * 24 + 10; x < 320; x += 48)
      px(room, x, y, 1, 8, plank);
  }

  // Moss walls, white trim, wood baseboard, and the front door with its mat
  px(room, 0, 0, 320, 40, wall);
  px(room, 0, 40, 320, 2, trim);
  px(room, 0, 42, 320, 2, dark);
  px(room, 0, 0, 6, 180, wall);
  px(room, 314, 0, 6, 180, wall);
  px(room, 0, 172, 146, 8, wall);
  px(room, 174, 172, 146, 8, wall);
  px(room, 144, 170, 4, 10, trim);
  px(room, 172, 170, 4, 10, trim);
  px(room, 148, 164, 24, 8, "#b5893b");

  // Shampoo bowl
  px(room, 12, 46, 22, 12, trim);
  px(room, 15, 48, 16, 7, "#bfcab4");

  // Three stations: an arched mirror over a chair
  for (const x of [52, 112, 172]) {
    px(room, x, 8, 26, 28, trim);
    px(room, x, 8, 4, 2, wall);
    px(room, x, 10, 2, 2, wall);
    px(room, x + 22, 8, 4, 2, wall);
    px(room, x + 24, 10, 2, 2, wall);
    px(room, x + 2, 12, 22, 22, "#bfcab4");
    px(room, x + 5, 14, 3, 12, "#e3e9dc");
    px(room, x + 9, 14, 2, 5, "#e3e9dc");
    px(room, x + 6, 50, 14, 12, "#1b1c16");
    px(room, x + 4, 52, 2, 8, "#2b2c26");
    px(room, x + 20, 52, 2, 8, "#2b2c26");
    px(room, x + 9, 62, 8, 3, "#3a3a34");
  }

  // Product shelf
  px(room, 248, 6, 56, 32, plank);
  px(room, 250, 15, 52, 2, dark);
  px(room, 250, 26, 52, 2, dark);
  ["#b5893b", "#9d5b3d", trim, "#adb47e", "#a3a78a", "#b5893b", trim].forEach(
    (c, i) => {
      px(room, 252 + i * 7, 9, 4, 6, c);
      px(room, 253 + i * 7, 20, 4, 6, ["#9d5b3d", trim, "#b5893b"][i % 3]);
    },
  );

  // Front desk with a register
  px(room, 20, 120, 58, 14, "#a07a52");
  px(room, 20, 134, 58, 6, plank);
  px(room, 30, 122, 10, 6, "#1b1c16");
  px(room, 60, 122, 8, 6, "#bfcab4");

  // Waiting chairs
  for (const x of [228, 254]) {
    px(room, x, 130, 20, 4, "#7d4630");
    px(room, x, 134, 20, 14, "#9d5b3d");
    px(room, x - 2, 134, 2, 12, "#7d4630");
    px(room, x + 20, 134, 2, 12, "#7d4630");
  }

  // Potted plants
  for (const [x, y] of [
    [294, 148],
    [112, 154],
    [40, 150],
  ]) {
    px(room, x, y + 10, 10, 9, "#9d5b3d");
    px(room, x - 4, y, 18, 11, "#4f7a34");
    px(room, x, y - 4, 10, 6, "#6a9a40");
    px(room, x + 2, y + 2, 3, 3, "#86b552");
  }

  // A person seen from above: hair, then shoulders
  const person = (
    list: Pixel[],
    x: number,
    y: number,
    hair: string,
    shirt: string,
  ) => {
    px(list, x, y + 5, 10, 5, shirt);
    px(list, x + 2, y, 6, 6, hair);
  };
  person(groupA, 60, 51, "#3b2a20", "#e8ecd6");
  person(groupB, 120, 51, "#c48a3c", "#e8ecd6");
  person(groupB, 82, 56, "#1b1c16", "#adb47e");
  person(groupA, 142, 56, "#9d5b3d", trim);
  person(groupA, 44, 108, "#e0b452", wall);
  person(groupB, 233, 134, "#2b2c26", "#b5893b");

  return { room, groupA, groupB };
}

const scene = buildScene();

function Pixels({ pixels }: { pixels: Pixel[] }) {
  return pixels.map(({ x, y, w, h, c }, i) => (
    <rect key={i} x={x} y={y} width={w} height={h} fill={c} />
  ));
}

export function SalonScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      aria-hidden
      className={className}
    >
      <Pixels pixels={scene.room} />
      <g className="motion-safe:animate-pixel-bob">
        <Pixels pixels={scene.groupA} />
      </g>
      <g className="motion-safe:animate-pixel-bob [animation-delay:-0.6s]">
        <Pixels pixels={scene.groupB} />
      </g>
    </svg>
  );
}
