import Image from "next/image";
import { BookLink } from "@/components/book-link";
import { PhotoSlot } from "@/components/ui/photo-slot";

// A stylist's station: their portrait in one of the salon's round gold mirrors, hung over a
// live-edge shelf, with their black styling chair in front on its mat. The whole station books
// with them; hovering catches the light on the glass and swivels the chair round to you.
// `small` draws it at one fixed, smaller size, for the phone menu.
export function StylistMirror({
  stylist: { name, photo },
  shelf,
  small = false,
}: {
  stylist: { name: string; photo?: string };
  shelf: number;
  small?: boolean;
}) {
  const firstName = name.split(" ")[0];
  const size = small
    ? {
        station: "w-24",
        mirror: "size-20 p-1",
        photo: "80px",
        chair: "-mt-4",
        name: "text-lg",
      }
    : {
        station: "w-32 sm:w-40 narrow-h700:w-24 wide-h460:w-24!",
        mirror:
          "size-32 p-1 sm:size-40 sm:p-1.5 narrow-h700:size-20 wide-h460:size-20! wide-h460:p-1!",
        photo: "(min-width: 640px) 160px, 128px",
        chair: "-mt-5 sm:-mt-7 narrow-h700:-mt-4 wide-h460:-mt-4!",
        name: "text-xl sm:text-2xl narrow-h700:text-lg wide-h460:text-lg!",
      };

  return (
    <BookLink
      className={`group flex flex-col items-center gap-2 outline-none ${size.station}`}
    >
      <span
        aria-hidden
        className={`relative block rounded-full bg-[conic-gradient(from_200deg,#8f6d2a,#f0d78c,#c9a24e,#8f6d2a,#d9b866,#8f6d2a)] p-1 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.5)] transition-shadow duration-300 group-hover:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.5),0_0_26px_4px_rgba(232,197,106,0.45)] group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-current ${size.mirror}`}
      >
        <span className="relative block size-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_30%,#eef0ea,#c4c9c0_70%,#a4aaa1)]">
          {photo ? (
            <Image
              src={photo}
              alt=""
              fill
              sizes={size.photo}
              className="object-cover"
            />
          ) : (
            <PhotoSlot
              label={`Portrait of ${firstName}`}
              className="size-full rounded-full text-[10px] leading-tight sm:text-xs"
            />
          )}
          {/* The glass catching the light */}
          <span className="absolute inset-y-[-20%] left-[-30%] w-[30%] skew-x-[-20deg] bg-white/25 transition-transform duration-700 ease-out group-hover:translate-x-[420%]" />
        </span>
      </span>
      <LiveEdgeShelf shelf={shelf} />
      <StylingChair
        className={`w-[72%] origin-bottom transition-transform duration-500 ease-out motion-safe:group-hover:[transform:perspective(300px)_rotateY(24deg)] ${size.chair}`}
      />
      <span className={`font-editorial leading-tight ${size.name}`}>
        {firstName}
      </span>
      <span className="text-wall-muted text-[10px] font-semibold tracking-[0.24em] uppercase group-hover:underline group-hover:underline-offset-4">
        Book
        <span className="sr-only"> with {name}</span>
      </span>
    </BookLink>
  );
}

