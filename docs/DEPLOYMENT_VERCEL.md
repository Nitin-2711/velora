# Vercel Deployment Guide

1. Push the project to a Git repository (GitHub / GitLab / Bitbucket).
2. In Vercel, choose **Add New → Project** and import the repository.
   - Framework Preset: Next.js (auto-detected)
   - Build Command: `npm run build`
   - Output Directory: leave default (`.next`)
   - Install Command: `npm install`
3. Add environment variable in Vercel **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` = the final production domain (e.g. `https://velorabareilly.com`).
   - Also update `siteConfig.url` in `src/config/site.ts` to the same canonical domain.
4. Deploy. Verify all routes, `sitemap.xml`, `robots.txt`, Open Graph tags, and structured data on the live domain.
5. Point the custom domain in Vercel **Settings → Domains** and ensure HTTPS is active.
6. Re-run `sitemap.ts` output check: every URL must use the final domain (not the placeholder).
7. Only after the domain is confirmed, generate the print QR menu card (see `docs/QR_MENU_GUIDE.md`).

## Pre-launch gate
- [ ] Authentic Velora photography and official logo installed (`docs/ASSET_REPLACEMENT_CHECKLIST.md`).
- [ ] Menu details and dine-in prices confirmed by owner.
- [ ] Address / landmark confirmed (see `docs/VERIFICATION_LOG.md` discrepancy note).
- [ ] Holiday hours / special timings configured if needed.
- [ ] WhatsApp number and `src/config/contact.whatsapp` set only if confirmed.
- [ ] Privacy policy legal review.
- [ ] Analytics enabled only with appropriate consent configuration.
