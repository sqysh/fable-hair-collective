"use client";

import { useSyncExternalStore } from "react";
import { PiMoonBold, PiSunBold, PiSunHorizonBold } from "react-icons/pi";
import { THEME_STORAGE_KEY } from "@/lib/daylight-script";

type Choice = "auto" | "light" | "dark";

// What the <head> script decided: the visitor's choice and whether it's night in Portsmouth
function read() {
  const { themeChoice, daylight } = document.documentElement.dataset;
  return `${themeChoice ?? "auto"}:${daylight ?? "day"}`;
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme-choice", "data-daylight"],
  });
  return () => observer.disconnect();
}

// The header's sun/moon switch. Every tap flips what's showing between light and dark. Landing on
// what Portsmouth time would show anyway goes back to following Portsmouth (light by day, dark
// once it's dark there); otherwise the choice is pinned and remembered for the next visit
export function ThemeSwitch({ className = "" }: { className?: string }) {
  const [choice, daylight] = useSyncExternalStore(
    subscribe,
    read,
    () => "auto:day",
  ).split(":") as [Choice, "day" | "night"];

  const label = {
    auto: `Portsmouth time, ${daylight === "night" ? "night" : "day"} now`,
    light: "Always light",
    dark: "Always dark",
  }[choice];

  const portsmouth = daylight === "night" ? "dark" : "light";
  const showing = choice === "auto" ? portsmouth : choice;

  function flip() {
    const wanted = showing === "dark" ? "light" : "dark";
    const next: Choice = wanted === portsmouth ? "auto" : wanted;
    try {
      if (next === "auto") localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the change still holds for this page
    }
    const apply = (window as Window & { fableApplyTheme?: () => void })
      .fableApplyTheme;
    if (apply) apply();
  }

  // The sun or moon for what's showing; the horizon sun while it's following Portsmouth by day
  const Icon =
    showing === "dark"
      ? PiMoonBold
      : choice === "auto"
        ? PiSunHorizonBold
        : PiSunBold;

  return (
    <button
      type="button"
      onClick={flip}
      aria-label={`Colors: ${label}. Change`}
      title={label}
      className={`hover:bg-foreground/5 inline-flex size-11 cursor-pointer items-center justify-center rounded-md ${className}`}
    >
      <Icon aria-hidden className="size-5" />
    </button>
  );
}
