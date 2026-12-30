# public/images/

| Path | What |
|---|---|
| `home/hero.jpg`, `about/workshop.jpg` | hero fallback + workshop photo (stock) |
| `categories/*.jpg`, `products/*.jpg`, `projects/*.jpg` | Unsplash stock placeholders used by the starter catalogue. Sources in `CREDITS.md`. **Replace with real Shree Majisa work before launch.** |
| `oak-planks.jpg` | site background texture (pre-rendered from `oak-planks.svg`). |
| `walnut-grain.jpg` | walnut texture for `wood-walnut` + footer panelling (pre-rendered from `wood-grain.svg`). |
| `oak-planks.svg`, `wood-grain.svg` | procedural sources of the textures (feTurbulence). Not used at runtime anymore — SVG filters were too slow to paint. Re-render to JPG if edited. |
| `noise.svg` | film-grain texture (currently unused — removed for performance). |
| `CREDITS.md` | photo sources/licence (Unsplash licence: free commercial use). |

Once the owner uploads real photos via the admin, these stock files can be removed (check nothing references them).
