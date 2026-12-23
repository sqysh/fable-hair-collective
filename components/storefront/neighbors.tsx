"use client";

// A glimpse of the buildings either side, in muted earth tones and fading out toward the edges of
// the screen, so Fable's white door is the only one that reads as a door. At every size they
// stand exactly as tall as Fable's brick pillar (BrickPillar in front-door.tsx: h-126 sm:h-155
// md:h-174), so Fable's building and its neighbors share a roofline. No signs: they're the
// neighbors.
// Each fades sideways toward the screen edge and upward, so neither has a hard edge
const FADE_UP = "linear-gradient(to bottom, transparent, black 18%)";
const FADE_LEFT = {
  maskImage: `linear-gradient(to left, black 20%, transparent 85%), ${FADE_UP}`,
  maskComposite: "intersect",
};
const FADE_RIGHT = {
  maskImage: `linear-gradient(to right, black 20%, transparent 85%), ${FADE_UP}`,
  maskComposite: "intersect",
};

// Clapboard siding: horizontal boards with a shadow line under each
function Clapboard({
  id,
  x,
  width,
  fill,
  line,
}: {
  id: string;
  x: number;
  width: number;
  fill: string;
  line: string;
}) {
  return (
    <>
      <defs>
        <pattern id={id} width="10" height="9" patternUnits="userSpaceOnUse">
          <rect width="10" height="9" fill={fill} />
          <rect y="7.8" width="10" height="1.2" fill={line} />
        </pattern>
      </defs>
      <rect x={x} y="0" width={width} height="520" fill={`url(#${id})`} />
    </>
  );
}

// A Greek revival entry seen straight on: flat columns, a pediment, an arched door with a
// fanlight, and granite steps. cx is its center.
function ArchedEntry({
  cx,
  trim,
  door,
  recess,
  stretch = 1,
}: {
  cx: number;
  trim: string;
  door: string;
  recess: string;
  // Widens the whole entry around its center
  stretch?: number;
}) {
  return (
    <g transform={`matrix(${stretch} 0 0 1 ${cx - stretch * cx} 0)`}>
      <polygon points={`${cx - 92},98 ${cx},58 ${cx + 92},98`} fill={trim} />
      <polyline
        points={`${cx - 80},94 ${cx},64 ${cx + 80},94`}
        fill="none"
        stroke="#000"
        strokeOpacity="0.15"
        strokeWidth="1.5"
      />
      <rect x={cx - 92} y="98" width="184" height="16" fill={trim} />
      <rect
        x={cx - 92}
        y="112"
        width="184"
        height="2"
        fill="#000"
        opacity="0.15"
      />
      {[-80, 60].map((dx) => (
        <g key={dx}>
          <rect x={cx + dx - 4} y="114" width="28" height="10" fill={trim} />
          <rect x={cx + dx} y="124" width="20" height="336" fill={trim} />
          <rect
            x={cx + dx + 14}
            y="124"
            width="6"
            height="336"
            fill="#000"
            opacity="0.12"
          />
        </g>
      ))}
      <rect x={cx - 60} y="124" width="120" height="336" fill={recess} />
      <path
        d={`M${cx - 48} 460 V 196 A 48 48 0 0 1 ${cx + 48} 196 V 460 Z`}
        fill={door}
      />
      {/* Fanlight over the doors */}
      <path
        d={`M${cx - 44} 196 A 44 44 0 0 1 ${cx + 44} 196 Z`}
        fill="#9aa3bd"
        opacity="0.45"
      />
      {[-30, -10, 10, 30].map((dx) => (
        <line
          key={dx}
          x1={cx}
          y1="196"
          x2={cx + dx}
          y2={dx === -30 || dx === 30 ? 170 : 156}
          stroke={door}
          strokeWidth="1.5"
        />
      ))}
      {/* A pair of paneled doors */}
      <rect
        x={cx - 1}
        y="200"
        width="2"
        height="260"
        fill="#000"
        opacity="0.3"
      />
      {[-40, 6].map((dx) => (
        <g
          key={dx}
          fill="none"
          stroke="#000"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        >
          <rect x={cx + dx} y="216" width="34" height="96" />
          <rect x={cx + dx} y="330" width="34" height="112" />
        </g>
      ))}
      {/* Granite steps */}
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={cx - 70 - i * 10}
          y={460 + i * 20}
          width={140 + i * 20}
          height="20"
          fill="#b2b3aa"
          stroke="#8f9088"
          strokeWidth="1"
        />
      ))}
    </g>
  );
}

