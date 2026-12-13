import { SITE } from "@/lib/site";

const GA_ID = SITE.gaMeasurementId;

/**
 * Google Analytics 4 (gtag.js).
 *
 * Renders nothing until a measurement ID is set in `src/lib/site.ts`.
 * These are plain script tags rendered in the root layout's <head>, so the
 * tags exist in the static HTML — the old-school placement that Google Search
 * Console's "Google Analytics" ownership check looks for.
 */
export default function GoogleAnalytics() {
  if (!/^G-[A-Z0-9]{4,}$/.test(GA_ID)) return null;

  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
        }}
      />
    </>
  );
}
