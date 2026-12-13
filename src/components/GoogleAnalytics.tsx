import Script from "next/script";
import { SITE } from "@/lib/site";

const GA_ID = SITE.gaMeasurementId;

/**
 * Google Analytics 4 (gtag.js).
 *
 * Renders nothing until `SITE.gaMeasurementId` in `src/lib/site.ts` is set.
 * Loaded with next/script so the tags never clash with React hydration.
 */
export default function GoogleAnalytics() {
  if (!/^G-[A-Z0-9]{4,}$/.test(GA_ID)) return null;

  return (
    <>
      <Script
        id="ga4-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
