"use client";

import { useState } from "react";
import { hoursSummary } from "@/lib/hours";
import { useSalonStatus } from "@/lib/salon-clock";

// What the chalkboard says, one message per tap
const [openDays, openTimes] = (hoursSummary()[0] ?? "").split(" · ");
const CHALK_MESSAGES = [
  { text: "walk-ins\nwelcome!", heart: true },
  ...(openDays
    ? [{ text: `open ${openDays}\n${openTimes}`, heart: false }]
    : []),
  { text: "come say\nhello!", heart: false },
  { text: "no fuss,\njust hair", heart: true },
];

// The sandwich board out on the sidewalk; a tap rubs out the chalk and writes the next message
export function ChalkSign() {
  const [index, setIndex] = useState(0);
  // While the salon is closed, the board says when they're back, until it's tapped
  const status = useSalonStatus();
  const back =
    status && !status.open && /opens (\w+) at (.+)$/i.exec(status.label);
  const message =
    back && index === 0
      ? {
          text: `back\n${back[1].toLowerCase()}\n${back[2]}`,
          heart: true,
          small: true,
        }
      : CHALK_MESSAGES[index % CHALK_MESSAGES.length];
  return (
    <div aria-hidden className="pointer-events-auto flex flex-col items-center">
      <div
        onClick={() => setIndex((n) => n + 1)}
        className="flex h-37.5 w-30 cursor-pointer items-center justify-center border-[6px] border-[#7a5a3c] bg-[#2b2c26] px-2 text-center shadow-[0_4px_10px_rgba(0,0,0,0.25)]"
      >
        <p
          key={index}
          className={`font-hand leading-[1.05] whitespace-pre-line text-[#f4f3ec] ${"small" in message ? "text-2xl" : "text-3xl"} ${index ? "animate-chalk" : ""}`}
        >
          {message.text}
          {message.heart && (
            <span className="mt-1 block text-lg text-[#e0b452]">♡</span>
          )}
        </p>
      </div>
      <div className="flex w-30 justify-between px-1.5">
        <span className="h-7 w-2 -rotate-6 bg-[#5a4230]" />
        <span className="h-7 w-2 rotate-6 bg-[#5a4230]" />
      </div>
    </div>
  );
}
