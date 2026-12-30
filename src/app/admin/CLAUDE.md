# src/app/admin/ — owner admin portal

Single owner login (no staff accounts, owner's choice). Credentials come from env:
`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (see `lib/auth.ts`).

| Path | Purpose |
|---|---|
| `actions.ts` | **All server actions** (`"use server"`): `login`, `logout`, `saveCategory/deleteCategory`, `saveProduct/deleteProduct`, `saveProject/deleteProject`, `reorder`, `toggleFlag` (visible/featured), `disconnectGoogleDrive`, `setEnquiryStatus`, `deleteEnquiryAction`. Every action calls `requireAdmin()`, validates with zod, makes slugs unique, trashes removed Drive photos, and calls `revalidatePath("/", "layout")` (or `/admin` for enquiries). |
| `login/` | Login page + `LoginForm` (useActionState). Wrong password → 800 ms delay; email is kept after the form resets. |
| `(panel)/layout.tsx` | Auth-guarded shell (`requireAdmin`), `force-dynamic`, noindex, sidebar `AdminNav`. |
| `(panel)/page.tsx` | Dashboard: counts, quick-add buttons, Google Drive connect/disconnect status, test-mode warning when `MONGODB_URI` is not set (local store). |
| `(panel)/enquiries/` | Customer quote requests inbox (status filter chips, details, attachments, WhatsApp/Call links, status update, delete) — uses `EnquiryControls`. |
| `(panel)/categories/` | list (`page.tsx`), `new/`, `[id]/` (edit) — uses `CategoryForm` |
| `(panel)/products/` | list with category filter chips, `new/`, `[id]/` — uses `ProductForm` |
| `(panel)/projects/` | list, `new/`, `[id]/` — uses `ProjectForm` (rooms editor) |

Rules: deleting a category with products is blocked. Products without photos are hidden on the site.
Lists reorder with ↑/↓ (`reorder` keeps sort "slots"). Forms live in `src/components/admin/`.
Middleware (`src/middleware.ts`) also blocks unauthenticated access. Update this file when adding an
admin section (e.g. site settings — not built yet).
