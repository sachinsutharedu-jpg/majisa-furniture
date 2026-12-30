# src/app/ — routes

| Path | Purpose |
|---|---|
| `layout.tsx` | **Root layout** (html/body + fonts Inter & Playfair, global metadata). Intentionally bare — shared by site and admin. |
| `globals.css` | Tailwind v4 theme tokens (`@theme`), utilities (`btn*`, `glass`, `wood-walnut`, `container-x`, `field`…), backgrounds (`.site-bg` oak wall, `.panel-walnut` footer slats), keyframes (blob, marquee, shine, word-cycle, fadein). |
| `(site)/` | Public website (route group — no URL segment). Has its own layout with header/footer. |
| `admin/` | Owner admin portal + server actions. |
| `api/` | HTTP endpoints. |
| `not-found.tsx` | 404 page (uses `.site-bg`). |
| `sitemap.ts`, `robots.ts` | SEO; sitemap reads live data; robots disallows `/admin` and `/api`. |
| `favicon.ico` | default icon (replace with brand icon later). |

Why route groups: admin must not show the public header/footer/animations, so the public pages live in
`(site)/` with their own layout while the root layout stays minimal.

Styling rules (owner preferences, see master CLAUDE.md §8): panelling only in footer; avoid large
`backdrop-blur`, `background-attachment: fixed` and SVG-filter backgrounds (performance).
