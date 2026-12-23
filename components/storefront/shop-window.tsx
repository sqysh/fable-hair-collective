"use client";

import { Logo } from "@/components/logo";
import { FigTree, Monstera } from "@/components/plants";
import { useSalonStatus } from "@/lib/salon-clock";
import { useBlip } from "@/lib/use-blip";

// The big shop window left of the door, as tall as the entry, with a transom pane across the top,
// on a glass-block base. Glass, sill and base add up to the door plus its steps at each size,
// so the tops line up
export function ShopWindow() {
  // A tap brings the track lights up for a moment and sets the plants rustling. While the salon is
  // closed the lights are off and the shop is dark; a tap still flicks them on for a moment
  const lights = useBlip(1400);
  const status = useSalonStatus();
  const dark = status !== null && !status.open && !lights.on;
  return (
    <div
      aria-hidden
      className="pointer-events-auto flex w-100 shrink-0 flex-col"
    >
      <div className="relative h-98.5 border-10 border-[#d4d5ce] bg-[#26302b] shadow-[inset_0_0_0_2px_#b9bab1] sm:h-120 md:h-139">
        {/* The transom pane across the top, level with the one over the door */}
        <div className="absolute inset-x-0 top-[17%] h-2 bg-[#d4d5ce] shadow-[0_1px_0_#b9bab1]" />
        {/* Track lighting along the ceiling, each spot throwing a soft cone of warm light */}
        <div
          className={`absolute inset-x-[8%] top-[22%] transition-opacity duration-500 ${lights.on ? "opacity-100" : dark ? "opacity-0" : "opacity-70"}`}
        >
          <div className="h-0.75 rounded-full bg-[#d8d4c8]" />
          <div className="flex justify-around">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <span
                  className={`h-2.5 w-3.5 rounded-b-md bg-[#d8d4c8] ${i % 2 ? "rotate-12" : "-rotate-12"}`}
                />
                <span
                  className={`h-16 w-14 bg-[linear-gradient(to_bottom,rgba(255,240,205,0.22),transparent)] transition-[filter] duration-500 [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)] ${lights.on ? "brightness-[2.2]" : ""}`}
                />
              </div>
            ))}
          </div>
        </div>
        {/* Plants just inside the glass: a fiddle-leaf fig on the left, a monstera on the right */}
        <span
          key={`fig-${lights.count}`}
          className={`absolute bottom-0 left-[5%] h-[76%] w-[26%] origin-bottom ${lights.count ? "motion-safe:animate-rustle" : ""}`}
        >
          <FigTree className="h-full w-full opacity-90" />
        </span>
        <span
          key={`monstera-${lights.count}`}
          className={`absolute right-[7%] bottom-0 h-[40%] w-[32%] origin-bottom [animation-delay:120ms] ${lights.count ? "motion-safe:animate-rustle" : ""}`}
        >
          <Monstera id="window-monstera" className="h-full w-full opacity-90" />
        </span>
        {/* The shop after hours: the room goes dark behind the glass */}
        <div
          className={`pointer-events-none absolute inset-0 bg-[#0b0e0c] transition-opacity duration-700 ${dark ? "opacity-55" : "opacity-0"}`}
        />
        {/* The salon's logo, as a white decal on the glass: in front of the plants, and still
            there when the shop is dark */}
        <Logo className="absolute top-[30%] left-1/2 w-[46%] -translate-x-1/2 text-[#f4f3ec]/90" />
        {/* Reflections of the street on the glass */}
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.09)_30%,rgba(255,255,255,0.09)_44%,transparent_44%,transparent_58%,rgba(255,255,255,0.05)_58%,rgba(255,255,255,0.05)_64%,transparent_64%)]" />
        {/* The whole pane takes the tap */}
        <span
          onClick={lights.trigger}
          className="absolute inset-0 cursor-pointer"
        />
      </div>
      {/* Stone sill */}
      <div className="-mx-1.5 h-2.5 bg-[#c3c4bb] shadow-[inset_0_-2px_0_#9fa098]" />
      <svg className="h-25 w-full sm:h-32.5">
        <defs>
          <pattern
            id="glass-block"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <rect width="28" height="28" fill="#9aa5a1" />
            <rect x="1.5" y="1.5" width="25" height="25" fill="#cdd5d2" />
            <rect x="5" y="5" width="18" height="18" fill="#dfe5e2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#glass-block)" />
        <rect width="100%" height="4" fill="#d4d5ce" />
      </svg>
    </div>
  );
}
