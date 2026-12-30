# src/components/admin/ — admin portal UI (all client components)

| File | What |
|---|---|
| `forms.tsx` | `CategoryForm`, `ProductForm`, `ProjectForm`. Local state → call server action from `app/admin/actions.ts` → on success `router.push(list)` + `refresh()`. Sticky "Save & publish" bar shows errors. Slug field auto-derives from the name ("Web address"). `ProjectForm` has a rooms editor (add/remove/reorder rooms, photos per room). |
| `ImageField.tsx` | Photo manager: upload (compresses to ≤2000 px JPEG via `lib/compress.ts`, then POST `/api/admin/upload`), reorder ←/→, edit description (alt text), remove. First photo = "Main photo". `max={1}` for single cover images. |
| `ui.tsx` | `Field`, `inputCls`, `Toggle`, `LinesField` (one item per line ↔ string[]), `Card`, and `RowControls` (↑/↓ reorder, ★ featured, 👁 visible, edit, delete with confirm) used by list pages. |

Design: plain stone/white admin look (not the wooden public theme) for clarity. Uses `<img>` (not
next/image) for thumbnails on purpose — simpler for freshly uploaded files.
Update this file when changing form fields — and keep zod schemas in `app/admin/actions.ts` in sync.
