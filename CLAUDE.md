# Shree Majisa Furniture — Master project guide (read this first)

> **Rule for every AI / developer working here:** when you change code in a folder, update that
> folder's `CLAUDE.md` *and* the "Change log" + any affected section of this file in the same change.
> Folder docs live next to the code (`src/lib/CLAUDE.md`, `src/components/CLAUDE.md`, …).
> Owner-facing instructions are in `GUIDE.md`; setup/deploy/maintenance steps in `SETUP.md`.

## 1. The business
- **Shree Majisa Furniture**, Gota, Ahmedabad, Gujarat. Owner/proprietor: **Dilip V. Suthar**.
- Makes custom & modular furniture (beds, wardrobes, modular kitchens, sofas, chairs, dining, TV units,
  study, dressing tables, pooja mandir, shoe racks) and does **full flat/home interior contracts**.
- Contact: phone/WhatsApp **+91 95717 80378**, email **dv.suthar@gmail.com**, hours **Open 24×7**
  (all in `src/lib/site.ts`).
- Website goal: **showcase work + collect enquiries** (no online payment / no cart).

## 2. What the site is
| Part | URL | Notes |
|---|---|---|
| Public website | `/`, `/products`, `/products/[category]`, `/products/[category]/[slug]`, `/projects`, `/projects/[slug]`, `/home-interiors`, `/quote`, `/about`, `/contact` | Wooden theme, 3D hero, animations |
| Admin portal | `/admin` (login at `/admin/login`) | Owner-only. Manages categories, products, projects + photos |
| APIs | `/api/enquiry`, `/api/images/[id]`, `/api/admin/upload`, `/api/admin/google/*` | See `src/app/api/CLAUDE.md` |

