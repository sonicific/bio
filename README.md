<p align="center">
  <img src="./assets/banner.svg" alt="Bio Store — Curated Store Hub banner" width="100%" />
</p>

<h1 align="center">Bio Store</h1>

<p align="center">
  <strong>A Liquid Glass link-in-bio hub for curated stores — powered by Google Sheets.</strong><br/>
  One focused page per shop. Beautiful on mobile, fast to load, and built to be found.
</p>

<p align="center">
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" /></a>
</p>

<p align="center">
  <a href="https://github.com/sonicific/bio/stargazers"><img src="https://img.shields.io/github/stars/sonicific/bio?style=for-the-badge&logo=github&logoColor=white&color=10B981" alt="GitHub stars" /></a>
  <a href="https://github.com/sonicific/bio/forks"><img src="https://img.shields.io/github/forks/sonicific/bio?style=for-the-badge&logo=github&logoColor=white&color=10B981" alt="GitHub forks" /></a>
  <a href="https://github.com/sonicific/bio/issues"><img src="https://img.shields.io/github/issues/sonicific/bio?style=for-the-badge&logo=github&logoColor=white&color=10B981" alt="GitHub issues" /></a>
  <a href="https://github.com/sonicific/bio/commits/main"><img src="https://img.shields.io/github/last-commit/sonicific/bio?style=for-the-badge&logo=git&logoColor=white&color=10B981" alt="Last commit" /></a>
</p>

<p align="center">
  <a href="https://mintifystore.com"><img src="https://img.shields.io/badge/LIVE_DEMO-mintifystore.com-10B981?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live demo" /></a>
  <a href="https://ai.studio/apps/1e010fae-b3f3-4fb1-a5d7-53f04ac76fa4"><img src="https://img.shields.io/badge/AI_Studio-Open_app-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Open in AI Studio" /></a>
  <a href="https://github.com/sonicific/bio"><img src="https://img.shields.io/badge/PRs-welcome-10B981?style=for-the-badge&logo=git&logoColor=white" alt="PRs welcome" /></a>
