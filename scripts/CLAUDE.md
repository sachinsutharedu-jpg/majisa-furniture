# scripts/ — maintenance scripts (Node ESM, run via npm)

| Script | npm command | What |
|---|---|---|
| `backup.mjs` | `npm run backup` | Dumps MongoDB collections `content`, `settings`, `enquiries` to `backups/backup-<date>.json` (Extended JSON, keeps dates/ids exact). Contains secrets (Google token) — keep private. |
| `restore.mjs` | `npm run restore -- <file> --yes` | **Replaces** `content` + `settings` with the backup; **merges** `enquiries` (adds missing ones). Refuses to run without `--yes`. |

Both read `MONGODB_URI` / `MONGODB_DB` from `.env.local` (`node --env-file=.env.local`).
`mongodb` is CommonJS → import it as a default import and get `EJSON` from `BSON`.
Why: the free MongoDB Atlas tier has no automatic backups. Photos are not included (they live in Google Drive).
Tested: backup → delete all products → restore brought 12/12 back. Update this file when adding scripts.
