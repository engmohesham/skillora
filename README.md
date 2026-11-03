# Skillora — Online Academy & Course Platform Template

Skillora is a bilingual (Arabic RTL + English) template for online academies and course marketplaces, built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS 4** and **next-intl**. It ships a full learning flow — catalog, course pages, checkout, a student dashboard, a lesson player, certificates and an AI study assistant — plus 30+ pages and a UI kit.

Everything works out of the box with no back end: a small in-browser demo API answers every request with realistic data, so you can deploy the template as-is and connect your own API later without touching the pages.

Live demo: https://themes-skillora.vercel.app (deployed automatically from `main`)

---

## Highlights

- **Arabic first, English included**: real RTL layout (Arabic at `/`, English at `/en`), translated copy, localized dates and numbers.
- **Light & dark themes** with a circular View Transition, and tokens you can recolor from one block in `globals.css`.
- **Complete learning flow**: course catalog with filters, tracks, instructors, course pages with curriculum and reviews, checkout with coupons and 4 payment methods (card, wallet, Fawry, manual transfer with receipt upload), payment result page, lesson player with resume and progress, student dashboard, orders and invoices, certificates with a public verification page.
- **AI study assistant** chat widget (demo answers from the catalog; swap in any model).
- **Path Finder**: a 4-question quiz that recommends a track.
- **30+ pages**: home, courses, course details, tracks, instructors, instructor profile, blog, post, about, pricing, testimonials, teach with us, contact, FAQ, certificates, refund/privacy/terms, UI elements, login, register, forgot/reset password, dashboard (home, certificates, orders, settings), learn, checkout, payment result, coming soon, maintenance, 404.
- **SEO ready**: metadata per page, hreflang, sitemap, robots, JSON-LD (Organization, Course, FAQ, Article), Open Graph images.
- **Accessible**: keyboard-friendly menus and dialogs, focus styles, `prefers-reduced-motion` support.

## Requirements

- Node.js 20.9 or newer
- npm 10 (or pnpm / yarn)

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the build
```

Demo account (also shown on the login page): `student@skillora.dev` / `skillora123`. Coupons: `SAVE20`, `FREE100`.

## Project structure

```
messages/                 UI copy: ar.json and en.json (next-intl)
public/                   logo, icon, fonts, demo lesson video
src/app/[locale]/         every page (App Router)
src/components/           layout, home sections, course, checkout, learn, student, ui …
src/data/demo/            catalog.json (courses, instructors, posts, reviews) + settings.js
src/data/home*.js         landing page content (Arabic + English overrides)
src/lib/api.js            api() — the single entry point for client data
src/lib/demo.js           the in-browser demo back end
src/lib/catalog.js        catalog reads for server components
src/lib/site.js           site name, URL, navigation, Pages menu
```

## Customising

- **Brand colors**: `--brand` and `--brand-2` in `src/app/globals.css` (RGB triplets).
- **Logo**: `src/components/ui/Logo.jsx`, `public/icon.svg`, `public/logo.png`.
- **Site name & URL**: `src/lib/site.js` and `NEXT_PUBLIC_SITE_URL`.
- **Copy**: `messages/ar.json`, `messages/en.json`.
- **Courses, instructors, posts**: `src/data/demo/catalog.json`.
- **Demo account, coupons, payment methods, lesson video**: `src/data/demo/settings.js`.

## Connecting your own back end

All client requests go through `api(path, { method, body })` in `src/lib/api.js`, and server pages read the catalog through `src/lib/catalog.js`. Replace those two with real `fetch` calls; the expected request and response shapes for every endpoint are listed in `documentation/index.html` → *Connect your API*.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata, sitemap and JSON-LD |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 ID (loads only after cookie consent) |

## Documentation

Open `documentation/index.html` in a browser for the full guide.

## Credits

- Fonts: Cairo and JetBrains Mono (SIL Open Font License), self-hosted.
- Icons: Lucide (ISC).
- All names, reviews and course content are fictional demo data.

## License

Licensed per the Orva license you purchased (Regular or Extended). See https://orvabrand.com/licenses.
