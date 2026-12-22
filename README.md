# VELORA By The Mark Chocolataria — Bareilly

Production-ready Next.js (App Router) website for **VELORA By The Mark Chocolataria**, 74-A, Model Town, Near Sabji Mandi, Bareilly, Uttar Pradesh 243005, India.

## Stack

Next.js 16 · React 19 · TypeScript (strict) · Tailwind CSS 4 · Motion for React · Lucide · Zod · Playwright · ESLint · Prettier

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript strict check |
| `npm run test` | Data/config Zod unit tests |
| `npm run test:e2e` | Playwright end-to-end tests (mobile + desktop) |
| `npm run format` | Prettier |

## Design & motion

The visual direction is a dark-chocolate-and-champagne luxury atelier: obsidian/espresso and warm ivory surfaces, champagne-gold hairlines and frames, editorial serif display typography, and layered photography. Motion is CSS-driven (`src/app/globals.css`, `src/components/motion/RevealController.tsx`) with a single IntersectionObserver and reduced-motion support, so no animation library is loaded on the critical path. `motion` remains installed for future interactive enhancements.

The hero adds lightweight interactive polish via `src/components/motion/HeroMotion.tsx` (rAF-throttled scroll parallax and cursor-following gold glow) and `src/components/sections/HeroSpotlight.tsx` (auto-cycling, keyboard-accessible editorial spotlight with 3D tilt and sheen). Root `loading.tsx` is intentionally absent: a root Suspense boundary made the footer paint before the streamed page content, causing CLS ~0.3–0.4. All routes are prerendered, so transitions are instant without a root fallback.

## Architecture

- `src/config/site.ts` — single source of truth for business name, address, phone, hours, social, maps, and ordering links.
- `src/config/campaigns.ts` — owner-approved marketing banners (empty by default).
- `src/data/menu.ts` — typed central menu dataset with price type, source URL, verification status, dietary/allergen info and craving tags.
- `src/lib/schemas.ts` — Zod schemas used by `npm run test`.
- `src/lib/analytics.ts` — event stubs (disabled until configured).
- `src/app/` — App Router pages, sitemap, robots, metadata, loading/error states, 404.
- `src/components/` — layout, sections, menu browser, motion, UI primitives.

## Important authenticity notes

- **Images**:_menu item SVGs are clearly labelled temporary placeholders. Representative Unsplash dessert/café photography is used for editorial sections and is *not* represented as actual Velora photography. Replace every placeholder with authentic, owner-approved Velora images before launch. See `docs/ASSET_REPLACEMENT_CHECKLIST.md`.
- **Logo**: `public/images/brand/logo.svg` is an interim wordmark, not the official trademarked logo. Replace with the approved brand asset.
- **Prices**: Publicly listed delivery prices from Swiggy; they are not confirmed dine-in prices. The site states this clearly.
- **Reviews**: No fabricated ratings or testimonials. Only a link to the Google listing is shown.
- **WhatsApp / Offers**: Disabled until confirmed by the owner.
- **QR code**: Not generated because the production domain is unconfirmed. See `docs/QR_MENU_GUIDE.md`.
- **Canonical URL**: `siteConfig.url` is a placeholder Vercel URL. Set `NEXT_PUBLIC_SITE_URL` and update `src/config/site.ts` once the domain is confirmed.

## Documentation

- `docs/DEPLOYMENT_VERCEL.md`
- `docs/MENU_UPDATE_GUIDE.md`
- `docs/ASSET_REPLACEMENT_CHECKLIST.md`
- `docs/LOCAL_SEO_GUIDE.md`
- `docs/QR_MENU_GUIDE.md`
- `docs/VERIFICATION_LOG.md`
