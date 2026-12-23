// Three old granite steps up to the door, each a little wider than the one above: lit front
// edges and shaded risers, worn in the middle, a few stains, a hairline crack and a chipped corner
const STEPS = [
  {
    overhang: "-mr-2",
    stains: ["left-[18%] w-6", "right-[24%] w-4"],
  },
  { overhang: "-mr-4", stains: ["left-[62%] w-5"], crack: true },
  {
    overhang: "-mr-6",
    stains: ["left-[30%] w-8", "right-[12%] w-3"],
    chipped: true,
  },
];

export function Steps() {
  return (
    <div aria-hidden className="relative flex flex-col self-stretch">
      {STEPS.map(({ overhang, stains, crack, chipped }, i) => (
        <div
          key={overhang}
          style={
            chipped
              ? { clipPath: "polygon(0 0, 100% 0, 100% 55%, 97% 100%, 0 100%)" }
              : undefined
          }
          className={`${overhang} relative h-4.5 self-stretch overflow-hidden border-b-2 border-[#8f9088] bg-[#b9bab1] bg-[radial-gradient(ellipse_30%_90%_at_50%_40%,rgba(0,0,0,0.08),transparent)] sm:h-7.5`}
        >
          {/* The tread's lit front edge, and the step above's shadow on this one */}
          <span className="absolute inset-x-0 top-0 h-0.75 bg-[#d2d3ca]" />
          {i > 0 && (
            <span className="absolute inset-x-0 top-0.75 h-1.5 bg-linear-to-b from-black/15 to-transparent" />
          )}
          {stains.map((stain) => (
            <span
              key={stain}
              className={`absolute top-[45%] h-1.5 rounded-full bg-[#6f706a]/25 blur-[1px] ${stain}`}
            />
          ))}
          {crack && (
            <svg
              viewBox="0 0 30 14"
              className="absolute top-0.75 left-[28%] h-3.5 w-8"
            >
              <path
                d="M0 2 L7 5 L11 4 L17 9 L22 8 L30 13"
                stroke="#6f706a"
                strokeWidth="0.8"
                fill="none"
              />
            </svg>
          )}
        </div>
      ))}
      {/* Half-round coir doormat on the landing, flat edge to the door */}
      <span className="absolute -top-0.5 left-1/2 h-3 w-[58%] -translate-x-1/2 rounded-b-full border border-t-0 border-[#8a6a3e] bg-[#b8925c] bg-[repeating-conic-gradient(from_90deg_at_50%_0%,rgba(0,0,0,0.12)_0deg_4deg,transparent_4deg_12deg)] shadow-[0_1px_1px_rgba(0,0,0,0.2)]" />
    </div>
  );
}

// The black iron handrail beside the steps, seen straight on: a post and the rail heading to the door
export function Handrail() {
  return (
    <div
      aria-hidden
      className="absolute -right-9 bottom-0 h-24 w-8 rounded-tr-md border-t-[3px] border-r-[3px] border-[#2f312c] sm:h-40"
    >
      <span className="absolute -top-1.25 right-[-5.5px] size-2 rounded-full bg-[#2f312c]" />
      <span className="absolute -right-1.5 bottom-0 h-1 w-2.25 bg-[#2f312c]" />
    </div>
  );
}
