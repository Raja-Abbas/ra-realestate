import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ChatWidget from "@/components/ChatWidget";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/GoogleTagManager";
import JsonLd from "@/components/JsonLd";
import { realEstateAgentSchema, websiteSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#0f3d2e",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "RA Estate Agent | Property in Abbottabad, Mansehra & Qalandarabad",
    template: "%s | RA Estate Agent",
  },
  description: SITE.description,
  applicationName: SITE.name,
  category: "Real estate",
  keywords: [
    "RA Estate Agent",
    "estate agent Abbottabad",
    "real estate agent Abbottabad",
    "property dealer Abbottabad",
    "property consultant Abbottabad",
    "property for sale in Abbottabad",
    "plots for sale in Abbottabad",
    "houses for sale in Abbottabad",
    "commercial property Abbottabad",
    "land for sale Abbottabad",
    "property for sale in Mansehra",
    "plots for sale in Mansehra",
    "houses for sale in Mansehra",
    "agricultural land Mansehra",
    "property in Qalandarabad",
    "plots for sale in Qalandarabad",
    "property in Abbottabad Tehsil",
    "property in Mirpur Abbottabad",
    "property in Jhangi Syedan",
    "property in Kaghan Colony Abbottabad",
    "buy property Abbottabad",
    "sell property Abbottabad",
    "buy plot Abbottabad",
    "sell plot Abbottabad",
    "property site visit Abbottabad",
    "property valuation Abbottabad",
    "property documents Abbottabad",
    "5 marla plot Abbottabad",
    "10 marla plot Abbottabad",
    "1 kanal plot Abbottabad",
    "residential plot Abbottabad",
    "commercial plot Abbottabad",
    "villa for sale Abbottabad",
    "property investment Abbottabad",
    "overseas Pakistani property Abbottabad",
    "real estate Abbottabad KPK",
    "property dealer Mansehra",
    "real estate agent Mansehra",
    "property in Abbottabad Pakistan",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  verification: {
    google: "63Sl9ZgPb0sqPgw74dph6U8MaWrYhhuG6ZG_YjTmpjs",
    other: {
      "msvalidate.01": "4C2CD9AF59F12236091C7439047445DE",
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE.url,
    siteName: SITE.name,
    title: "RA Estate Agent | Property in Abbottabad, Mansehra & Qalandarabad",
    description: SITE.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RA Estate Agent — property guidance in Abbottabad, Mansehra and Qalandarabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RA Estate Agent | Property in Abbottabad, Mansehra & Qalandarabad",
    description: SITE.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  formatDetection: {
    telephone: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PK" className={`${manrope.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-cream-50">
        <GoogleTagManagerNoScript />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-800 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-cream-50"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="h-16 md:hidden" aria-hidden />
        <MobileCta />
        <FloatingWhatsApp />
        <ChatWidget />
        <JsonLd data={[realEstateAgentSchema(), websiteSchema()]} />
        <GoogleTagManager />
      </body>
    </html>
  );
}
