import { Monstera } from "@/components/plants";
import { round2 } from "@/lib/round";

// The shop seen through the open door, from their Instagram. The cream wall on the right runs
// flat from the door all the way to the back, with round gold mirrors over live-edge shelves.
// To the left the room opens up: the moss wall faces you across the front room with the product
// shelves, the AC, a small clock and a white console, and a small monstera at the hall's edge.
// Straight ahead the hall runs past mustard poufs and a wood dresser to the orange back door.
// The door swings in on its right hinge and ends up flat against the right wall.

// The moss wall across the front room is drawn as if 84 wide by 166 tall (y 70 to 236), then
// pushed back by scaling toward the vanishing point
const WALL_SCALE = 0.5;
const FRONT_ROOM = {
  right: round2(102 + (58 - 102) * WALL_SCALE),
  top: round2(160 + (70 - 160) * WALL_SCALE),
  bottom: round2(160 + (236 - 160) * WALL_SCALE),
};
// The far end of the hall, where the orange back door is: lines up with the front-room wall's
// ceiling and floor and with the right wall
const HALL_END = { left: 92.3, right: 109.2, top: 140.2, bottom: 176.7 };
const VANISH = { x: 102, y: 160 };
// A point on the right wall: x from 109 (end of the hall) to 160 (at the door), f from ceiling (0) to floor (1)
const onRight = (x: number, f: number) => {
  const d = (160 - x) * (HALL_END.top / (160 - HALL_END.right));
  return round2(d + f * (320 - 2 * d));
};
// How big things on the right wall look at that distance, 1 at the door
const nearness = (x: number) =>
  round2(1 - (160 - x) * (0.75 / (160 - HALL_END.right)));

// The product wall, off-center like the real one: three floating shelves, the middle one shifted
// left of the other two. [shelf top y, left x, width], in the wall's own coordinates
const SHELVES = [
  [112, 24, 54],
  [140, 8, 52],
  [170, 20, 58],
].map(([y, left, width], row) => ({
  y,
  left,
  width,
  // The top shelf keeps its left end for a little plant
  bottles: Array.from(
    { length: Math.floor((width - (row === 0 ? 13 : 6)) / 5.2) },
    (_, i) => {
      const h = 9 + ((i * 5 + row) % 4) * 2;
      return {
        x: left + (row === 0 ? 11 : 4) + i * 5.2,
        y: y - h,
        h,
        fill:
          (i + row * 2) % 7 === 3
            ? "#b5893b"
            : (i + row) % 3
              ? "#f4f3ec"
              : "#e6e2d5",
      };
    },
  ),
}));

// Floor boards running back toward the hall, with staggered end joints
const FLOOR_TONES = ["#3f2d22", "#473327", "#3a291f", "#4b3629", "#432f24"];
const boardEdges = Array.from({ length: 26 }, (_, i) => -380 + i * 26);
const FLOOR_TOP = HALL_END.bottom;
const toFar = (x: number) =>
  round2(
    VANISH.x + (x - VANISH.x) * ((FLOOR_TOP - VANISH.y) / (320 - VANISH.y)),
  );
const FLOOR_BOARDS = boardEdges.slice(0, -1).map((x, i) => {
  const next = boardEdges[i + 1];
  const jointY = 244 + ((i * 29) % 70);
  const t = (jointY - FLOOR_TOP) / (320 - FLOOR_TOP);
  const at = (px: number) => round2(toFar(px) + (px - toFar(px)) * t);
  return {
    points: `${x},320 ${next},320 ${toFar(next)},${FLOOR_TOP} ${toFar(x)},${FLOOR_TOP}`,
    tone: FLOOR_TONES[i % FLOOR_TONES.length],
    joint: { x1: at(x), x2: at(next), y: jointY },
  };
});
const FLOOR_OUTLINE = `0,320 160,320 ${HALL_END.right},${HALL_END.bottom} ${HALL_END.left},${HALL_END.bottom} ${FRONT_ROOM.right},${FRONT_ROOM.bottom} 0,${FRONT_ROOM.bottom}`;

