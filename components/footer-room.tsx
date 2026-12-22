"use client";

import { useState, type CSSProperties } from "react";
import { useBlip } from "@/components/home/storefront";
import { useNightLook } from "@/lib/salon-clock";

// Bubbles that rise out of the basin when the tap runs: sideways drift and a stagger
const BUBBLES = [
  { dx: -14, size: 7, delay: 0 },
  { dx: 6, size: 9, delay: 150 },
  { dx: -4, size: 6, delay: 300 },
  { dx: 16, size: 8, delay: 420 },
  { dx: -18, size: 5, delay: 560 },
  { dx: 2, size: 10, delay: 700 },
  { dx: 12, size: 6, delay: 860 },
];

// Where the three towel baskets hang between the windows, and how the rolled towels pack into
// each one, as offsets from its center
const TOWEL_BASKETS = [393, 434, 475];
const TOWEL_ROLLS = [
  [-5, -8],
  [5, -8],
  [-9, 1],
  [0, 0],
  [9, 1],
  [-4, 8],
  [5, 8],
];

// The scalloped frame of the floor mirror: bumps along every edge, [x, y]
const MIRROR_SCALLOPS = [
  ...Array.from({ length: 8 }, (_, i) => [616 + i * 10, 64]),
  ...Array.from({ length: 8 }, (_, i) => [616 + i * 10, 264]),
  ...Array.from({ length: 20 }, (_, i) => [612, 69 + i * 10]),
  ...Array.from({ length: 20 }, (_, i) => [688, 69 + i * 10]),
];

