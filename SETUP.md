# Shree Majisa Furniture — Complete Setup & Maintenance Guide

Everything needed to set up, launch, and look after the website. Follow the sections in order the first time.

| Doc | For |
|---|---|
| **SETUP.md** (this file) | Setup, going live, maintenance, troubleshooting |
| `GUIDE.md` | Owner: how to use the website and admin portal |
| `CLAUDE.md` (+ one in every folder) | Developers / AI: how the code works and why |

---

## 0. Accounts you need (all have free plans)

| Service | Used for | Free limit (approx.) | Sign up with |
|---|---|---|---|
| **MongoDB Atlas** | Database: products, categories, projects, enquiries | 512 MB (≈ hundreds of thousands of products) | dv.suthar@gmail.com |
| **Google Drive** + Google Cloud | Photo storage | 15 GB shared with Gmail | dv.suthar@gmail.com |
| **Vercel** | Hosting the website | Hobby plan — fine for a business showcase site | GitHub account |
| **GitHub** | Stores the code; Vercel deploys from it | Free | any |
| **Resend** | Emails you each enquiry | 3,000 emails/month | dv.suthar@gmail.com |
| Domain (e.g. `shreemajisafurniture.in`) | Your web address | ~₹500–1,000 / year | GoDaddy / Hostinger / Namecheap |

> Keep all passwords in one safe place (e.g. Google Password Manager). The owner should own every account.

---

## 1. Tools on the computer (developer, one time)
1. **Node.js 20 or newer** (LTS) — nodejs.org. Check: `node -v`
2. **Git** — git-scm.com. Check: `git --version`
3. **VS Code** (recommended editor).

## 2. Run the website on your computer
```bash
cd majisa-furniture
npm install
copy .env.example .env.local      # macOS/Linux: cp .env.example .env.local
npm run dev
```
- Website: http://localhost:3000 · Admin: http://localhost:3000/admin
- With `MONGODB_URI` empty the site runs in **test mode**: data in `.data/store.json`, photos in `.data/uploads/`.
  Test-mode content is **not** copied to MongoDB later — use it only to try things. Delete `.data/` to reset.

---

## 3. MongoDB Atlas (database)
1. Go to **mongodb.com/atlas** → *Try Free* → sign up.
2. **Create a cluster** → choose **M0 Free** → Provider AWS → Region **Mumbai (ap-south-1)** (closest to Ahmedabad) → name `majisa` → Create.
3. **Database user**: Security → *Database Access* → *Add New Database User* →
   username `majisa_site`, click *Autogenerate Secure Password* and **copy it**, role *Read and write to any database* → Add.
4. **Network access**: Security → *Network Access* → *Add IP Address* → **Allow access from anywhere (`0.0.0.0/0`)** → Confirm.
   (Needed because Vercel's servers don't have fixed IPs. The database is still protected by the user/password.)
5. **Connection string**: *Database* → *Connect* → *Drivers* → copy the string, e.g.
   ```
   mongodb+srv://majisa_site:<password>@majisa.abc12.mongodb.net/?retryWrites=true&w=majority&appName=majisa
   ```
   Replace `<password>` with the password from step 3. (If the password has `@ : / ? #`, regenerate a simpler one.)
6. Put it in `.env.local` (and later Vercel):
   ```
   MONGODB_URI=mongodb+srv://majisa_site:...@majisa.abc12.mongodb.net/?retryWrites=true&w=majority&appName=majisa
   MONGODB_DB=shree_majisa
   ```
7. Restart `npm run dev`, open http://localhost:3000. On the first visit the starter catalogue is copied into
   MongoDB automatically. In Atlas → *Browse Collections* you'll see database `shree_majisa` with
   collections `content`, `settings`, `enquiries`. The admin dashboard no longer shows the "Test mode" banner.

**Tip:** use a separate database name for testing (e.g. `MONGODB_DB=shree_majisa_dev` on your computer and
`shree_majisa` on Vercel) so experiments never touch live data.

---

## 4. Admin login
Set in `.env.local` / Vercel:
```
ADMIN_EMAIL=dv.suthar@gmail.com
ADMIN_PASSWORD=<strong password, 12+ characters>
ADMIN_SESSION_SECRET=<random 64 characters>
```
Generate the secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- Changing `ADMIN_PASSWORD` → restart / redeploy. Changing `ADMIN_SESSION_SECRET` signs everyone out.

