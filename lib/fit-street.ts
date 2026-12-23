// Draws the home page storefront as big as the hero allows. It measures the real heading, status
// and border, then picks the largest scale at which Fable's window, door, pillar, sign and
// chalkboard stay under the border and clear of the text, sliding the shop sideways when that buys
// more height, and aims the walk-in at wherever the door ends up. The neighbors and hydrant are
// drawn with the storefront, so they grow with it. The CSS size steps in app/styles/front-door.css are the
// fallback until this runs, and for anyone without JavaScript.
//
// It runs twice: inlined as a script at the end of the hero, so the page is fitted before it first
// paints, and from the hero's effect after client-side navigation. Because the inline copy is this
// function's own source, it must stay self-contained: no imports, nothing from outside its body.
// It also turns the "tap the door" arrow to point at the door. The result goes into a <style> in
// <head>, so React's markup is never touched.
// How this fits with the hero's CSS: docs/home-hero.md
export function fitStreet(hero: HTMLElement): () => void {
  const owner = hero as HTMLElement & { fitStreetDispose?: () => void };
  if (owner.fitStreetDispose) return owner.fitStreetDispose;

  const doc = hero.ownerDocument;
  let sheet = doc.getElementById("street-fit") as HTMLStyleElement | null;
  if (!sheet) {
    sheet = doc.createElement("style");
    sheet.id = "street-fit";
    doc.head.appendChild(sheet);
  }
  const style = sheet;

  const PAD = 12; // clearance around the heading and status text
  const EDGE = 8; // the door and pillar stay this far inside the screen
  const SLIDE = 0.25; // the shop slides at most this share of the screen width off center
  const ROUND = (n: number) => Math.round(n * 100) / 100;

  const fit = () => {
    const toggle = hero.querySelector<HTMLInputElement>(".door-toggle");
    const facade = hero.querySelector<HTMLElement>(".door-facade");
    const scene = hero.querySelector<HTMLElement>(".door-scene");
    const border = hero.querySelector<HTMLElement>("[data-fit-top]");
    const door = hero.querySelector<HTMLElement>(".door-frame");
    // While the door is open the facade is zoomed in, so nothing can be measured
    if (!facade || !scene || !border || !door || toggle?.checked) return;

    // Measure the storefront as the CSS draws it, then undo that scale and shift to get its
    // full-size shape, measured from the middle of the sidewalk edge it stands on
    style.textContent = "";
    const heroBox = hero.getBoundingClientRect();
    const facadeBox = facade.getBoundingClientRect();
    const sceneBox = scene.getBoundingClientRect();
    const originX = facadeBox.left + scene.offsetLeft + scene.offsetWidth / 2;
    const ground = facadeBox.top + scene.offsetTop + scene.offsetHeight;
    const scale = sceneBox.width / scene.offsetWidth || 1;
    const shift = sceneBox.left + sceneBox.width / 2 - originX;
    const shape = (el: Element) => {
      const box = el.getBoundingClientRect();
      return {
        left: (box.left - originX - shift) / scale,
        right: (box.right - originX - shift) / scale,
        top: (box.top - ground) / scale,
        bottom: (box.bottom - ground) / scale,
      };
    };
    const parts = [...scene.querySelectorAll("[data-fit]")]
      .filter((el) => el.getBoundingClientRect().width > 0)
      .map((el) => ({
        ...shape(el),
        keep: el.hasAttribute("data-fit-keep"),
      }));
    const doorShape = shape(door);
    const avoid = [...hero.querySelectorAll("[data-fit-avoid] > *")]
      .map((el) => el.getBoundingClientRect())
      .filter((box) => box.width > 0 && box.height > 0);
    const ceiling = border.getBoundingClientRect().top + 8;

    // From the biggest scale down, find the first one where every part fits under the border,
    // with the door and pillar on screen and nothing over the text, sliding as little as possible
    let best: { k: number; x: number } | null = null;
    for (let k = 1.3; k >= 0.2 && !best; k = ROUND(k - 0.01)) {
      const placed = parts.map((p) => ({
        ...p,
        left: originX + p.left * k,
        right: originX + p.right * k,
        top: ground + p.top * k,
        bottom: ground + p.bottom * k,
      }));
      if (placed.some((p) => p.top < ceiling)) continue;
      let low = -Infinity;
      let high = Infinity;
      for (const p of placed.filter((p) => p.keep)) {
        low = Math.max(low, heroBox.left + EDGE - p.left);
        high = Math.min(high, heroBox.right - EDGE - p.right);
      }
      low = Math.max(low, -SLIDE * heroBox.width);
      high = Math.min(high, SLIDE * heroBox.width);
      if (low > high) continue;
      const banned: [number, number][] = [];
      for (const p of placed) {
        for (const box of avoid) {
          if (p.top < box.bottom + PAD && p.bottom > box.top - PAD) {
            banned.push([box.left - PAD - p.right, box.right + PAD - p.left]);
          }
        }
      }
      const options = [0, low, high, ...banned.flat()]
        .filter((x) => x >= low && x <= high)
        .filter((x) => !banned.some(([a, b]) => x > a + 0.5 && x < b - 0.5))
        .sort((a, b) => Math.abs(a) - Math.abs(b));
      if (options.length) best = { k, x: options[0] };
    }
    if (!best) return;

    // Aim the walk-in at the doorway: zoom until it fills the screen, sliding it to the middle
    const { k, x } = best;
    const doorLeft = originX + x + doorShape.left * k;
    const doorRight = originX + x + doorShape.right * k;
    const doorTop = ground + doorShape.top * k;
    const doorBottom = ground + doorShape.bottom * k;
    const centerX = (doorLeft + doorRight) / 2;
    const centerY = (doorTop + doorBottom) / 2;
    const zoom =
      1.2 *
      Math.max(
        heroBox.width / (doorRight - doorLeft),
        heroBox.height / (doorBottom - doorTop),
      );
    // Turn the "tap the door" arrow to point at the middle of the doorway
    const arrow = hero.querySelector("[data-fit-arrow]");
    const arrowBox = arrow?.getBoundingClientRect();
    const aim =
      arrowBox && arrowBox.width > 0
        ? `.front-door [data-fit-arrow]{rotate:${ROUND(
            (Math.atan2(
              centerY - (arrowBox.top + arrowBox.height / 2),
              centerX - (arrowBox.left + arrowBox.width / 2),
            ) *
              180) /
              Math.PI,
          )}deg!important}`
        : "";
    style.textContent =
      aim +
      `.front-door .door-scene{scale:${k}!important;translate:${ROUND(x)}px 0!important}` +
      `.front-door .door-facade{--door-zoom:${ROUND(zoom)}!important;` +
      `--door-shift:${ROUND(heroBox.left + heroBox.width / 2 - centerX)}px!important;` +
      `transform-origin:${ROUND(centerX - facadeBox.left)}px ${ROUND(centerY - facadeBox.top)}px!important}`;
  };

  // Refit when the hero or the text changes size, once the fonts arrive, and after the door
  // closes again
  const observer = new ResizeObserver(() => fit());
  observer.observe(hero);
  hero
    .querySelectorAll("[data-fit-avoid]")
    .forEach((el) => observer.observe(el));
  let timer: ReturnType<typeof setTimeout> | undefined;
  const onToggle = () => {
    clearTimeout(timer);
    timer = setTimeout(fit, 1200);
  };
  hero.addEventListener("change", onToggle);
  doc.fonts?.ready.then(fit);
  fit();

  const dispose = () => {
    observer.disconnect();
    hero.removeEventListener("change", onToggle);
    clearTimeout(timer);
    style.textContent = "";
    delete owner.fitStreetDispose;
  };
  owner.fitStreetDispose = dispose;
  return dispose;
}
