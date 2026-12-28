# TC Travel — SEO-First Travel Booking Web Application

A full-stack, Render-deployable travel booking platform for brand **TC**, built with **HTML5, Tailwind CSS v4, Vanilla JavaScript, Node.js (Express 5), and SQLite (`node:sqlite`)**.

## Key Features

### Actors & Authentication
- **Traveler (User):** Registration with `Name`, `Email`, `Contact`, `Address`, `Nearest City`, and `Password` (hashed with **SHA-1** using Node's built-in `crypto` module per requirement). Login via `Email` & `Password`.
- **Admin:** Default seeded credentials:
  - Email: `admin@gmail.com`
  - Password: `admin@123`
- **Sample Traveler:** `traveler@tctravel.com` / `travel123`
- Sessions use HttpOnly signed cookies (`tc_session`) backed by the SQLite `sessions` table.

> **Security Note:** Password hashing uses SHA-1 strictly as requested by project requirements. Before handling real consumer passwords in production, consider migrating to `bcrypt` or `Argon2id` with per-user salts.

### Travel Booking Experience
- 9 curated holiday packages across Europe, Asia, and the Middle East with day-by-day itineraries, highlights, inclusions/exclusions, and seasonal info.
- Search, category filtering, sorting, and saved wishlist drawer (`localStorage`).
- Live price calculator (travelers, child discount, cabin tier, optional add-ons) and instant booking confirmation with unique `TC-XXXXXX` booking codes.
- User dashboard (`/dashboard`) to inspect bookings, print receipts, cancel active trips, and update profile details.
- Admin console (`/admin`) with live SQLite analytics, region revenue chart, booking status manager, package & SEO blog publishing, registered users directory, newsletter subscribers, and GDPR inquiries.

### SEO, Google & Bing Rules Compliance
- **Server-Side Rendered HTML** on every public page for instant crawler indexing.
- **Unique Meta Title, Meta Description, Meta Keywords, Canonical URL, hreflang, Open Graph, and Twitter Card** tags on every page.
- **JSON-LD Structured Data:** `TravelAgency`, `WebSite` (`SearchAction`), `TouristTrip` (`Offer` + `AggregateRating`), `BlogPosting`, `FAQPage`, and `BreadcrumbList`.
- **6 High-Traffic SEO Blogs** (`/blog`) with semantic headings, internal links to bookable packages, reading time, reading progress bar, share actions, and FAQs.
- **Dynamic `/sitemap.xml`** (auto-updates whenever packages or blogs are added via Admin) and **`/robots.txt`** explicitly allowing all bots (`User-agent: *`, `Allow: /`).
- **Verification Tags Ready:** Set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` in `.env` or Render environment variables.

### Legal & GDPR Compliance
- Terms & Conditions (`/terms`)
- Privacy Policy (`/privacy`)
- Cookie Policy (`/cookies`)
- GDPR Compliance & Data Subject Access Request (DSAR) form (`/gdpr`)
- **Cookie Consent Banner & Granular Preferences Modal** persisted to browser storage/cookie (`tc_consent`) and logged to SQLite (`cookie_consents`).

## Running Locally

```bash
npm install
npm run build
npm start
```

Open `http://localhost:3000`.

## Deploying on Render

1. Push this folder to GitHub or GitLab.
2. In Render, click **New → Blueprint** and select this repo (it detects [`render.yaml`](./render.yaml) automatically), **OR** create a **Web Service**:
   - **Runtime:** Node (`NODE_VERSION=22.16.0`)
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/health`
3. Set `BASE_URL` to your live Render URL (e.g. `https://tc-travel.onrender.com`) so `sitemap.xml`, `robots.txt`, canonical links, and Open Graph URLs match your live domain.
4. For persistent SQLite storage across redeploys on a paid Render plan, attach a Disk mounted at `/opt/render/project/src/data` and set `DB_PATH=/opt/render/project/src/data/tc-travel.sqlite`. (On the free tier, the database initializes and seeds automatically on startup.)
