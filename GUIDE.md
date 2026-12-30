# How to use your website — Shree Majisa Furniture

A simple walkthrough for the owner. No coding needed.

---

## Part 1 — What your customers see

| Page | What it shows |
|---|---|
| **Home** | Your brand, a 3D sideboard that builds itself (customers can hover/tap to see its parts), the furniture categories, featured products, “Why us”, recent projects. |
| **Products** | All categories (Beds, Wardrobes, Kitchens, Sofas…). Open one to see its products. Each product card has a photo slider — customers swipe or use the arrows, and tap a photo to see it full screen. |
| **Product page** | Big photo slider, description, features, materials and sizes. |
| **Full Home Interiors** | Your 6-step process for complete flat/home contracts. |
| **Projects** | Homes you have completed, room by room. |
| **Get a Quote** | A form for a single piece or a full home. Customers can attach photos or a floor plan. |
| **Contact** | Phone, WhatsApp, email, address, hours and a map. |

The green **WhatsApp button** on every page opens a chat with **+91 95717 80378**.

---

## Part 2 — Your admin portal

### Signing in
1. Open **yourwebsite.com/admin** (on this computer: http://localhost:3000/admin).
2. Enter your email and password, then click **Sign in**.
3. You stay signed in for 7 days. Use **Sign out** in the menu on shared computers.

### The Dashboard
- Shows how many categories, products and projects you have.
- Big buttons: **Add a product**, **Add a project**, **Add a category**.
- **Photo storage — Google Drive**: shows whether your Google Drive is connected (see Part 3).

### Add a new product (most common task)
1. Click **Products → Add product** (or **Add a product** on the Dashboard).
2. **Photos**: click **Add photos**, choose one or more photos from your phone or computer.
   - The first photo is the **Main photo** (shown on the card). Use ← → to change the order.
   - Type a short description under each photo (helps Google find you).
   - 🗑 removes a photo.
3. **Details**: product name, category, a one-line summary, and a full description.
4. **Specifications** (optional): write one item per line, e.g.
   ```
   Plywood (BWR)
   Laminate
   ```
5. **Display**: *Show on website* (on/off) and *Feature on home page*.
6. Click **Save & publish**. It is live on the website immediately.

> A product with no photos is saved but **not shown** on the website until you add a photo.

### Edit, hide, reorder or delete
In the **Categories**, **Products** or **Projects** list, each row has buttons:

| Button | Does |
|---|---|
| ↑ ↓ | Move up/down — this is the order on the website |
| ★ | Show on the home page (products and projects) |
| 👁 | Show / hide on the website (hidden items stay saved) |
| ✏️ | Edit |
| 🗑 | Delete (asks to confirm). Its photos go to your Google Drive **Trash** — you can restore them for 30 days. |

On **Products** you can filter by category using the chips at the top.

### Categories
- **Add category**: name, short description, one cover photo.
- A category that still has products **cannot be deleted** — move or delete its products first.
- Hiding a category also hides all its products from the website.

### Projects (completed homes)
1. **Projects → Add project**.
2. Fill in title (e.g. “Modern 3BHK Flat Interior”), property type, location, year and a summary.
3. Add a **cover photo**.
4. Under **Rooms & photos**, each room (Living Room, Kitchen, Bedroom…) gets its own photos.
   Use **Add room** for more, ↑ ↓ to reorder rooms, 🗑 to remove one.
5. **Save & publish**.

### Web address
Every item has a *Web address* that is filled in from the name automatically (e.g.
`/products/sofas/l-shape-sectional-sofa`). You normally don’t need to touch it.

---

## Part 3 — Google Drive photo storage (one-time)
1. Dashboard → **Connect Google Drive**.
2. Sign in with **dv.suthar@gmail.com** and click **Allow**.
3. You’ll come back to the Dashboard with “Google Drive connected”.

A folder called **“Shree Majisa Website”** is created in your Drive. All photos you upload are saved there.
- ⚠️ **Don’t delete, move or rename files in that folder** — the website shows photos directly from it.
- The website can only see files it put there itself, not the rest of your Drive.

---

## Part 4 — Things still changed by your developer
These are not in the admin portal yet (ask if you want them added):
- Phone, email, address, hours, map pin, “years / homes / pieces” numbers
- Customer reviews (testimonials) and home-page wording
- Viewing customer quote requests in the portal — for now they arrive by **email** (with links to any photos the customer attached, saved in your Google Drive) and are stored in the database.

---

## Tips for great photos
- Shoot in daylight, landscape (sideways) orientation, phone held level.
- Clean the space; show the whole piece, then 1–2 close-ups of details (handles, finish, storage).
- 3–6 photos per product is ideal. Big phone photos are shrunk automatically when uploading.
