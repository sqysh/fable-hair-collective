// The site lives on Portsmouth time, following the sun over 92 Pleasant St for every visitor
// wherever they are: light by day, warming and dimming through golden hour and dusk, and dark once
// the sun is 3° below the horizon, when it really gets dark there (4:26 PM at midwinter, 8:41 PM at
// midsummer). A visitor can pin it to light or dark with the header switch
// (components/theme-switch.tsx), remembered in localStorage.
//
// applyPortsmouthTheme runs inline in <head> before the page paints, and the switch calls it too.
// Its source is inlined into the page, so it must stay self-contained: no imports, nothing from
// outside its body. It sets on <html>:
//   data-theme="light" | "dark"   the colors in use (globals.css reads it)
//   data-daylight="day" | "night" whether it's dark in Portsmouth right now
//   --dusk: 0 to 1                 how far into the evening (or before the dawn) it is: 0 with the
//                                  sun 6° up, 1 at 3° below; the hero warms and dims with it
//   data-theme-choice="auto" | "light" | "dark"   what the visitor picked

export const THEME_STORAGE_KEY = "fable-theme";

export function applyPortsmouthTheme(now: number = Date.now()) {
  // The sun's height over Portsmouth, NH right now (the sunrise equation's solar position)
  const lat = 43.0718;
  const lngWest = 70.7626;
  const rad = Math.PI / 180;
  const julian = now / 86400000 + 2440587.5;
  // The Portsmouth day nearest now: its solar noon is the one closest in time
  const n = Math.round(julian - 2451545 - lngWest / 360);
  const meanNoon = n + lngWest / 360; // days since J2000 at Portsmouth's solar noon (west adds)
  const anomaly = (357.5291 + 0.98560028 * meanNoon) % 360;
  const center =
    1.9148 * Math.sin(anomaly * rad) +
    0.02 * Math.sin(2 * anomaly * rad) +
    0.0003 * Math.sin(3 * anomaly * rad);
  const longitude = (anomaly + center + 180 + 102.9372) % 360;
  const transit =
    2451545 +
    meanNoon +
    0.0053 * Math.sin(anomaly * rad) -
    0.0069 * Math.sin(2 * longitude * rad);
  const declination = Math.asin(
    Math.sin(longitude * rad) * Math.sin(23.4397 * rad),
  );
  const hourAngle = (julian - transit) * 360 * rad;
  const altitude =
    Math.asin(
      Math.sin(lat * rad) * Math.sin(declination) +
        Math.cos(lat * rad) * Math.cos(declination) * Math.cos(hourAngle),
    ) / rad;
  // Dark once the sun is 3° below the horizon; the evening builds from 6° above
  const night = altitude < -3;
  const dusk = Math.min(1, Math.max(0, (6 - altitude) / 9));

  let choice = "auto";
  try {
    const saved = localStorage.getItem("fable-theme");
    if (saved === "light" || saved === "dark") choice = saved;
  } catch {
    // Storage can be blocked; follow Portsmouth
  }
  const root = document.documentElement;
  const theme = choice === "auto" ? (night ? "dark" : "light") : choice;
  const apply = () => {
    root.dataset.daylight = night ? "night" : "day";
    // Pinned light or dark shows no evening or all of it
    root.style.setProperty(
      "--dusk",
      (choice === "auto" ? dusk : choice === "dark" ? 1 : 0).toFixed(3),
    );
    root.dataset.themeChoice = choice;
    root.dataset.theme = theme;
  };

  // Once the page is up, day and night cross-fade into each other (globals.css sets how long),
  // unless the visitor paused animations or asked for less motion. The first paint has nothing to
  // fade from
  const fade =
    root.dataset.theme &&
    root.dataset.theme !== theme &&
    root.dataset.motion !== "paused" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    "startViewTransition" in document;
  if (fade) document.startViewTransition(apply);
  else apply();

  // Keep following the sun while the page is open: the evening deepens and the colors flip
  // without a reload
  const w = window as Window & { fableThemeTimer?: number };
  if (!w.fableThemeTimer) {
    w.fableThemeTimer = window.setInterval(() => {
      const apply = (window as Window & { fableApplyTheme?: () => void })
        .fableApplyTheme;
      if (apply) apply();
    }, 60000);
  }
}

// The inline <head> script: applies the theme and leaves the function on window for the timer
export const THEME_INIT_SCRIPT = `window.fableApplyTheme=function(){(${applyPortsmouthTheme.toString()})()};window.fableApplyTheme();`;
