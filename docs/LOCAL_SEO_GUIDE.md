# Local SEO & Google Business Setup Guide

## Implemented in this codebase
- Unique titles, descriptions, canonical URLs, and Open Graph metadata on every route.
- Semantic HTML, logical heading hierarchy, breadcrumb-friendly internal linking.
- Indexable server-rendered menu pages (11 static item pages + `/menu`).
- `sitemap.xml` and `robots.txt` generated from `src/app/sitemap.ts` and `src/app/robots.ts`.
- `DessertShop` (LocalBusiness subtype) JSON-LD with address, hours, phone, menu URL, sameAs profiles. **No AggregateRating or review markup.**
- `MenuItem` schema on individual item pages.
- Consistent NAP (name, address, phone) across layout, footer, contact page, and structured data.
- Natural target phrases: Velora Bareilly, dessert cafe in Bareilly, chocolate desserts in Bareilly, Dubai Kunafa in Bareilly, mini pancakes in Bareilly, coffee in Model Town Bareilly, dessert shop in Model Town Bareilly.

## Google Business Profile (GBP) setup
1. Claim or create the Velora by The Mark Chocolataria listing using Place ID `ChIJI_AzWIsHoDkR7V11vYMAeQM`.
2. Confirm exact address (74-A, Model Town, Near Sabji Mandi, Bareilly 243005) — Instagram bio mentions "Rampur Garden (5-12)", so resolve this discrepancy before publishing.
3. Set hours: 12:00 PM – 12:00 AM daily; add special holiday hours when applicable.
4. Add phone `+91 70600 44611`, website URL (final domain), and Instagram profile.
5. Upload authentic exterior, interior, food, and logo photos.
6. Add the menu URL with UTM tracking: `https://<domain>/menu?utm_source=google&utm_medium=organic&utm_campaign=gbp_menu`.
7. Respond to real customer reviews genuinely; never purchase or fabricate reviews.

## Google Search Console (GSC)
1. Add the final domain as a Property (Domain property recommended).
2. Verify via DNS TXT record or HTML file in `public/`.
3. Submit `https://<domain>/sitemap.xml`.
4. Request indexing for `/`, `/menu`, and `/contact`.
5. Monitor **Pages** (indexing / canonical issues), **Core Web Vitals**, and **Queries** after launch.

## Expectations
Technical SEO improves discoverability, crawlability, and clarity — it **does not guarantee first-page rankings**. Rankings depend on GBP accuracy, genuine reviews, local relevance, content quality, and competition.
