import { useSyncExternalStore } from "react";
import { MOTION_STORAGE_KEY } from "@/lib/motion-script";

// Visitors can pause the site's moving things (the pearl plant, the map, the hanging sign, Sqysh)
// with the switch in the footer, as WCAG asks for anything that moves on its own for more than
// five seconds. Paused works exactly like the device's "reduce motion" setting: the choice is
// remembered, set on <html> as data-motion="paused" before the page paints (lib/motion-script),
// and the Tailwind motion-safe / motion-reduce variants (globals.css) and the scripts below all
// read it.

const REDUCE = "(prefers-reduced-motion: reduce)";

// True when the visitor paused the site or asked their device for less motion
export function lessMotion() {
  return (
    document.documentElement.dataset.motion === "paused" ||
    window.matchMedia(REDUCE).matches
  );
}

export function motionPaused() {
  return document.documentElement.dataset.motion === "paused";
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(REDUCE);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-motion"],
  });
  media.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
  };
}

// Re-renders when either the pause switch or the device setting changes
export function useLessMotion() {
  return useSyncExternalStore(subscribe, lessMotion, () => false);
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribe, motionPaused, () => false);
}

export function setMotionPaused(paused: boolean) {
  if (paused) document.documentElement.dataset.motion = "paused";
  else delete document.documentElement.dataset.motion;
  try {
    if (paused) localStorage.setItem(MOTION_STORAGE_KEY, "paused");
    else localStorage.removeItem(MOTION_STORAGE_KEY);
  } catch {
    // Private browsing can refuse storage; the pause still holds for this visit
  }
}
