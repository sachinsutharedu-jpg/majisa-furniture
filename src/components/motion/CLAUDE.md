# src/components/motion/ — animation helpers (`Motion.tsx`, client)

- `MotionProvider` — Lenis smooth scrolling (skipped for "reduce motion"), `MotionConfig reducedMotion="user"`, and the gold **scroll progress bar** at the top.
- `Reveal` — fade/rise into view once. `onLoad` prop = animate immediately (use for content at the top of a page; `whileInView` can misfire there).
- `Tilt` — 3D tilt following the mouse (mouse only).
- `WordsReveal` — headline words slide up from a mask; `highlight` word gets italic wood colour.
- `EASE` — shared easing curve.

Why: modern feel requested by the owner. Keep animations transform/opacity-based (cheap). Update this file when adding helpers.