// Round gold mirrors over live-edge shelves along the right wall: x, and size at that distance
const MIRRORS = [146, 124].map((x) => ({ x, s: nearness(x) }));

export function InteriorView({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 160 320"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <radialGradient
          id="interior-glow"
          cx="90"
          cy="30"
          r="190"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff4d6" stopOpacity="0.4" />
          <stop offset="1" stopColor="#fff4d6" stopOpacity="0" />
        </radialGradient>
        <clipPath id="interior-floor">
          <polygon points={FLOOR_OUTLINE} />
        </clipPath>
      </defs>

      {/* White ceiling with a track of spotlights running back */}
      <polygon
        points={`0,0 160,0 ${HALL_END.right},${HALL_END.top} ${HALL_END.left},${HALL_END.top} ${FRONT_ROOM.right},${FRONT_ROOM.top} 0,${FRONT_ROOM.top}`}
        fill="#f1eee6"
      />
      <line
        x1="112"
        y1="0"
        x2={VANISH.x}
        y2={HALL_END.top}
        stroke="#2f312c"
        strokeWidth="0.7"
      />
      {[
        [0.15, 2.6],
        [0.5, 1.7],
        [0.82, 1.1],
      ].map(([t, r]) => (
        <circle
          key={t}
          cx={round2(112 + (VANISH.x - 112) * t)}
          cy={round2(HALL_END.top * t + r)}
          r={r}
          fill="#fff4d6"
          stroke="#2f312c"
          strokeWidth="0.5"
        />
      ))}

      {/* To the left, the front room opens up: the moss wall faces you, well back from the door.
          It's drawn at its own size, then scaled toward the vanishing point by WALL_SCALE */}
      <g
        transform={`matrix(${WALL_SCALE} 0 0 ${WALL_SCALE} ${round2(VANISH.x * (1 - WALL_SCALE))} ${round2(VANISH.y * (1 - WALL_SCALE))})`}
      >
        <rect x="-150" y="70" width="208" height="166" fill="#5f6637" />
        {/* The display sits centered on the part of the wall you can see from the door */}
        <g transform="translate(-65 0)">
          {/* White wall AC up top left, a small round clock up top right */}
          <rect x="4" y="80" width="34" height="12" rx="2" fill="#efe9d6" />
          <rect x="7" y="88" width="28" height="1" fill="#cfc7ad" />
          <circle
            cx="70"
            cy="90"
            r="7"
            fill="#d8bfae"
            stroke="#c4a896"
            strokeWidth="0.8"
          />
          <line
            x1="70"
            y1="90"
            x2="70"
            y2="85.5"
            stroke="#5a4a40"
            strokeWidth="0.7"
          />
          <line
            x1="70"
            y1="90"
            x2="73"
            y2="91.5"
            stroke="#5a4a40"
            strokeWidth="0.7"
          />
          {/* Floating shelves of white bottles on black brackets, with a little plant up top */}
          {SHELVES.map(({ y, left, width, bottles }) => (
            <g key={y}>
              {bottles.map((b) => (
                <rect
                  key={b.x}
                  x={b.x}
                  y={b.y}
                  width="3.6"
                  height={b.h}
                  rx="0.5"
                  fill={b.fill}
                />
              ))}
              <rect x={left} y={y} width={width} height="2.4" fill="#8a6a48" />
              {[left + 6, left + width - 7].map((x) => (
                <rect
                  key={x}
                  x={x}
                  y={y + 2.4}
                  width="1.2"
                  height="4"
                  fill="#1f1f1d"
                />
              ))}
            </g>
          ))}
          <rect x="26" y="106" width="5" height="6" rx="1" fill="#f4f1e8" />
          <ellipse cx="28.5" cy="103" rx="4.5" ry="4" fill="#3f6b33" />
          {/* White console with a grille */}
          <rect x="4" y="196" width="46" height="40" fill="#f4f1e8" />
          <rect x="4" y="194" width="46" height="3" fill="#ffffff" />
          <rect x="10" y="202" width="34" height="28" fill="#4a4c47" />
        </g>
        {/* The one plant inside: a small monstera on the floor under the clock, at the edge of the hall opening */}
        <Monstera
          id="hall-monstera"
          behind="#5f6637"
          x={34}
          y={194}
          width={26}
          height={42}
        />
      </g>

      {/* The hall: its left wall in cream, the floor running back to the orange door at the end */}
      <polygon
        points={`${FRONT_ROOM.right},${FRONT_ROOM.top} ${HALL_END.left},${HALL_END.top} ${HALL_END.left},${HALL_END.bottom} ${FRONT_ROOM.right},${FRONT_ROOM.bottom}`}
        fill="#e3dbca"
      />
      <rect
        x={HALL_END.left}
        y={HALL_END.top}
        width={HALL_END.right - HALL_END.left}
        height={HALL_END.bottom - HALL_END.top}
        fill="#ebe3d1"
      />
      <rect
        x="98.5"
        y="157"
        width="6.5"
        height={HALL_END.bottom - 157}
        fill="#b4583f"
      />
      <rect
        x="99.4"
        y="159"
        width="4.7"
        height="5"
        fill="none"
        stroke="#9a4733"
        strokeWidth="0.3"
      />
      <rect
        x="99.4"
        y="166"
        width="4.7"
        height="7"
        fill="none"
        stroke="#9a4733"
        strokeWidth="0.3"
      />
      <circle cx="99.6" cy="168" r="0.45" fill="#e0b452" />

      {/* Right wall: light cream, flat from the door all the way back */}
      <polygon
        points={`160,0 ${HALL_END.right},${HALL_END.top} ${HALL_END.right},${HALL_END.bottom} 160,320`}
        fill="#ece5d5"
      />
      {/* Wainscoting: the chair rail a third of the way up, running back */}
      <polygon
        points={`${HALL_END.right},${onRight(HALL_END.right, 0.66)} 160,${onRight(160, 0.66)} 160,${round2(onRight(160, 0.66) + 2.6)} ${HALL_END.right},${round2(onRight(HALL_END.right, 0.66) + 0.7)}`}
        fill="#f6f3ea"
      />
      {MIRRORS.map(({ x, s }) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy={onRight(x, 0.36)}
            rx={round2(5 * s)}
            ry={round2(19 * s)}
            fill="#d9ddd3"
            stroke="#c9a24e"
            strokeWidth={round2(1.6 * s)}
          />
          <polygon
            points={`${x - 7 * s},${onRight(x - 7 * s, 0.56)} ${x + 7 * s},${onRight(x + 7 * s, 0.56)} ${x + 7 * s},${round2(onRight(x + 7 * s, 0.56) + 3 * s)} ${x - 7 * s},${round2(onRight(x - 7 * s, 0.56) + 3 * s)}`}
            fill="#8a5a35"
          />
        </g>
      ))}
      <polygon points="114,166 117,164 117,190 114,191" fill="#4a3324" />

      {/* Wood floor running back toward the hall */}
      <g clipPath="url(#interior-floor)">
        <rect width="160" height="320" fill={FLOOR_TONES[0]} />
        {FLOOR_BOARDS.map(({ points, tone, joint }) => (
          <g key={points}>
            <polygon points={points} fill={tone} />
            <line
              x1={joint.x1}
              y1={joint.y}
              x2={joint.x2}
              y2={joint.y}
              stroke="#2a1d15"
              strokeWidth="0.5"
            />
          </g>
        ))}
        {boardEdges.map((x) => (
          <line
            key={x}
            x1={x}
            y1="320"
            x2={toFar(x)}
            y2={FLOOR_TOP}
            stroke="#2a1d15"
            strokeWidth="0.6"
          />
        ))}
      </g>
      {/* Mustard poufs down the hall */}
      <ellipse cx="88" cy="189" rx="2.6" ry="1.8" fill="#c9952e" />
      <ellipse cx="91" cy="191.5" rx="2.4" ry="1.7" fill="#b8862a" />

      <rect width="160" height="320" fill="url(#interior-glow)" />
    </svg>
  );
}
