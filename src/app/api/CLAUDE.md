# src/app/api/ — HTTP endpoints (all `runtime = "nodejs"`)

| Route | Method | Auth | What |
|---|---|---|---|
| `enquiry/route.ts` | POST multipart | public | Quote form. Honeypot `website`, zod validation, ≤5 files / 4 MB total (JPG/PNG/WEBP/PDF). Attachments → owner's Google Drive (if connected; in local dev stored in `.data/uploads/enq-*` behind `/api/admin/enquiry-file/[id]`; else skipped and the email says so). Saves via `saveEnquiry()` (MongoDB `enquiries` or local `.data/store.json`), emails owner via Resend with WhatsApp reply + attachment links. |
| `admin/enquiry-file/[id]/route.ts` | GET | admin | Serves locally stored quote attachments (`enq-<uuid>.<ext>`) with `X-Content-Type-Options: nosniff`. |
| `images/[id]/route.ts` | GET | public | Serves admin photos. `local-<uuid>.<ext>` → `.data/uploads` (dev). Otherwise a Google Drive file id → streamed from Drive with `Cache-Control: public, max-age=31536000, immutable`. Only `image/*` is returned. Drive scope `drive.file` means only files the app created are reachable. |
| `admin/upload/route.ts` | POST multipart | admin | Upload one photo (JPG/PNG/WEBP ≤ 4 MB, client compresses first) → Drive (or `.data/uploads` locally). Returns `{ src: "/api/images/<id>" }`. On Vercel without Drive connected → 400. |
| `admin/google/connect/route.ts` | GET | admin | Starts OAuth (state cookie `sm_oauth_state`, `access_type=offline`, `prompt=consent`). |
| `admin/google/callback/route.ts` | GET | admin | Verifies state, exchanges code (refresh token), creates Drive folder "Shree Majisa Website", stores connection in setting `google_drive`, redirects to `/admin?drive=…`. |

`/api/admin/*` is also protected by `src/middleware.ts` (401 JSON). Vercel body limit ≈4.5 MB — keep
uploads under 4 MB. Update this file when adding/changing an endpoint.
