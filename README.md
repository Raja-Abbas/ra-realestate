# RA Estate Agent

Marketing and lead-generation website for **RA Estate Agent**, a property consultancy serving Abbottabad, Mansehra and Qalandarabad.

- Live site: https://ra-realestate.netlify.app
- Business phone / WhatsApp: 0316 0539959
- Hours: 24 hours, 7 days a week (messages at any time; replies as soon as possible)
- No walk-in office. Site visits and meetings are by appointment only.

## What this site is

This is a truthful lead-generation site, not a listings portal.

- No invented property listings, prices, reviews or rankings.
- All enquiry forms build a prepared WhatsApp message in the browser. Nothing is stored in a database.
- Images are original illustrations, not photographs of properties for sale.
- Current opportunities are shared on request, with details the seller has authorised.

## Stack

- Next.js 16 (App Router, static export: `output: "export"`)
- React 19, TypeScript, Tailwind CSS 4
- Fonts via `next/font` (Manrope + Fraunces)
- JSON-LD schema: `RealEstateAgent`, `WebSite`, `BreadcrumbList`, `FAQPage`, `Service`, `Place`, `Article`
- Sitemap and robots are generated at build time (`src/app/sitemap.ts`, `src/app/robots.ts`)
- Google Analytics 4 (`G-M39EH7WX8K`, set in `src/lib/site.ts`) is injected into the static `<head>` of every exported page by `scripts/inject-ga.mjs` during postbuild, so the gtag snippet is present in the served HTML (required for Search Console's GA ownership check). No React component loads it at runtime.
- Google Tag Manager is available in `src/components/GoogleTagManager.tsx` but disabled (`SITE.gtmContainerId` is empty). Do not run a GA4 tag inside GTM for the same stream, or page views will be counted twice.

## Commands

Run from this folder (`ra-realestate/`):

```bash
npm install
npm run dev                  # local development
npx tsc --noEmit             # type check
npm run build                # encoding check + static export + built-output encoding check
```

`npm run build` writes the static site to `out/`.

## Structure

```
src/app/                     routes (home, services, areas, guides, about, contact, faq, ...)
src/components/              header, footer, lead form, FAQ accordion, JSON-LD, CTA band
src/lib/site.ts              business facts, phone/WhatsApp helpers, nav
src/lib/services.ts          8 service pages with copy, keywords, FAQs, steps
src/lib/areas.ts             8 area pages with SEO copy, keywords, FAQs
src/lib/guides.ts            6 long-form property guides
src/lib/faqs.ts              shared FAQ sets
src/lib/schema.ts            JSON-LD builders
scripts/check-encoding.mjs   mojibake guard for source and built HTML
scripts/inject-ga.mjs        injects GA4 gtag snippet into out/*.html (for Search Console verification)
scripts/indexnow.mjs         submits built sitemap URLs to IndexNow (Bing/Yandex)
public/images/*.svg          original branded illustrations
```

## Deploy (Netlify)

`netlify.toml` publishes `out/` with Node 22.

- Netlify project: **ra-realestate** (`f0ab5322-29fe-44a5-b97b-234877585658`)
- Live URL: https://ra-realestate.netlify.app
- Pushing to `master` on GitHub triggers a production build automatically (GitHub webhook → Netlify build hook), and Netlify builds the same commit from the repo.
- Manual deploy: `npm run build`, then `npx netlify deploy --prod --dir out`.

After deploy:

1. Confirm https://ra-realestate.netlify.app loads and `/sitemap.xml` lists all 31 URLs.
2. Submit the sitemap in Google Search Console and Bing Webmaster Tools.
3. Keep the business name, phone and hours identical on Google Business Profile, WhatsApp Business and this site.