// The salon's back room, drawn from their own video, along the top of the site footer: the cream
// wall with the black retro fridge, the microwave on its wire rack and the wicker hamper, two
// windows with wooden blinds and the round baskets of rolled towels between them, and the tall
// scalloped floor mirror, with the cane cabinet of product bottles under the baskets; the moss
// wall with the two wash stations, each a black backwash sink and chair with a mustard corduroy
// pouf, and the orange front door at its end; and the dark wood floor that carries on down into the
// footer. The near window, mirror and first wash station sit in the middle so they stay in view
// on narrow screens.
// Tap the sink and the water runs, the pouf and it squishes, the blinds and they roll up or down,
// the mirror and light glints across it, the fridge and it opens, the microwave and it lights up,
// a towel basket and it rocks on its hook, the door and it opens a crack.
export function FooterRoom({ className = "" }: { className?: string }) {
  const [baskets, setBaskets] = useState([0, 0, 0]);
  const glint = useBlip(1200);
  const fridge = useBlip(1800);
  const microwave = useBlip(2200);
  const door = useBlip(1600);
  // After sunset (with the site's dark colors) the room dims and the ceiling lights come on
  const night = useNightLook();

  return (
    <div aria-hidden className={`relative overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1600 300"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id="footer-room-light" cx="0.3" cy="0" r="0.9">
            <stop offset="0" stopColor="#6d7a44" />
            <stop offset="1" stopColor="#4f5a2e" />
          </radialGradient>
          {/* A pool of warm light thrown down the wall by each ceiling light */}
          <radialGradient id="footer-room-pool" cx="0.5" cy="0" r="0.75">
            <stop offset="0" stopColor="#ffe7b0" stopOpacity="0.55" />
            <stop offset="0.55" stopColor="#ffe7b0" stopOpacity="0.14" />
            <stop offset="1" stopColor="#ffe7b0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Walls: cream on the left, moss on the right, and the recessed light */}
        <rect width="700" height="262" fill="#ece4d2" />
        <rect x="700" width="900" height="262" fill="url(#footer-room-light)" />
        <rect x="696" width="6" height="262" fill="#000" opacity="0.12" />
        <ellipse cx="880" cy="6" rx="22" ry="6" fill="#f8f3e6" />
        <ellipse cx="1240" cy="6" rx="22" ry="6" fill="#f8f3e6" />

        {/* The two windows, with the towel baskets on the wall between them */}
        <BlindWindow x={266} />
        <BlindWindow x={500} />
        {TOWEL_BASKETS.map((cx, n) => (
          <g
            key={`basket-${cx}-${baskets[n]}`}
            onClick={() =>
              setBaskets(baskets.map((c, k) => (k === n ? c + 1 : c)))
            }
            style={{ transformBox: "fill-box", transformOrigin: "top" }}
            className={`cursor-pointer ${baskets[n] ? "motion-safe:animate-basket-wiggle" : ""}`}
          >
            <TowelBasket cx={cx} />
          </g>
        ))}

        {/* Light switch */}
        <rect x="1398" y="130" width="16" height="22" rx="2" fill="#e9e4d6" />
        <rect x="1404" y="137" width="4" height="8" rx="1" fill="#c9c3b6" />

        {/* Baseboard and the dark wood floor, boards running across */}
        <rect y="254" width="1600" height="8" fill="#ece8df" />
        <rect y="262" width="1600" height="38" fill="#4a3527" />
        {[279, 297].map((y) => (
          <rect key={y} y={y} width="1600" height="1" fill="#3a291e" />
        ))}

        {/* The kitchenette on the cream wall: the black retro fridge, the microwave on its
            wire rack, and the wicker hamper. Tap the fridge and its door swings open, the
            microwave and it lights up */}
        <g transform="translate(-244 0)">
          <ellipse
            cx="298"
            cy="265"
            rx="54"
            ry="4"
            fill="#000"
            opacity="0.25"
          />
          <ellipse
            cx="420"
            cy="265"
            rx="76"
            ry="3.5"
            fill="#000"
            opacity="0.2"
          />
          <g onClick={fridge.trigger} className="cursor-pointer">
            <path
              d="M250 262 L250 112 Q250 92 270 92 L326 92 Q346 92 346 112 L346 262 Z"
              fill="#121212"
            />
            {/* Inside, seen when the lower door swings open */}
            <rect x="254" y="154" width="88" height="104" fill="#f1eee2" />
            {[186, 220].map((y) => (
              <rect
                key={y}
                x="254"
                y={y}
                width="88"
                height="2"
                fill="#cfcabb"
              />
            ))}
            <rect
              x="262"
              y="166"
              width="10"
              height="20"
              rx="2"
              fill="#9fc3a0"
            />
            <rect
              x="276"
              y="170"
              width="10"
              height="16"
              rx="2"
              fill="#e0b452"
            />
            <rect
              x="262"
              y="202"
              width="22"
              height="18"
              rx="3"
              fill="#d98c6a"
            />
            <g
              style={{
                transform: fridge.on ? "scaleX(0.12)" : "none",
                transformBox: "fill-box",
                transformOrigin: "right",
              }}
              className="transition-transform duration-500 ease-out motion-reduce:transition-none"
            >
              <rect x="250" y="152" width="96" height="110" fill="#161616" />
              <rect
                x="256"
                y="164"
                width="16"
                height="4"
                rx="2"
                fill="#c7cacd"
              />
              <rect
                x="334"
                y="158"
                width="4"
                height="96"
                fill="#fff"
                opacity="0.06"
              />
            </g>
            <rect x="250" y="148" width="96" height="4" fill="#c7cacd" />
            <rect x="256" y="132" width="16" height="4" rx="2" fill="#c7cacd" />
            <rect
              x="334"
              y="100"
              width="4"
              height="44"
              fill="#fff"
              opacity="0.08"
            />
          </g>

          {/* Wire rack: posts, shelves, the red boxes and the green tray on it */}
          <g stroke="#2a2a2a" strokeWidth="3">
            <path d="M356 200 L356 262 M432 200 L432 262" />
            <path d="M354 232 L434 232 M354 258 L434 258" strokeWidth="2.5" />
          </g>
          <rect x="352" y="198" width="84" height="5" rx="1" fill="#3a2a20" />
          <rect x="366" y="212" width="11" height="20" fill="#c8463a" />
          <rect x="379" y="214" width="11" height="18" fill="#d65a4a" />
          <rect x="374" y="244" width="46" height="14" rx="2" fill="#5bb04a" />
          <g onClick={microwave.trigger} className="cursor-pointer">
            <rect
              x="354"
              y="160"
              width="80"
              height="38"
              rx="3"
              fill="#141414"
            />
            <rect
              x="360"
              y="166"
              width="52"
              height="26"
              rx="2"
              fill={microwave.on ? "#e8b85a" : "#2a2a2a"}
              className="transition-colors duration-300 motion-reduce:transition-none"
            />
            <rect
              x="416"
              y="168"
              width="13"
              height="5"
              fill={microwave.on ? "#7fe08a" : "#2f3a30"}
            />
            {[178, 183, 188].map((y) => (
              <rect
                key={y}
                x="417"
                y={y}
                width="11"
                height="2"
                fill="#3a3a3a"
              />
            ))}
          </g>

          {/* Wicker hamper with its lid */}
          <rect x="440" y="200" width="54" height="62" rx="2" fill="#c9a878" />
          {[208, 216, 224, 232, 240, 248, 256].map((y) => (
            <path
              key={y}
              d={`M442 ${y} L492 ${y}`}
              stroke="#a8875a"
              strokeWidth="2"
              strokeDasharray="5 3"
              strokeDashoffset={y % 16 ? 0 : 4}
            />
          ))}
          <rect x="437" y="194" width="60" height="8" rx="2" fill="#bf9d6c" />
          <rect x="460" y="210" width="14" height="4" rx="2" fill="#7a5c3a" />
        </g>

        {/* Tall floor mirror in a scalloped sage frame standing straight against the cream
            wall, with only a shine on the glass; tap it and light glints across */}
        <g onClick={glint.trigger} className="cursor-pointer">
          <rect
            x="618"
            y="70"
            width="76"
            height="192"
            fill="#000"
            opacity="0.07"
          />
          <rect x="612" y="64" width="76" height="200" rx="4" fill="#949f68" />
          {MIRROR_SCALLOPS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#949f68" />
          ))}
          <rect x="620" y="72" width="60" height="184" fill="#dfe6e3" />
          <clipPath id="footer-mirror-glass">
            <rect x="620" y="72" width="60" height="184" />
          </clipPath>
          <g clipPath="url(#footer-mirror-glass)">
            <path
              d="M620 150 L680 90 L680 112 L620 172 Z"
              fill="white"
              opacity="0.5"
            />
            <path
              d="M620 186 L680 126 L680 134 L620 194 Z"
              fill="white"
              opacity="0.4"
            />
            <path
              key={`glint-${glint.count}`}
              d="M600 120 L630 72 L646 72 L616 120 Z"
              fill="white"
              opacity="0.5"
              className={glint.count ? "motion-safe:animate-mirror-glint" : ""}
            />
          </g>
        </g>

        {/* The wood cabinet under the towel baskets: two arched cane doors with brass pulls,
            and the row of white pump bottles on top */}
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
            <rect
              x={x}
              y="176"
              width="10"
              height="20"
              rx="1.5"
              fill="#f6f5f0"
            />
            <rect
              x={x + 2}
              y="183"
              width="6"
              height="7"
              fill="#9ccbd2"
              opacity="0.7"
            />
            <rect x={x + 4} y="170" width="2" height="6" fill="#e6e4dc" />
            <rect
              x={x + 3}
              y="169"
              width="6"
              height="2"
              rx="1"
              fill="#e6e4dc"
            />
          </g>
        ))}

        {/* The orange front door at the end of the moss wall, in its white trim, with the
            brass knob and deadbolt; tap it and it opens a crack onto the daylight */}
        <g onClick={door.trigger} className="cursor-pointer">
          <rect x="1426" y="54" width="92" height="208" fill="#ece8df" />
          <rect x="1432" y="60" width="80" height="202" fill="#f6f1e2" />
          <g
            style={{
              transform: door.on ? "scaleX(0.82)" : "none",
              transformBox: "fill-box",
              transformOrigin: "right",
            }}
            className="transition-transform duration-500 ease-out motion-reduce:transition-none"
          >
            <rect x="1432" y="60" width="80" height="202" fill="#c8613f" />
            <rect
              x="1442"
              y="72"
              width="60"
              height="78"
              rx="1"
              fill="none"
              stroke="#b0532f"
              strokeWidth="2"
            />
            <rect
              x="1442"
              y="164"
              width="60"
              height="86"
              rx="1"
              fill="none"
              stroke="#b0532f"
              strokeWidth="2"
            />
            <circle cx="1440" cy="160" r="3.5" fill="#c9a24e" />
            <rect
              x="1436"
              y="142"
              width="7"
              height="7"
              rx="1.5"
              fill="#c9a24e"
            />
          </g>
        </g>

        {/* The two wash stations along the moss wall */}
        <WashStation x={736} />
        <WashStation x={1096} />

        {/* Night: the room dims, then the two ceiling lights throw warm pools down the moss wall.
            None of it takes taps, so everything underneath still works */}
        <g
          pointerEvents="none"
          opacity={night ? 1 : 0}
          className="transition-opacity duration-1000 motion-reduce:transition-none"
        >
          <rect width="1600" height="262" fill="#0b0f14" opacity="0.42" />
          <rect y="262" width="1600" height="38" fill="#0b0f14" opacity="0.3" />
          {[880, 1240].map((cx) => (
            <g key={cx}>
              <ellipse
                cx={cx}
                cy="0"
                rx="190"
                ry="270"
                fill="url(#footer-room-pool)"
              />
              <ellipse cx={cx} cy="6" rx="22" ry="6" fill="#fff4d6" />
              <ellipse
                cx={cx}
                cy="8"
                rx="40"
                ry="12"
                fill="#ffe7b0"
                opacity="0.5"
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

// A window with wooden blinds on a brass rail; tap to roll them up or down. Drawn at x=500 and
// moved to its place on the wall
function BlindWindow({ x }: { x: number }) {
  const [up, setUp] = useState(false);
  // Evening sky through the glass after sunset
  const night = useNightLook();

  return (
    <g
      onClick={() => setUp(!up)}
      transform={`translate(${x - 500} 0)`}
      className="cursor-pointer"
    >
      <rect x="500" y="46" width="100" height="164" fill="#f6f3ec" />
      <rect
        x="510"
        y="56"
        width="80"
        height="144"
        fill={night ? "#1d2a3a" : "#e3ebe8"}
        className="transition-[fill] duration-1000"
      />
      <rect
        x="510"
        y="150"
        width="80"
        height="50"
        fill={night ? "#16212e" : "#cfdcd6"}
        className="transition-[fill] duration-1000"
      />
      <rect
        x="510"
        y="56"
        width="80"
        height={up ? 22 : 84}
        fill="#c99a6a"
        className="transition-[height] duration-700 ease-in-out motion-reduce:transition-none"
      />
      {Array.from({ length: 14 }, (_, i) => 62 + i * 6).map((y) => (
        <rect
          key={y}
          x="510"
          y={y}
          width="80"
          height="1.2"
          fill="#a87a4c"
          opacity={!up || y < 78 ? 1 : 0}
          className="transition-opacity duration-500 motion-reduce:transition-none"
        />
      ))}
      <rect x="506" y="52" width="88" height="6" rx="1" fill="#c9a24e" />
    </g>
  );
}

// A round wire basket hung sideways on the wall, full of rolled black towels inside its gold rim
function TowelBasket({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 112) scale(1.3)`}>
      <circle cx="2" cy="3" r="15" fill="#000" opacity="0.07" />
      <circle r="15" fill="#e3dccb" />
      {TOWEL_ROLLS.map(([dx, dy]) => (
        <g key={`${dx}-${dy}`}>
          <circle cx={dx} cy={dy} r="6.2" fill="#1c1c1c" />
          <circle
            cx={dx}
            cy={dy}
            r="2.6"
            fill="none"
            stroke="#2e2e2e"
            strokeWidth="0.8"
          />
        </g>
      ))}
      <circle r="15" fill="none" stroke="#c9a24e" strokeWidth="1.4" />
    </g>
  );
}

