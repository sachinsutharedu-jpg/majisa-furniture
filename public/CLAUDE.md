# public/ — static files served as-is

- `images/` — stock placeholder photos, wood textures, logo-free assets (see `images/CLAUDE.md`).
- Default Next.js SVGs (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`) are unused leftovers from create-next-app; safe to delete.

Admin-uploaded photos are **not** stored here — they go to Google Drive (as do customers' quote attachments) and are served via `/api/images/[id]`.
