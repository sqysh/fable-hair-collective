# How the home page hero fits every screen

The hero is the storefront on Pleasant Street with "Come in." beside it. It has to look right on
everything from a 320px phone to a 1920px monitor, including the iPhone Duo's odd screens (folded,
unfolded, upright and sideways) and Safari's address bar sliding in and out.

Three layers share the work. Each does one job, and they stack rather than overlap.

| Layer                    | Where                                                                   | Its job                                                                                 | Runs                                         |
| ------------------------ | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------- |
| 1. Screen-shape variants | `app/globals.css` (defined), `components/home/front-door.tsx` (used)    | **Layout**: where the heading goes, what hides on short screens, how big the text is    | Always (it's CSS)                            |
| 2. Size steps            | `app/styles/front-door.css`, and the `scale-*` classes on `.door-scene` | **A first guess at the storefront's size** for each screen shape                        | Always, but layer 3 overrides it             |
| 3. The fitting script    | `lib/fit-street.ts`                                                     | **The exact size**: measures the real page and draws the storefront as big as it can go | When JavaScript runs, before the first paint |

## 1. Screen-shape variants: the layout

Tailwind's own breakpoints (`sm:`, `md:`, `lg:`) only look at width. The hero also needs to know
how tall the screen is, so `app/globals.css` adds five variants. Each name says its condition:
**wide** is 640px or wider, **narrow** is under 640px, and **h700** means at most 700px tall.

| Variant        | Screens                                           | What changes                                    |
| -------------- | ------------------------------------------------- | ----------------------------------------------- |
| `wide-h700:`   | Landscape phones, the Duo's inner screen sideways | Heading moves to the left, storefront beside it |
| `wide-h460:`   | Very short landscape                              | Everything smaller; the tagline hides           |
| `wide-h420:`   | The Duo's outer screen sideways                   | The sidewalk is squashed to half height         |
| `hero-h820:`   | Laptops where the hero is under 820px tall        | The welcome room inside the door tightens up    |
| `narrow-h700:` | iPhones with Safari's bars showing                | Tighter spacing; the tagline hides              |

So `wide-h460:text-5xl!` reads as "on a wide screen no taller than 460px, the text is 5xl". The
`!` makes it win over a less specific variant on the same element (`wide-h700:text-6xl!`), since a
460px-tall screen is also a 700px-tall one.

`hero-h820:` is the odd one out. It measures the hero, not the screen. The hero's height is set in
`svh` (the screen's height with the browser bars showing), so it holds still while Safari's address
bar slides, and anything keyed off the hero holds still too.

## 2. Size steps: the first guess

Before anything is measured, CSS picks a size for the storefront from the screen shape:

- On laptops and desktops, container queries in `app/styles/front-door.css` step `--scene-k` down
  (0.88, 0.77…) as the hero gets shorter.
- On short screens, classes like `wide-h700:scale-55` and `wide-h460:scale-30!` on `.door-scene`
  in `front-door.tsx` do the same.

These are only a fallback. Layer 3 replaces them before the page is first shown, so they're what
you see only with JavaScript off. If you change the storefront's size, change it in layer 3; these
just need to stay roughly right.

## 3. The fitting script: the exact size

`lib/fit-street.ts` measures the real page and works out the largest scale at which the storefront
fits under the trim line without covering the heading or the status. It slides the shop sideways
if that buys more room. It also aims the "tap the door" arrow at the door and sets where the
walk-in zoom lands.

It finds what to measure through `data-fit` attributes in `front-door.tsx`:

| Attribute                                                      | Means                                                                               |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `data-fit="window"`, `"door"`, `"pillar"`, `"sign"`, `"chalk"` | A part of the storefront that has to fit                                            |
| `data-fit-keep`                                                | This part must stay on screen (the door and pillar), so the shop can't slide it off |
| `data-fit-avoid`                                               | Text the storefront mustn't cover (the heading block and the status)                |
| `data-fit-top`                                                 | The trim line the storefront has to stay under                                      |
| `data-fit-arrow`                                               | The hand-drawn arrow to aim at the door                                             |

It writes its answer into a `<style id="street-fit">` in `<head>` with `!important`, which is how it
overrides layer 2 without touching React's markup.

It runs twice: once inline at the end of the hero's HTML (so the page is fitted before it first
appears), and again from the hero's effect after client-side navigation. Because the inline copy
is the function's own source code turned into text, **`fitStreet` must stay self-contained**: no
imports and nothing from outside its body. If you import something into it, it breaks silently on
first load.

## Changing things

- **Text moves or wraps badly on some screen**: that's layer 1. Find the element in
  `front-door.tsx` and adjust its `wide-h700:`, `narrow-h700:` (etc.) classes.
- **The storefront is too big or too small**: that's layer 3. The constants at the top of
  `fitStreet()` (`PAD`, `EDGE`, `SLIDE`) and the scale range (1.3 down to 0.2) control it.
- **A new part of the storefront**: give it a `data-fit` name so the script measures it.
- **Checking**: try the sizes the hero was tuned on: 320×568, 390×844, 466×600 (Duo outer, upright),
  678×372 (Duo outer, sideways), 951×527 (Duo inner, sideways), 1114×720, 1280×720, 1440×900 and
  1920×1080.
