# Verification Log — Velora Bareilly

Date: 2026-05-01 (research pass)

## Verified / public reference facts used

| Field | Value | Source |
|---|---|---|
| Business name | VELORA By The Mark Chocolataria | Instagram `@velora_bareilly`, prompt reference |
| Phone | +91 70600 44611 | Prompt reference, restaurant-guru listing |
| Address | 74-A, Model Town, Bareilly, UP 243005; Near Sabji Mandi | Prompt reference |
| Hours | 12:00 PM – 12:00 AM, Mon–Sun | Prompt reference, restaurant-guru listing |
| Instagram | https://www.instagram.com/velora_bareilly/ | Instagram profile |
| Swiggy | https://www.swiggy.com/city/bareilly/the-mark-chocolataria-dd-puram-rest1385038 | Prompt reference |
| Google Maps Place ID | ChIJI_AzWIsHoDkR7V11vYMAeQM | Prompt reference |
| Established | 2019 | Instagram bio ("Estd 2019") |
| Menu items & prices | 11 listed items (see `src/data/menu.ts`) | Publicly listed delivery menu; `priceType: "listed-delivery"` |

Instagram profile bio: "7 Days Open, Bareilly's Most loved Dessert Spot. Estd 2019. 📍Rampur Garden (5-12)". Note the address discrepancy with 74-A Model Town; owner confirmation is required.

## Browser-extension hydration warning

The local browser had an extension (`chrome-extension://kiilhncajadbgbmdbdcopdpnmdhlbdle`) injecting `crxlauncher` and `crxlauncher-bridged` attributes onto `<html>` before React hydrated, producing a hydration mismatch warning that blamed `RootLayout`. `suppressHydrationWarning` is set on `<html>` in `src/app/layout.tsx` so third-party attribute injection does not break hydration. Verified with simulated extension attributes on `/`, `/menu`, `/menu/[slug]`, and `/contact` in both dev and production: 0 console errors/warnings.

## Deliberately excluded / pending confirmation

- Dine-in prices (delivery prices are labelled as such).
- WhatsApp number (not confirmed).
- Official logo file & brand photography (not publicly licensed for reuse).
- Customer reviews, ratings, written testimonials, or AggregateRating schema (no compliant verified integration).
- Offers, discounts, combos, loyalty programs, seating capacity, event facilities, parking, Wi-Fi, payment methods, air-conditioning, and holiday hours.
- Remaining menu items not present in the public delivery listing.
- Verified latitude/longitude (approximate Model Town coordinates used for schema).
- Zomato URL for the Velora Model Town outlet (other results refer to different businesses).

## Disambiguation

The following are **different businesses** and were excluded:
- The Mark Chocolataria (E-31 Model Town, homemade chocolate shop; phone 8755244040 / 9219708767).
- Velora Dehradun (`dinevelora.com`).
- Velora Cafe, Subhash Nagar Colony, Bareilly (phone +91 7983560176).
- Velora in Aligarh, Noida, Pune.