// One wash station: the backwash sink and chair with the mustard corduroy pouf beside it,
// drawn at x=736 and moved to its place on the wall. Tap the sink and the water runs, the pouf
// and it squishes
function WashStation({ x }: { x: number }) {
  const water = useBlip(2000);
  const squish = useBlip(700);

  return (
    <g transform={`translate(${x - 736} 0)`}>
      {/* Backwash sink and chair; tap to run the water */}
      <g onClick={water.trigger} className="cursor-pointer">
        {/* Soft shadows where the cabinet and chair meet the floor */}
        <ellipse cx="767" cy="264" rx="28" ry="3" fill="#000" opacity="0.3" />
        <ellipse
          cx="858"
          cy="264"
          rx="40"
          ry="3.5"
          fill="#000"
          opacity="0.35"
        />
        {/* The sink in side view: the black cabinet on its kick base, the neck, and the
            glossy bowl tilted toward the chair with the dip where the client's neck rests,
            and the spray tap at the back */}
        <rect x="744" y="170" width="46" height="92" rx="3" fill="#161616" />
        <rect x="744" y="170" width="46" height="3" rx="1.5" fill="#262626" />
        <rect x="748" y="255" width="38" height="7" fill="#0e0e0e" />
        <rect x="762" y="150" width="20" height="22" fill="#141414" />
        <path
          d="M736 116 Q737 113 741 113 L806 120 Q814 130 822 122 L830 121 Q832 121 831 124 Q824 146 796 154 L770 156 Q748 150 738 124 Z"
          fill="#1d1d1d"
        />
        <path
          d="M741 115 L806 121 Q814 131 822 123 L829 122"
          stroke="#4a4a4a"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M748 128 Q760 146 786 150"
          stroke="#3a3a3a"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M752 116 L752 106 Q752 101 758 101 L766 101"
          stroke="#c7cacd"
          strokeWidth="2.5"
          fill="none"
        />
        {/* The chair in side view, facing out of the room: the back cushion reclined so
            the client's head rests in the bowl's dip, the squared arm panel that hides the
            seat, and the angled black foot on a footplate that ties
            it to the sink */}
        <rect x="788" y="258" width="52" height="4" fill="#101010" />
        <g transform="rotate(-21 829 168)">
          <rect x="813" y="128" width="32" height="80" rx="8" fill="#202020" />
          <rect x="840" y="133" width="2" height="70" rx="1" fill="#363636" />
        </g>
        <rect x="808" y="186" width="84" height="54" rx="7" fill="#242424" />
        <rect x="811" y="186" width="78" height="5" rx="2.5" fill="#3a3a3a" />
        <rect x="884" y="191" width="7" height="46" rx="3" fill="#1c1c1c" />
        <path d="M814 234 L882 234" stroke="#1a1a1a" strokeWidth="1.5" />
        <path
          d="M830 240 L872 240 L888 259 Q889 262 885 262 L836 262 Q833 262 833 259 Z"
          fill="#121212"
        />
      </g>
      {water.on && (
        <g key={`water-${water.count}`} className="motion-reduce:hidden">
          <path
            d="M765 103 Q767 110 765 118"
            stroke="#9fd0ea"
            strokeWidth="2.5"
            strokeDasharray="4 3"
            fill="none"
            className="animate-coffee-pour"
          />
          {BUBBLES.map(({ dx, size, delay }) => (
            <circle
              key={dx}
              cx={772}
              cy={124}
              r={size / 2}
              fill="white"
              fillOpacity="0.35"
              stroke="white"
              strokeOpacity="0.8"
              strokeWidth="1"
              style={
                {
                  "--dx": `${dx}px`,
                  animationDelay: `${delay}ms`,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                } as CSSProperties
              }
              className="animate-bubble-rise"
            />
          ))}
        </g>
      )}

      {/* Mustard corduroy pouf; tap to squish it */}
      <ellipse cx="950" cy="267" rx="48" ry="4" fill="#000" opacity="0.3" />
      <g
        key={`pouf-${squish.count}`}
        onClick={squish.trigger}
        style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
        className={`cursor-pointer ${squish.count ? "motion-safe:animate-pouf-squish" : ""}`}
      >
        <rect x="906" y="204" width="88" height="62" rx="18" fill="#d4a52a" />
        {Array.from({ length: 8 }, (_, i) => 916 + i * 9.5).map((x) => (
          <path
            key={x}
            d={`M${x} 208 L${x} 262`}
            stroke="#b98a1c"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
        <ellipse cx="950" cy="208" rx="40" ry="7" fill="#e2b947" />
      </g>
    </g>
  );
}
