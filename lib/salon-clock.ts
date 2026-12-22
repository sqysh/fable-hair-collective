"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { openStatus } from "@/lib/hours";

// Whether the salon is open right now, checked in the visitor's browser each minute so a cached
// page never goes stale. Null until the first check, so the server and first render match
export function useSalonStatus() {
  const [status, setStatus] = useState<ReturnType<typeof openStatus>>(null);
  useEffect(() => {
    const update = () => setStatus(openStatus(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  return status;
}

function subscribeDaylight(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-daylight"],
  });
  return () => observer.disconnect();
}

// Whether the sun is down in Portsmouth, as the <head> script (lib/daylight-script) worked out
export function usePortsmouthNight() {
  return useSyncExternalStore(
    subscribeDaylight,
    () => document.documentElement.dataset.daylight === "night",
    () => false,
  );
}

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
  };
}

// Whether the site is showing its dark, after-sunset colors (Portsmouth night, or the visitor
// pinned dark). The illustrated scenes take their night look from this, so they always match
export function useNightLook() {
  return useSyncExternalStore(
    subscribeTheme,
    () => {
      const theme = document.documentElement.dataset.theme;
      return theme
        ? theme === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
    },
    () => false,
  );
}