---

## 5. Google Drive (photo storage)
1. **console.cloud.google.com** (signed in as dv.suthar@gmail.com) → project picker → *New project* → "Shree Majisa Website".
2. *APIs & Services → Library* → search **Google Drive API** → *Enable*.
3. *APIs & Services → OAuth consent screen* (Google Auth Platform):
   - User type **External**, app name "Shree Majisa Website", support email dv.suthar@gmail.com.
   - Scopes: `.../auth/drive.file`, `openid`, `email`.
   - Audience → **Publish app** → *In production* (otherwise the connection expires after 7 days).
     `drive.file` is a non-sensitive scope, so Google verification is not required.
4. *Credentials → Create credentials → OAuth client ID* → **Web application** →
   Authorized redirect URIs:
   - `http://localhost:3000/api/admin/google/callback`
   - `https://YOUR-DOMAIN/api/admin/google/callback` (add after step 7)
   - `https://YOUR-PROJECT.vercel.app/api/admin/google/callback` (optional)
5. Copy **Client ID** and **Client secret** → `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` → restart.
6. Admin → Dashboard → **Connect Google Drive** → choose dv.suthar@gmail.com → (if "Google hasn't verified this app":
   *Advanced → Go to Shree Majisa Website*) → **Allow**.
7. A Drive folder **"Shree Majisa Website"** is created. Product/project photos and customers' quote attachments go there.

**Important:** connect Drive **on the live site** after deploying (the connection is stored in the database, so
connecting once in production is enough — if your computer uses the same database it will share it).

---

## 6. Enquiry emails (Resend)
1. **resend.com** → sign up → *API Keys* → Create → copy → `RESEND_API_KEY`.
2. `ENQUIRY_TO_EMAIL=dv.suthar@gmail.com`.
3. Until a domain is verified, `ENQUIRY_FROM_EMAIL=Shree Majisa Furniture <onboarding@resend.dev>` only delivers to the
   Resend account's own email. After buying the domain: Resend → *Domains* → add it → add the DNS records it shows →
   then use `ENQUIRY_FROM_EMAIL=Shree Majisa Furniture <enquiry@YOUR-DOMAIN>`.
Every enquiry is **also saved in MongoDB** (`enquiries` collection) even if email fails.

---

## 7. Go live on Vercel
1. Put the code on **GitHub**: create a private repo → in `majisa-furniture/`:
   ```bash
   git init && git add . && git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/<you>/majisa-furniture.git
   git push -u origin main
   ```
   (`.env.local`, `.data/`, `backups/` are git-ignored — secrets never go to GitHub.)
2. **vercel.com** → *Add New → Project* → import the repo → Framework: Next.js (auto).
3. *Environment Variables*: add every key from `.env.example` with **production** values
   (`NEXT_PUBLIC_SITE_URL=https://YOUR-DOMAIN`). → **Deploy**.
4. **Domain**: Vercel project → *Settings → Domains* → add `YOUR-DOMAIN` and `www.YOUR-DOMAIN` → add the DNS
   records Vercel shows at your domain registrar. HTTPS is automatic.
5. Add the live callback URL in Google (§5 step 4), then open `https://YOUR-DOMAIN/admin` → **Connect Google Drive**.
6. **Google Search Console** (search.google.com/search-console) → add your domain → submit `https://YOUR-DOMAIN/sitemap.xml`.
7. Optional: **Google Business Profile** with the website link — big help for "furniture near me" searches.

Every `git push` to `main` redeploys automatically. Pushes to other branches create preview links for testing.

### Launch checklist
- [ ] Admin login works on the live site; test password is **not** the one from your computer
- [ ] Google Drive connected (Dashboard shows "Connected")
- [ ] Upload one real product with photos → visible on the site
- [ ] Submit a test quote from a phone → email received + entry in Atlas `enquiries`
- [ ] WhatsApp button opens chat with +91 95717 80378
- [ ] Stock photos replaced with real work; demo products/projects deleted or edited
- [ ] First backup taken (§8)

---

## 8. Maintenance

