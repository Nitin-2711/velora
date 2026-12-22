# Asset Replacement Checklist (Production Launch Gate)

Do not launch until every item below is replaced with owner-approved authentic Velora assets.

## Brand
- [ ] `public/images/brand/logo.svg` → official Velora by The Mark Chocolataria logo (preserve trademark; provide SVG + transparent PNG, light and dark variants).
- [ ] `src/app/icon.svg` → official brand favicon.
- [ ] `public/images/brand/og-cover.svg` → approved 1200×630 Open Graph image; ideally dynamic OG per featured item.

## Hero & editorial
- [ ] Hero image in `src/components/sections/Hero.tsx` → authentic, high-resolution chocolate/dessert photograph (≥ 1800px wide, AVIF/WebP via Next Image).
- [ ] Experience section images in `src/components/sections/Experience.tsx` → genuine café and dessert photography.
- [ ] Evening section image in `src/components/sections/EveningSection.tsx` → warm, genuine Velora evening photograph.
- [ ] Instagram showcase in `src/components/sections/InstagramSection.tsx` → approved @velora_bareilly posts (with permission) or official embed.
- [ ] Gallery images in `src/components/sections/GalleryGrid.tsx` → authentic Velora food/café/packaging photography.
- [ ] Experience page images in `src/app/experience/page.tsx`.

## Menu photography (11 files in `public/images/menu/`)
- [ ] classic chocolate mini pancakes — `mini-pancakes.svg`
- [ ] Dubai pistachio mini pancakes — `pistachio-pancakes.svg`
- [ ] Dubai kunafa chocolate brownie — `kunafa-brownie.svg`
- [ ] classic walnut chocolate brownie — `walnut-brownie.svg`
- [ ] Lotus Biscoff kunafa chocolate brownie — `biscoff-brownie.svg`
- [ ] Dubai pistachio cookie with ice cream — `pistachio-cookie.svg`
- [ ] Lotus Biscoff cookie with ice cream — `biscoff-cookie.svg`
- [ ] Cold Coco Chocolate — `cold-coco.svg`
- [ ] Cold Coffee — `cold-coffee.svg`
- [ ] Hot Chocolate — `hot-chocolate.svg`
- [ ] OG Velora Mojito — `mojito.svg`

Recommended avatar ratio: 4:5, 1000–1200px wide, sRGB AVIF/WebP, with descriptive alt text matching the actual dish.

## Verification
- [ ] Confirm every replaced image depicts the actual menu item.
- [ ] Verify `next/image` dimensions / fill containers still render without CLS on 320–1920px.
- [ ] Confirm no unrelated stock photo is presented as Velora's café interior or exterior.
