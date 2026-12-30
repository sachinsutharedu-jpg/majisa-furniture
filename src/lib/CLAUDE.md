# src/lib/ — business logic

| File | Server-only | What / why |
|---|---|---|
| `mongo.ts` | yes | MongoDB client cached on `globalThis` (one pool per server instance; important on Vercel). `getDb()`, `collections()` → typed `content` (`_id`, kind, sort, data, updatedAt), `settings` (`_id` = key, value), `enquiries`. Creates indexes on connect. DB name from `MONGODB_DB` (default `shree_majisa`). |
| `store.ts` | yes | Content & enquiry store on **MongoDB** when `MONGODB_URI` is set; otherwise **`.data/store.json`** (dev only — throws on Vercel). API: `listContent`, `getContent`, `saveContent`, `deleteContent`, `reorderContent`, `getSetting`, `setSetting`, `storeMode`, `saveEnquiry`, `listEnquiries`, `updateEnquiryStatus`, `deleteEnquiry`. |
| `data.ts` | yes | `ensureSeeded()` (first run imports `src/content/*` starter catalogue, sets setting `seeded`). Admin readers `allCategories/allProducts/allProjects`. Public readers (visible only, products need ≥1 photo and a visible category): `getCategories`, `getCategory`, `getProducts`, `productsIn`, `getProduct`, `featuredProducts`, `getProjects`, `getProject`. React `cache` per request. |
| `auth.ts` | yes | Single-owner auth: `checkCredentials` (timing-safe), `createSession` (HS256 JWT cookie `sm_admin`, 7 days), `isAdmin`, `requireAdmin`, `adminConfigured`. |
| `drive.ts` | yes | Google Drive via OAuth refresh token (owner's Gmail, scope `drive.file`): `authUrl`, `completeConnection` (creates folder "Shree Majisa Website"), `uploadToDrive`, `fetchDriveFile`, `trashRemovedImages`, `driveIdFromSrc`. Connection stored in setting `google_drive`. |
| `email.ts` | yes | Resend notification for enquiries (HTML-escaped, WhatsApp reply link, Google Drive links to attachments, warning if attachments were skipped). |
| `schemas.ts` | no | zod schemas + limits for the quote form (shared client/server). |
| `site.ts` | no | Business details (name, owner, phone, WhatsApp, email, address, hours, map URL, stats, nav links). **Edit here** for contact changes (not in admin yet). |
| `whatsapp.ts` | no | `wa.me` link builders. |
| `compress.ts` | browser | Canvas image compression before upload. |
| `slug.ts` | no | `slugify()`. |
| `cloudinary.ts` | no | Legacy Cloudinary URL builder (optional). |

Update this file when adding a module or changing a function's contract.