### Backups (do this regularly — the free Atlas plan has no automatic backups)
```bash
npm run backup                     # → backups/backup-YYYY-MM-DD_HH-MM.json
npm run restore -- backups/backup-2027-01-05_10-00.json --yes
```
- Uses `MONGODB_URI` from `.env.local` — to back up the **live** site, put the production URI there (or use a separate copy of the project).
- Backups include products, categories, projects, settings and enquiries. **Photos are not in the file** — they live in Google Drive (which keeps deleted files in Trash for 30 days).
- Backup files contain secrets (Google connection) → store them privately (e.g. a private Google Drive folder), never on GitHub.
- Restore **replaces** all products/categories/projects/settings with the backup; enquiries are merged.

### Routine
| When | Task |
|---|---|
| Weekly | `npm run backup` · check enquiries email/Atlas · reply to customers |
| Monthly | Atlas → cluster *Metrics* (storage < 512 MB) · Google Drive storage (15 GB) · Resend usage · Vercel dashboard for errors |
| Every 3 months | Update packages (below) · change admin password · test the quote form and admin on a phone |
| Yearly | Renew the domain (turn on auto-renew) |

### Updating packages safely
```bash
npm outdated                 # see what's old
npm update                   # safe minor/patch updates
npm run typecheck && npm run lint && npm run build
npm run dev                  # click through site + admin
git commit -am "Update packages" && git push
```
Major upgrades (e.g. Next 15 → 16) need care — read the release notes or ask a developer/AI with `CLAUDE.md`.

### Changing things that are not in the admin yet
| What | Where |
|---|---|
| Phone, WhatsApp, email, address, hours, map, stats | `src/lib/site.ts` |
| Testimonials | `src/content/projects.ts` → `testimonials` |
| Home page text | `src/app/(site)/page.tsx`, `src/components/Hero.tsx` |
| Colours, fonts | `src/app/globals.css`, `src/app/layout.tsx` |
Edit → test with `npm run dev` → `git push` (Vercel redeploys in ~1–2 minutes).

### Security
- Only the owner knows the admin password; change it if anyone else learns it (Vercel env var → *Redeploy*).
- If the database password leaks: Atlas → Database Access → edit user → new password → update `MONGODB_URI` on Vercel → Redeploy.
- If Google access must be removed: myaccount.google.com/permissions → remove "Shree Majisa Website" → reconnect from the Dashboard later.
- Never put secrets in code or GitHub; only in `.env.local` / Vercel.

---

## 9. Troubleshooting
| Problem | Fix |
|---|---|
| Admin shows "Test mode" on the live site | `MONGODB_URI` missing on Vercel → add it → Redeploy |
| "Could not connect to MongoDB" | Atlas Network Access must include `0.0.0.0/0`; check user/password in the URI; cluster may be paused after long inactivity → Atlas → *Resume* |
| Photos upload fails: "Connect Google Drive first" | Dashboard → Connect Google Drive |
| Photos stop showing / Drive errors after some days | Consent screen still in *Testing* → publish to *In production* and reconnect; or the app was removed in Google permissions → reconnect |
| "Google did not return offline access" | Remove the app at myaccount.google.com/permissions, then Connect again |
| Changes in admin don't show on the site | Hard-refresh (Ctrl+F5). Saving any item refreshes all pages instantly; otherwise pages refresh within 1 hour |
| Enquiry emails not arriving | Check `RESEND_API_KEY`; spam folder; until domain verification, only the Resend account email receives mail. Enquiries are still in Atlas `enquiries` |
| A photo stays blank while developing | Stop `npm run dev`, delete `.next/cache/images`, start again |
| `tsc` errors in `.next/types` | Delete the `.next` folder |
| Forgot admin password | Change `ADMIN_PASSWORD` (Vercel env var / `.env.local`) → Redeploy / restart |
| Need to undo a bad change to products | `npm run restore -- <latest backup> --yes`; deleted photos → Google Drive Trash |

---

## 10. Costs at a glance
Everything above is ₹0/month on free plans; you pay only for the domain (~₹500–1,000/year).
Upgrade only if needed: Atlas M10 (automatic backups), Google One (more Drive space), Vercel Pro (team/commercial features).
