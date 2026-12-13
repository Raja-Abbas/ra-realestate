import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { GUIDES } from "@/lib/guides";
import { ArrowRightIcon, ClockIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Property Guides for Abbottabad & Mansehra",
  description:
    "Practical property guides for Abbottabad and Mansehra: buying a plot, verifying documents, plot vs house, commercial property, overseas purchases and valuation factors.",
  keywords: [
    "property guide Abbottabad",
    "property buying guide Pakistan",
    "plot buying guide Abbottabad",
    "property documents guide Pakistan",
    "property verification guide",
    "how to buy property in Abbottabad",
    "how to sell property in Abbottabad",
    "property investment guide Abbottabad",
    "plot vs house investment",
    "commercial property buying guide",
    "overseas Pakistani property guide",
    "property valuation factors",
    "property tips Abbottabad",
    "real estate advice Abbottabad",
    "property dealer advice Abbottabad",
    "property buying checklist Pakistan",
    "property documents checklist Pakistan",
    "fard mutation registry guide",
    "property site visit checklist",
    "house buying tips Abbottabad",
    "plot buying tips Abbottabad",
    "property investment tips Pakistan",
    "real estate guide Mansehra",
    "property guide Khyber Pakhtunkhwa",
    "first time buyer property Pakistan",
    "property market guide Abbottabad",
    "property negotiation tips",
    "overseas property purchase Pakistan",
    "buy property from abroad guide",
    "property due diligence guide",
    "land buying guide Pakistan",
    "real estate education Abbottabad",
  ],
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Property Guides for Abbottabad & Mansehra | RA Estate Agent",
    description:
      "Plain-language guides on plots, documents, valuation, commercial property and buying from abroad.",
    url: "/guides",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RA Estate Agent - property consultancy in Abbottabad, Mansehra and Qalandarabad" }],
  },
};

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Guides", href: "/guides" },
          ]),
          faqSchema([
            {
              q: "Are these guides specific to Abbottabad?",
              a: "They are written for buyers and sellers in Abbottabad, Mansehra and Qalandarabad, with general information that also applies elsewhere in Pakistan. Local procedures can change, so verify current requirements with the relevant office.",
            },
            {
              q: "Do the guides replace legal advice?",
              a: "No. They are general information to help you ask better questions. A qualified lawyer should review your specific transaction and documents.",
            },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Guides"
        title="Property guides written for real decisions"
        intro={[
          "These guides focus on the questions that come up in actual transactions: access roads, boundaries, fard and mutation records, construction quality, valuation factors and buying from abroad.",
          "They are general information, not legal advice. Use them to prepare better questions for your lawyer and the relevant offices.",
        ]}
        image="/images/hero-property.svg"
        imageAlt="Illustration of a modern house on a green hillside"
        secondaryHref="/faq"
        secondaryLabel="Read FAQs"
        note="Updated December 2026."
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
        <Breadcrumbs items={[{ name: "Guides", href: "/guides" }]} />
      </div>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="surface-card surface-card-hover group flex flex-col overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={guide.image} alt={guide.imageAlt} className="aspect-[16/9] w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">
                  {guide.category}
                  <span className="text-ink-400">·</span>
                  <ClockIcon className="h-3 w-3" />
                  {guide.readTime}
                </p>
                <h2 className="mt-2 font-serif text-xl font-semibold leading-snug text-brand-900">{guide.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{guide.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                  Read guide
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand
        title="Have a specific property question?"
        text="Send it on WhatsApp. If it is a document or legal point, we will tell you to confirm with the relevant office or a lawyer rather than guess."
      />
    </>
  );
}
