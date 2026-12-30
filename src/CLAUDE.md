# src/

All application code. `@/` = `src/` (tsconfig path alias).

| Folder | What | Why it exists |
|---|---|---|
| `app/` | Next.js App Router routes (pages, layouts, API routes, server actions) | URL structure |
| `components/` | Reusable React UI | shared between pages |
| `lib/` | Server/business logic (mongo, store, data, auth, drive, email, validation, site details) | keeps pages thin |
| `content/` | Types + starter catalogue used to seed the database | first-run content |
| `middleware.ts` | Protects `/admin/*` and `/api/admin/*` with the session cookie (`sm_admin`, JWT via jose) | edge-level auth gate |

Conventions: server-only modules import `"server-only"`; client components start with `"use client"`.
Keep this file updated when adding a top-level folder or changing `middleware.ts`.
