# Shree Majisa Furniture — Website + Admin portal

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · three.js · **MongoDB Atlas** · **Google Drive**.

| Read | When |
|---|---|
| **`SETUP.md`** | Setting up, going live, backups, maintenance, troubleshooting |
| **`GUIDE.md`** | Owner: how to use the website and the admin portal |
| **`CLAUDE.md`** | Developers/AI: architecture, decisions, change log (+ a `CLAUDE.md` in every folder) |

## Quick start
```bash
npm install
copy .env.example .env.local     # fill in values — see SETUP.md
npm run dev                      # site http://localhost:3000 · admin http://localhost:3000/admin
```

## Scripts
| Command | Does |
|---|---|
| `npm run dev` | local development server |
| `npm run build` / `npm start` | production build / serve |
| `npm run lint` · `npm run typecheck` | code checks |
| `npm run backup` | save the MongoDB database to `backups/*.json` |
| `npm run restore -- <file> --yes` | restore a backup |
