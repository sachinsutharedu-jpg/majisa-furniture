# src/content/ — types + starter catalogue

- `types.ts` — `Img`; admin record types `CategoryRec`, `ProductRec` (uses `categoryId`), `ProjectRec`; public shapes `Category`, `Product` (uses category **slug**), `Project`, `Testimonial`.
- `categories.ts`, `products.ts`, `projects.ts` — **starter data only**. Imported once by `ensureSeeded()` (`lib/data.ts`) into the store on first run. Editing these later does **not** change the live site — use the admin portal.
- `projects.ts` also exports `testimonials` (still code-managed; section hidden while empty — add only real reviews).

Images in the starter data are Unsplash stock placeholders under `/images/...` (see `public/images/CREDITS.md`).
Update this file if record shapes change (and migrate stored data accordingly).