## 3. Tech stack (and why)
- **Next.js 15 App Router + React 19 + TypeScript** — SEO-friendly pages, API routes + server actions in one app. (`next-cloudinary` was skipped because it needs Next 16.)
- **Tailwind CSS v4** — tokens in `src/app/globals.css` (`@theme`). Custom utilities use `@utility` (v4 requires it for classes that `@apply` each other).
- **motion (Framer Motion v12)** — reveal/tilt/word animations; **lenis** — smooth scroll.
- **three + @react-three/fiber + drei** — procedural 3D sideboard in the hero (no model files).
- **MongoDB Atlas** (driver `mongodb` v6) — production database: collections `content`, `settings`, `enquiries` (`src/lib/mongo.ts`). Chosen by the owner (replaced Supabase). **Local JSON file** (`.data/store.json`) is used automatically when `MONGODB_URI` is missing (dev only). Backups via `npm run backup` / `npm run restore` (free Atlas tier has no automatic backups).
- **Google Drive (owner's personal Gmail, OAuth, scope `drive.file`)** — admin photo storage; served to visitors through `/api/images/[id]` with 1-year immutable caching. Chosen by the owner.
- **Resend** — enquiry email notifications. **zod** — validation. **jose** — admin session JWT.
- Hosting target: **Vercel** (free) + custom domain.

## 4. Architecture in one picture
```
Admin (browser) ──server actions──► src/app/admin/actions.ts ──► src/lib/store.ts ──► MongoDB `content`/`settings`
      │                                     │                                   (or .data/store.json locally)
      └─ photo upload ─► /api/admin/upload ─► src/lib/drive.ts ─► Google Drive folder "Shree Majisa Website"
Visitors ─► (site) pages ─► src/lib/data.ts (visible items only, cached) ─► store
        ─► <img src="/api/images/<driveId>"> ─► /api/images/[id] ─► Drive (cached forever)
Quote form ─► /api/enquiry ─► MongoDB `enquiries` + attachments to Google Drive + Resend email (Drive links)
```
- On first run the store is **auto-seeded** from the starter catalogue in `src/content/*.ts` (`ensureSeeded()` in `src/lib/data.ts`), so the site is never empty.
- Every admin save calls `revalidatePath("/", "layout")` → public pages update instantly (ISR; 1h safety revalidate).
- Removing a photo/item in admin **moves the Drive file to Trash** (owner can restore for 30 days).

## 5. Folder map (each has its own CLAUDE.md)
- `src/app/` — routes. `(site)/` public pages with header/footer; `admin/` portal; `api/` endpoints.
- `src/components/` — UI (cards, carousel, lightbox, header/footer, logo); `admin/` forms; `motion/` animation helpers; `three/` 3D hero.
- `src/lib/` — server logic: store, data, auth, drive, email, schemas, site details.
- `src/content/` — types + starter catalogue (seed only; live data is in the store).
- `public/images/` — stock placeholder photos + wood textures.
- `scripts/` — `backup.mjs` / `restore.mjs` (MongoDB ⇄ `backups/*.json`, git-ignored).
- `.data/` — **local dev only** (gitignored): `store.json` + `uploads/`. Delete it to reset local content.

## 6. Environment variables (`.env.local`, Vercel → Settings → Env Vars)
| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | canonical URL (sitemap/SEO) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` | owner login (single admin) |
| `MONGODB_URI`, `MONGODB_DB` (default `shree_majisa`) | MongoDB Atlas connection (secret!) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google Drive OAuth |
| `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL` | enquiry emails |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | optional, legacy image IDs |
A local `.env.local` exists with a generated admin password (not committed).

## 7. Commands
`npm run dev` (http://localhost:3000) · `npm run build` · `npm run lint` · `npm run typecheck` · `npm run backup` · `npm run restore -- <file> --yes`.
After moving route files, delete `.next/` if `tsc` reports stale `.next/types` errors.

## 8. Design decisions & owner preferences (do not undo without asking)
- **Look:** light-oak plank wall background (`.site-bg`, pre-rendered `public/images/oak-planks.jpg`), frosted "glass" cards, dark walnut accents (`wood-walnut`), footer = realistic walnut **slat panelling** (`panel-walnut`). Owner rejected panelling anywhere except the footer.
- **Brand must be prominent:** `Logo` (SM monogram) in header/footer, brand pill in hero, brand first in the marquee. Owner asked to **remove the giant brand wordmark from the footer** — don't re-add.
- **Removed on request:** the "Get in touch / Have a design in mind?" CTA band on every page (`CtaBand` deleted), the "Free of cost" label, the product-page "Price — Made to order" box, the word "Sample" anywhere visible.
- **Photos:** product cards and product page use a **carousel** (`Carousel.tsx`), click → full-screen `Lightbox`. Project rooms use an equal-size grid (`Gallery.tsx`). Owner wants all photos of one product the same size (no big+thumbnail layout).
- **Performance (owner complained about lag):** no `background-attachment: fixed`, no film-grain overlay, no live `backdrop-blur` on large areas, wood textures are JPGs not SVG filters, 3D canvas pauses off-screen. Keep it that way.
- Name is "Shree Majisa Furniture" (user once typed "Furtinure" — typo).

## 9. Known gaps / TODO
- Product & project photos are **Unsplash stock placeholders** (`public/images/CREDITS.md`) — must be replaced with real work before launch (honesty: projects are presented as the business's own).
- Not yet in admin (by owner's choice so far): site settings (phone/address/stats), testimonials, home-page text. These still live in code (`src/lib/site.ts`, `src/content/projects.ts` testimonials).
- MongoDB Atlas, Google OAuth keys and Resend are **not configured yet** → see `SETUP.md`.
- `site.stats` values are "—" (hidden until real numbers given).

## 10. Troubleshooting
- **A photo stays blank in dev, even after refresh** (seen on Chairs/Dining cards): the dev server's image
  optimizer (`/_next/image?...&w=640`) had a stuck job for that exact image+size (happens when requests
  are aborted mid-resize, e.g. automated browser tests closing). Fix: stop `npm run dev`, delete
  `.next/cache/images`, start again. Verified with 120 concurrent requests afterwards — all OK.
  Not a code/photo problem; production (Vercel) uses a fresh process + its own image CDN.
- `tsc` errors in `.next/types/...` after moving routes → delete `.next/`.

## 11. Testing
- `tsc`, `eslint`, `next build` must pass.
- An end-to-end Puppeteer script (kept outside the repo during development) verified: login protection, wrong password, login, upload 2 photos, save product, appears on `/products/sofas`, carousel + lightbox, delete → 404 — run both against the local store **and a real MongoDB 7** (mongodb-memory-server). Also verified: seeding into MongoDB, enquiry insert, backup → delete products → restore (12/12 back). Re-create these if you change admin/data flows.

## 12. Change log (newest first)
- **Enquiries inbox + local persistence**: added `/admin/enquiries` (filter, status updates, WhatsApp/Call links, attachments, delete), `EnquiryControls`, unread count badge in `AdminNav`, local `.data/store.json` fallback for enquiries + admin-only `/api/admin/enquiry-file/[id]`, pinned `typeRoots` in `tsconfig.json` (avoids parent `C:/Users/slmal/node_modules/@types`), fixed `README.md` → `SETUP.md` link on dashboard.
- **MongoDB replaces Supabase** (lib/mongo.ts, lib/store.ts, enquiries in Mongo, attachments → Google Drive), 
pm run backup/restore, SETUP.md complete setup & maintenance guide; supabase/ folder and @supabase/supabase-js removed.
- Investigated blank Chairs/Dining first photo → stuck dev image-optimizer job; cleared cache + restart (no code change). Added Troubleshooting section.
- **Admin portal** + Google Drive photos + Supabase/local store; public pages read from store; product carousel + lightbox; product page redesign; removed CTA band / price box / "Free of cost"; perf fixes; dynamic "Book a free site visit" tile; per-folder CLAUDE.md + GUIDE.md.
- Wooden theme (oak wall, glass cards, walnut), brand logo, bento "Why us", scroll progress bar.
- Footer walnut slat panelling (only place with panelling).
- 3D hero sideboard, motion/lenis animations, marquee, page transitions.
- Contact details filled; Google map (Gota, Ahmedabad).
- Initial build: Next.js site, quote form → Supabase/Resend/WhatsApp, stock photos.
