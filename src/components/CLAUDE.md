# src/components/ — UI building blocks

| File | Type | What / why |
|---|---|---|
| `Header.tsx` | client | Sticky header with `Logo`, nav underline animation, hides on scroll-down; mobile menu. No backdrop blur (perf). |
| `Footer.tsx` | server (async) | Walnut slat panelling (`panel-walnut`) + warm tint for readability; logo, links, live categories, contact. **No giant wordmark** (owner removed it). |
| `Logo.tsx` | client | `LogoMark` (SM monogram SVG, gradient ids via `useId` so multiple copies render) + `Logo` (mark + "Shree Majisa" + "FURNITURE"). |
| `Hero.tsx` | client | Home hero: brand pill, word-reveal headline, CTAs, spotlight, lazy-loaded 3D `three/HeroScene`. |
| `Marquee.tsx` | server (async) | Scrolling strip: brand name (gold) + live category names. |
| `Cards.tsx` | server | `CategoryCard` (4:3, hover lift), `ProductCard` (glass card with `Carousel`; text links to detail), `ProjectCard`. Wrapped in `Reveal` + `Tilt`. |
| `Carousel.tsx` | client | Swipeable photo carousel (arrows, dots, keyboard, swipe). Click anywhere on the photo → `Lightbox`. The click area is a fixed frame; the sliding strip is `pointer-events-none` (fixes off-screen click target). |
| `Lightbox.tsx` | client | Full-screen viewer in a portal: prev/next, Esc, swipe, caption + counter. |
| `Gallery.tsx` | client | Equal-size photo grid (project rooms); hover pop + zoom; click → `Lightbox`. |
| `SmartImage.tsx` | client | `next/image` wrapper: full URLs and `/…` paths (incl. `/api/images/…`) directly; Cloudinary public IDs via loader; placeholder tile if neither. |
| `CtaBand.tsx` | server | Now only exports `PageHeader` (inner-page title banner). The CTA band itself was deleted on request. |
| `QuoteForm.tsx` | client | Quote form with mode switch, client-side image compression, file list, field errors. |
| `WhatsAppButton.tsx` | server | `WhatsAppLink` + floating button (`wa.me` with prefilled text). |

Subfolders: `admin/` (portal forms), `motion/` (animation helpers), `three/` (3D hero) — each has its own CLAUDE.md.
Update this file when adding/removing a component or changing its behaviour.