// The slab of wood under each mirror: all the same size, flat on top and bottom with the grain
// running along it, and only the live-edge ends left a little different from shelf to shelf.
// Drawn in a 120 by 12 box; each outline runs along the top, down the right end, back along the
// bottom and up the left end.
const SHELVES = [
  {
    outline:
      "M3 2 L116 2 C118.5 3.5 117 6.5 118 10 L2.5 10 C1 7.5 3.8 4.5 3 2 Z",
    grain: [
      "M8 4.4 C30 3.8 52 5 76 4.4 S104 3.9 112 4.6",
      "M10 6.6 C26 7.2 44 6 64 6.8 C72 7.1 78 5.4 84 6 S104 7 110 6.5",
      "M7 8.5 C36 8.1 60 8.9 86 8.3 S106 8.6 113 8.4",
    ],
  },
  {
    outline: "M2 2 L117 2 C117.6 5 119 6 117.5 10 L3.5 10 C2 8 1.2 5 2 2 Z",
    grain: [
      "M7 4.2 C24 4.8 46 3.7 70 4.4 S100 4.9 113 4.2",
      "M9 6.4 C34 6 52 7.2 74 6.5 S98 6 111 6.9",
      "M6 8.6 C20 8.2 32 9 40 8.4 C46 8 52 8.8 62 8.5 S100 8.2 112 8.6",
    ],
  },
  {
    outline:
      "M3.5 2 L116.5 2 C117.8 4 118.6 8 117 10 L2 10 C3.4 7 1.6 5.5 3.5 2 Z",
    grain: [
      "M9 4.6 C28 4 50 4.9 68 4.3 S98 4.5 112 4.1",
      "M8 6.5 C30 7 50 6.2 70 6.9 S96 6.3 112 6.7",
      "M10 8.4 C38 8.8 64 8 90 8.6 S108 8.3 111 8.5",
    ],
  },
];

function LiveEdgeShelf({ shelf }: { shelf: number }) {
  const { outline, grain } = SHELVES[shelf % SHELVES.length];
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 12"
      preserveAspectRatio="none"
      className="text-wood h-3.5 w-[112%] sm:h-5"
    >
      <path d={outline} fill="currentColor" />
      {grain.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="black"
          strokeOpacity="0.22"
          strokeWidth="0.45"
        />
      ))}
      <path
        d={grain[1]}
        transform="translate(0 0.7)"
        fill="none"
        stroke="#d8a978"
        strokeOpacity="0.25"
        strokeWidth="0.4"
      />
      {/* The light catching the flat top edge, and the shadow underneath */}
      <rect x="4" y="2" width="112" height="0.9" fill="#c79a68" opacity="0.6" />
      <rect x="3" y="10" width="114" height="1.6" fill="black" opacity="0.25" />
    </svg>
  );
}

const CHROME = { light: "#e3e6e8", mid: "#b7bbbf", dark: "#7f8488" };

// A black tub styling chair seen from behind, as you'd see it facing the mirror: square headrest
// on a chrome post, rounded bucket back, chrome hydraulic column and round base on a half-moon mat
function StylingChair({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 140" className={className}>
      {/* Mat */}
      <path d="M2 140 A58 16 0 0 1 118 140 Z" fill="#141414" />
      {/* Base and column, with the footrest bar showing to one side */}
      <ellipse cx="60" cy="130" rx="30" ry="6" fill={CHROME.mid} />
      <ellipse cx="60" cy="128.5" rx="27" ry="4.5" fill={CHROME.light} />
      <path
        d="M60 108 L26 112 L20 118"
        stroke={CHROME.mid}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="54" y="96" width="12" height="32" fill={CHROME.mid} />
      <rect x="56" y="96" width="3" height="32" fill={CHROME.light} />
      <rect x="63" y="96" width="2" height="32" fill={CHROME.dark} />
      {/* Headrest on its post */}
      <rect x="57" y="26" width="6" height="18" fill={CHROME.mid} />
      <rect x="42" y="2" width="36" height="28" rx="6" fill="#1b1b1b" />
      <rect x="45" y="5" width="30" height="4" rx="2" fill="#3a3a3a" />
      {/* Bucket back */}
      <path
        d="M8 46 Q8 38 18 38 L102 38 Q112 38 112 46 L106 90 Q103 100 92 100 L28 100 Q17 100 14 90 Z"
        fill="#1d1d1d"
      />
      <path
        d="M14 44 Q16 41 22 41 L98 41 Q104 41 106 44"
        stroke="#4a4a4a"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M30 92 L90 92" stroke="#2c2c2c" strokeWidth="1.5" />
    </svg>
  );
}
