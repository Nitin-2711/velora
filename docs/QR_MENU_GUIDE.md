# QR Menu Marketing

A QR code is **intentionally not generated yet** because no final production domain has been confirmed. Do not print a QR code pointing to `localhost` or an unconfirmed preview URL.

## Once the production domain is confirmed

1. Set `siteConfig.url` in `src/config/site.ts` and `NEXT_PUBLIC_SITE_URL` in Vercel.
2. Generate a QR code for `https://<final-domain>/menu?utm_source=qr&utm_medium=print&utm_campaign=in_cafe_menu`.
3. Design a print-friendly branded card using the official logo, a short line ("Scan for the Velora menu"), the café address, and Swiggy ordering information.
4. Print at ≥ 3 cm × 3 cm with quiet zone margins, test on multiple phones, and place at the counter / tables only with owner approval.
5. Track `qr_menu_visit` via UTM parameters in analytics once analytics is configured.

## UTM conventions
- Instagram: `?utm_source=instagram&utm_medium=social&utm_campaign=profile_link`
- QR menu: `?utm_source=qr&utm_medium=print&utm_campaign=in_cafe_menu`
- Google Business Profile: `?utm_source=google&utm_medium=organic&utm_campaign=gbp_website`