// To the left: the rest of the blue-purple building. Its wide arched entry with lighter trim,
// a tall six-over-six window, a red brick foundation, and the black street lamp out front.
export function NeighborLeft({
  className = "",
  lampOn,
  onLampTap,
}: {
  className?: string;
  // The hero owns the lamp, so its light (drawn outside this faded building) stays in step
  lampOn: boolean;
  onLampTap: () => void;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 -20 560 540"
      className={`h-126 w-130.75 sm:h-155 sm:w-160.75 md:h-174 md:w-180.5 ${className}`}
      style={FADE_LEFT}
    >
      <Clapboard
        id="neighbor-left-siding"
        x={0}
        width={560}
        fill="#6f6a5e"
        line="#625d52"
      />
      {/* Red brick foundation under the siding */}
      <defs>
        <pattern
          id="neighbor-left-brick"
          width="24"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <rect width="24" height="10" fill="#6e4334" />
          <rect x="0.5" y="0.5" width="11" height="4" fill="#8f4f3d" />
          <rect x="12.5" y="0.5" width="11" height="4" fill="#9a5844" />
          <rect x="-5.5" y="5.5" width="11" height="4" fill="#94533f" />
          <rect x="6.5" y="5.5" width="11" height="4" fill="#8a4c3a" />
          <rect x="18.5" y="5.5" width="11" height="4" fill="#94533f" />
        </pattern>
      </defs>
      <rect
        x="0"
        y="476"
        width="560"
        height="44"
        fill="url(#neighbor-left-brick)"
      />
      {/* Tall six-over-six window */}
      <rect x="92" y="150" width="108" height="250" fill="#7d776a" />
      <rect x="102" y="160" width="88" height="230" fill="#3d3a33" />
      {[0, 1].map((half) => (
        <g key={half} stroke="#7d776a" strokeWidth="3">
          <line x1="131" y1={160 + half * 117} x2="131" y2={273 + half * 117} />
          <line x1="161" y1={160 + half * 117} x2="161" y2={273 + half * 117} />
          <line x1="102" y1={216 + half * 117} x2="190" y2={216 + half * 117} />
        </g>
      ))}
      <rect x="102" y="273" width="88" height="5" fill="#7d776a" />
      <rect x="86" y="398" width="120" height="8" fill="#7d776a" />
      <ArchedEntry
        cx={420}
        stretch={1.2}
        trim="#7d776a"
        door="#5f5a4f"
        recess="#4e4a41"
      />
      {/* Black Portsmouth street lamp on the sidewalk; a tap switches it on and off */}
      <g onClick={onLampTap} className="cursor-pointer">
        {lampOn && (
          <ellipse cx="321.5" cy="43" rx="46" ry="46" fill="url(#lamp-glow)" />
        )}
        <g fill="#1a1b18">
          <rect x="318" y="74" width="7" height="446" />
          <rect x="312" y="500" width="19" height="20" />
          <rect x="314" y="70" width="15" height="8" />
          <path d="M306 70 L337 70 L332 16 L311 16 Z" />
          <path d="M303 16 L340 16 L321.5 -4 Z" />
          <rect x="319" y="-14" width="5" height="12" />
        </g>
        <path
          d="M310 66 L333 66 L329 20 L314 20 Z"
          fill={lampOn ? "#ffe3a6" : "#4a4840"}
          opacity="0.85"
          className="transition-[fill] duration-300"
        />
        <line
          x1="321.5"
          y1="20"
          x2="321.5"
          y2="66"
          stroke="#1a1b18"
          strokeWidth="1.5"
        />
      </g>
      <defs>
        <radialGradient id="lamp-glow">
          <stop offset="0" stopColor="#ffe3a6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffe3a6" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

// To the right, starting right at the brick pillar: the navy arched entry next door, then the
// white clapboard building with a dark wood fascia over its storefront window (no lettering)
export function NeighborRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 -20 560 540"
      className={`h-126 w-130.75 sm:h-155 sm:w-160.75 md:h-174 md:w-180.5 ${className}`}
      style={FADE_RIGHT}
    >
      <rect x="0" y="0" width="236" height="520" fill="#5a5748" />
      <ArchedEntry cx={118} trim="#6a6756" door="#57544a" recess="#47453b" />
      <Clapboard
        id="neighbor-right-siding"
        x={236}
        width={324}
        fill="#d6cfbd"
        line="#c2baa6"
      />
      <rect x="250" y="96" width="310" height="62" fill="#2b2622" />
      <rect x="250" y="156" width="310" height="4" fill="#1d1a17" />
      <rect
        x="262"
        y="160"
        width="298"
        height="300"
        fill="#2b2d2a"
        stroke="#1f201e"
        strokeWidth="6"
      />
      {[360, 460].map((x) => (
        <rect key={x} x={x} y="160" width="5" height="300" fill="#1f201e" />
      ))}
      <rect x="262" y="460" width="298" height="60" fill="#4a4b46" />
    </svg>
  );
}
