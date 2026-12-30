# src/app/(site)/ — public website pages

`layout.tsx` wraps every public page: `.site-bg` oak background, JSON-LD LocalBusiness, `MotionProvider`
(Lenis smooth scroll + scroll progress bar), `Header`, `Footer`, floating WhatsApp button.
`export const revalidate = 3600` is a safety net; admin saves revalidate instantly.
`template.tsx` = opacity fade between pages (opacity only — a transform would break fixed lightboxes).

| Route folder | Page | Data source |
|---|---|---|
| `page.tsx` | Home: 3D `Hero`, `Marquee`, two service cards, categories, featured products, bento "Why us" (incl. animated "Book a free site visit" tile → `/quote?type=full_home`), featured projects, testimonials (hidden while empty) | `lib/data.ts` |
| `products/page.tsx` | All categories (4 per row) | `getCategories()` |
| `products/[category]/page.tsx` | Products in a category (cards with carousel) | `getCategory`, `productsIn` |
| `products/[category]/[slug]/page.tsx` | Product detail: sticky large `Carousel` + lightbox, category chip, features, specs (materials/sizes, hidden if empty), promises; related products. **No price box** (owner removed it). | `getProduct` |
| `projects/page.tsx`, `projects/[slug]/page.tsx` | Portfolio + project detail with room-by-room equal-size `Gallery` | `getProjects`, `getProject` |
| `home-interiors/` | Contract process (6 steps) + what's included | static |
| `quote/` | `QuoteForm` (single piece / full home) → `/api/enquiry` | static |
| `about/`, `contact/` | Owner story, stats (hidden while "—"), contact details + Google map | `lib/site.ts` |

Dynamic routes export `generateStaticParams = async () => []` → rendered on first visit then cached (ISR).
The old "Get in touch" `CtaBand` was removed from all pages on the owner's request — don't add it back.
Update this file when adding/removing a page or changing a page's data source.