</p>

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🧭 Architecture](#-architecture)
- [🧱 Tech Stack](#-tech-stack)
- [🚀 Quick Start](#-quick-start)
- [🔧 Environment Variables](#-environment-variables)
- [📄 Google Sheet Format](#-google-sheet-format)
- [🌐 Routes and Multi-Shop](#-routes-and-multi-shop)
- [🎨 Design System](#-design-system)
- [🔌 API Reference](#-api-reference)
- [📈 SEO](#-seo)
- [📁 Project Structure](#-project-structure)
- [🚢 Deployment](#-deployment)
- [🧪 Scripts](#-scripts)
- [🤝 Contributing](#-contributing)
- [📬 Contact](#-contact)
- [📝 License](#-license)

---

## ✨ Features

- 🧊 **Liquid Glass UI** — layered glassmorphism, aurora gradients, soft depth, and a polished light/dark theme.
- 📊 **Google Sheets as a CMS** — one tab per shop. Update the sheet, and the site updates itself. No database required.
- 🏬 **Multi-shop, one codebase** — serve a different shop per tab, per `?id=`, per clean slug, or per custom domain.
- 🔗 **70+ brand & niche icons** — marketplaces, social platforms, creator tools, and shopping niches with automatic icon resolution.
- 🧠 **Smart sheet parsing** — RFC-4180 CSV support, English/Vietnamese header aliases, URL sanitizing, and automatic random niche icons when a category is blank.
- 📱 **Mobile-first experience** — safe-area aware, native share sheet, tap-to-copy links, toast feedback, and a downloadable QR code.
- ✉️ **Partnership inbox** — validated contact endpoint for brand, affiliate, and dropship inquiries.
- 🔍 **SEO out of the box** — dynamic metadata, Open Graph, Twitter cards, JSON-LD, canonical URLs, `sitemap.xml`, and `robots.txt`.
- ⚡ **Fast by default** — React Server Components, ISR revalidation from Sheets, and `stale-while-revalidate` API caching.
- ♿ **Accessible & respectful** — semantic landmarks, visible focus rings, ARIA labels, and reduced-motion support.
- 🎨 **Design tokens** — Tailwind CSS v4 theme with a full Material-style light/dark palette and custom typography.
- 🖼️ **Graceful fallbacks** — attached CSV sample and curated default data keep the app alive if the sheet is unavailable.

## 🧭 Architecture

```mermaid
flowchart LR
    A["Google Sheet<br/>one tab per shop"] --> B["Sheets loader<br/>CSV / gviz export"]
    B --> C["Parser + sanitizer<br/>EN / VI headers"]
    C --> D["ShopData"]
    D --> E["Next.js App Router"]
    E --> F["Liquid Glass UI"]
    E --> G["Metadata + JSON-LD"]
    E --> H["/api/shop"]
    F --> I["QR · Share · Copy · Contact"]
```

The request flow is intentionally simple:

1. **Resolve the shop** — from `?id=`, `?gid=`, the `/[shop]` path, or the incoming host.
2. **Load the tab** — fetch the public Google Sheet as CSV (or use the bundled fallback).
3. **Parse & sanitize** — normalize URLs, descriptions, titles, and category icons.
4. **Render** — pass typed `ShopData` into a server component and hydrate the interactive client shell.
5. **Index** — generate page-specific metadata, JSON-LD, sitemap, and robots entries.

## 🧱 Tech Stack

| Layer          | Technology                                                                  |
| :------------- | :-------------------------------------------------------------------------- |
| **Framework**  | [Next.js 15](https://nextjs.org) — App Router, React Server Components, ISR |
| **UI runtime** | [React 19](https://react.dev)                                               |
| **Language**   | [TypeScript 5.9](https://www.typescriptlang.org) — strict mode              |
| **Styling**    | [Tailwind CSS 4](https://tailwindcss.com) + custom design tokens            |
| **Motion**     | [Motion](https://motion.dev) — reduced-motion aware interactions            |
| **Icons**      | [Lucide](https://lucide.dev) + 70+ hand-tuned brand SVGs                    |
| **Content**    | [Google Sheets](https://sheets.google.com) — public CSV export              |
| **QR**         | [`qrcode`](https://www.npmjs.com/package/qrcode) — client-side generation   |
| **SEO**        | Next.js Metadata API, JSON-LD, sitemap, robots                              |
| **Tooling**    | ESLint 9, PostCSS, `next/font`                                              |

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-149ECA?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Google_Sheets-34A853?style=flat-square&logo=googlesheets&logoColor=white" alt="Google Sheets" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white" alt="ESLint" />
</p>

## 🚀 Quick Start

**Prerequisites:** Node.js 20+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/sonicific/bio.git
cd bio

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local

# 4. Start the dev server
npm run dev
```

Open **http://localhost:3000** in your browser. The app works immediately with the bundled sample sheet, so you can connect a real Google Sheet whenever you're ready.

## 🔧 Environment Variables

Copy `.env.example` to `.env.local` and fill in the values you need.

| Variable              |    Required     |          Default           | Description                                                                     |
| :-------------------- | :-------------: | :------------------------: | :------------------------------------------------------------------------------ |
| `APP_URL`             |   Recommended   | `https://mintifystore.com` | Canonical site URL used for metadata, canonical links, sitemap, and share URLs. |
| `GOOGLE_SHEET_URL`    | One of URL / ID |             —              | Full URL of a shared Google Sheet (`Anyone with the link → Viewer`).            |
| `GOOGLE_SHEET_ID`     | One of URL / ID |             —              | Spreadsheet ID, if you prefer not to paste the full URL.                        |
| `SHEET_CACHE_SECONDS` |       No        |            `60`            | ISR/cache duration for sheet reads. Accepts `0`–`86400`.                        |
| `GEMINI_API_KEY`      |    Optional     |             —              | Reserved for AI Studio / Gemini capabilities; not required by current features. |

> **Note:** Only one of `GOOGLE_SHEET_URL` or `GOOGLE_SHEET_ID` is needed. If neither is set, the app falls back to the bundled sample CSV and then to built-in demo data.

## 📄 Google Sheet Format

Create one **tab per shop**. The tab name becomes the shop's domain and display name (e.g. a tab named `mintifystore.com` renders **Bio Store**).

**Row 1** is the shop description (used as the profile bio and part of the SEO description). A header row is optional but recommended.

```csv
Discover specialty stores for coffee, crafts, fitness, and everyday essentials.
URL,Description,Category,Title
https://espressocraft.site,Home espresso tools & barista gear,coffee,EspressoCraft
https://crochetaura.site,Cozy crochet kits & handmade crafts,craft,CrochetAura
https://flexloop.fit,Compact fitness gear for small spaces,fitness,FlexLoop
hello@mintifystore.com,Partnerships & inquiries,email,Contact Bio
```

| Column              | Purpose                              | Example                              |
| :------------------ | :----------------------------------- | :----------------------------------- |
| **A — URL**         | Store link or email address          | `https://espressocraft.site`         |
| **B — Description** | Short subtitle shown under the title | `Home espresso tools & barista gear` |
| **C — Category**    | Icon enum (optional)                 | `coffee`, `craft`, `fitness`         |
| **D — Title**       | Custom display title (optional)      | `EspressoCraft`                      |

**Good to know:**

- Email rows automatically become **contact actions** and open the partnership modal.
- Plain email addresses and `mailto:` links are normalized safely; invalid URLs are skipped.
- Headers are auto-detected in English and Vietnamese (`url`, `link`, `description`, `mô tả`, `category`, `lĩnh vực`, `title`, `tên`, …).
- If a category is missing, the app assigns a non-repeating niche icon automatically.

<details>
<summary><strong>Supported category & icon enums (70+)</strong></summary>

- **Ẩm thực & Bếp:** `coffee`, `food`, `lunch`, `kitchen`, `drinkware`
- **Thời trang & Làm đẹp:** `fashion`, `beauty`, `skincare`, `jewelry`, `shoes`, `watches`, `bags`, `eyewear`
- **Nhà cửa & DIY:** `home`, `lighting`, `garden`, `cleaning`, `tools`, `bedding`
- **Công nghệ & Gaming:** `tech`, `desk`, `gaming`, `audio`, `camera`, `smarthome`
- **Sức khỏe, Thể thao & Du lịch:** `fitness`, `health`, `sports`, `outdoor`, `travel`, `ergonomic`
- **Sở thích, Gia đình & Xe:** `craft`, `art`, `pets`, `baby`, `toys`, `books`, `music`, `auto`
- **Số, Dịch vụ & Khuyến mãi:** `digital`, `education`, `finance`, `gift`, `deals`, `realestate`
- **Sàn TMĐT & Mạng xã hội:** `website`, `store`, `shopee`, `lazada`, `amazon`, `etsy`, `tiktok`, `youtube`, `facebook`, `instagram`, `threads`, `pinterest`, `x`, `telegram`, `zalo`, `whatsapp`, `discord`, `linkedin`, `github`, `spotify`, `twitch`, `kofi`, `buymeacoffee`, `patreon`, `gmail`, `email`

</details>

## 🌐 Routes and Multi-Shop

| Route / Signal             | Resolves to                                                                   |
| :------------------------- | :---------------------------------------------------------------------------- |
| `/`                        | First tab of the spreadsheet (`gid=0`), or the tab matching the incoming host |
| `/?id=mintifystore.com`    | Tab by sheet name                                                             |
| `/?gid=1847291042`         | Tab by numeric Google Sheets `gid`                                            |
| `/espressocraft.site`      | Clean slug route → tab of the same name                                       |
| `https://shop.example.com` | Host-based routing → tab named `shop.example.com`                             |

Platform hosts (`localhost`, `*.vercel.app`, `*.run.app`, `*.netlify.app`) are ignored for host routing, so previews keep working while production domains map to their own tabs.

## 🎨 Design System

The interface is built on a Material-inspired token set with a mint/emerald identity.

| Token       | Light                                                                               | Dark                                                                                |
| :---------- | :---------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| **Accent**  | ![#10B981](https://img.shields.io/badge/-10B981-10B981?style=flat-square) `#10B981` | ![#34D399](https://img.shields.io/badge/-34D399-34D399?style=flat-square) `#34D399` |
| **Primary** | ![#005D42](https://img.shields.io/badge/-005D42-005D42?style=flat-square) `#005D42` | ![#7BD8B1](https://img.shields.io/badge/-7BD8B1-7BD8B1?style=flat-square) `#7BD8B1` |
| **Surface** | ![#F6FBF5](https://img.shields.io/badge/-F6FBF5-F6FBF5?style=flat-square) `#F6FBF5` | ![#070D0B](https://img.shields.io/badge/-070D0B-070D0B?style=flat-square) `#070D0B` |
| **Text**    | ![#181D1A](https://img.shields.io/badge/-181D1A-181D1A?style=flat-square) `#181D1A` | ![#DFE4DF](https://img.shields.io/badge/-DFE4DF-DFE4DF?style=flat-square) `#DFE4DF` |

Typography: **Outfit** for display/headlines, **Hanken Grotesk** for body copy, **Red Hat Mono** for metadata. All fonts are loaded with `next/font` for zero layout shift.

## 🔌 API Reference

### `GET /api/shop`

Returns the resolved shop payload as JSON. Cached with `s-maxage=60, stale-while-revalidate=300`.

```bash
curl "http://localhost:3000/api/shop?id=mintifystore.com"
```

```json
{
  "profile": {
    "name": "Bio Store",
    "domain": "mintifystore.com",
    "fullUrl": "https://mintifystore.com"
  },
  "socials": [],
  "channels": [
    {
      "id": "google-sheet-link-1",
      "icon": "coffee",
      "title": "EspressoCraft",
      "subtitle": "Home espresso tools & barista gear",
      "displayDomain": "espressocraft.site",
      "href": "https://espressocraft.site/",
      "actionType": "link"
    }
  ],
  "source": "google-sheet"
}
```

### `POST /api/contact`

Validated partnership and general inquiry endpoint.

```bash
curl -X POST "http://localhost:3000/api/contact" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ada Lovelace",
    "email": "ada@example.com",
    "topic": "Brand Partnership",
    "message": "Hello Bio team, we would love to collaborate on a product launch."
  }'
```

Allowed topics: `Brand Partnership`, `Affiliate Collaboration`, `Dropship Supply`, `General Inquiry`.

## 📈 SEO

- Per-shop `<title>`, description, keywords, and canonical URLs
- Open Graph and Twitter `summary_large_image` cards
- `Store` + `WebSite` JSON-LD structured data
- Auto-generated `/sitemap.xml` and `/robots.txt`
- Semantic HTML with accessible landmarks and heading order
- Responsive `themeColor` for light and dark browser chrome

Set `APP_URL` in production so canonical URLs, share links, and the sitemap point to the right domain.

## 📁 Project Structure

```text
bio/
├─ app/
│  ├─ page.tsx                # Home route — ?id= / ?gid= / host resolution
│  ├─ [shop]/page.tsx         # Clean slug route (e.g. /espressocraft.site)
│  ├─ api/
│  │  ├─ shop/route.ts        # JSON shop payload
│  │  └─ contact/route.ts     # Validated inquiry endpoint
│  ├─ layout.tsx              # Fonts, theme boot, global metadata
│  ├─ sitemap.ts              # /sitemap.xml
│  ├─ robots.ts               # /robots.txt
│  ├─ icon.svg                # App icon / favicon
│  └─ globals.css             # Tailwind v4 theme + Liquid Glass utilities
├─ components/
│  ├─ MintifyHubClient.tsx    # Profile hub composition
│  ├─ LiquidGlassHeader.tsx   # Glass header actions
│  ├─ ShoppingGuideCard.tsx   # In-app browser tip card
│  ├─ QrCodeModal.tsx         # QR generation, copy, download
│  ├─ ContactModal.tsx        # Partnership inquiry form
│  └─ BrandIcons.tsx          # 70+ SVG brand & niche icons
├─ lib/
│  ├─ google-sheets.ts        # Sheets loader, CSV parser, sanitizer
│  ├─ channel-platforms.ts    # Icon enums + URL → platform resolver
│  ├─ mintify-data.ts         # Types, defaults, fallback shop data
│  ├─ shop-seo.ts             # Metadata + JSON-LD builders
│  └─ utils.ts
├─ hooks/
│  └─ use-mobile.ts
├─ design/                    # Original design references
├─ public/                    # Static assets
├─ assets/                    # README banner + logo
└─ package.json
```

## 🚢 Deployment

### Vercel (recommended)

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Add `APP_URL`, `GOOGLE_SHEET_URL` (or `GOOGLE_SHEET_ID`), and `SHEET_CACHE_SECONDS`.
3. Deploy — Next.js is detected automatically.

### AI Studio / Cloud Run

The project ships with `output: 'standalone'` and can be opened directly in AI Studio. Configure secrets in the AI Studio panel, then deploy to Cloud Run.

```bash
# Production build
npm run build

# Run the standalone server
npm start
```

## 🧪 Scripts

| Command         | Description                                      |
| :-------------- | :----------------------------------------------- |
| `npm run dev`   | Start the development server on `localhost:3000` |
| `npm run build` | Create an optimized production build             |
| `npm start`     | Serve the production build                       |
| `npm run lint`  | Run ESLint across the project                    |
| `npm run clean` | Clean Next.js build artifacts                    |

## 🤝 Contributing

Contributions, bug reports, and feature ideas are welcome.

1. Fork the repository and create a branch from `main`.
2. Use clear, conventional commit messages (`feat:`, `fix:`, `style:`, `chore:`).
3. Run `npm run lint` before opening a pull request.
4. Open a PR describing the problem, the approach, and any screenshots.

If you're unsure where to start, open an issue — good first issues are tagged when available.

## 📬 Contact

- 🌐 Website: [mintifystore.com](https://mintifystore.com)
- ✉️ Email: [hello@mintifystore.com](mailto:hello@mintifystore.com)
- 🎛️ AI Studio: [Open the app](https://ai.studio/apps/1e010fae-b3f3-4fb1-a5d7-53f04ac76fa4)
- 🐛 Issues: [github.com/sonicific/bio/issues](https://github.com/sonicific/bio/issues)

## 📝 License

© 2026 Bio Store. All rights reserved.

This repository does not currently include an open-source license. For licensing or partnership questions, contact [hello@mintifystore.com](mailto:hello@mintifystore.com).

---

<p align="center">
  <sub>Built with Next.js, Tailwind CSS, and a lot of mint green. If this project helped you, consider giving it a ⭐.</sub>
</p>

<p align="center">
  <a href="#-table-of-contents">⬆ Back to top</a>
</p>
