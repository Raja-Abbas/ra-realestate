import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { CONTACT_FAQS, HOME_FAQS, URDU_FAQS } from "@/lib/faqs";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Property FAQs | Abbottabad & Mansehra",
  description:
    "Answers to common questions about buying and selling property in Abbottabad, Mansehra and Qalandarabad: fees, site visits, documents, overseas buyers and listings.",
  keywords: [
    "property FAQ Abbottabad",
    "real estate questions Abbottabad",
    "property dealer questions",
    "estate agent FAQ Pakistan",
    "buying property questions Abbottabad",
    "selling property questions Abbottabad",
    "property fees Abbottabad",
    "property commission Abbottabad",
    "property site visit questions",
    "property documents questions",
    "overseas Pakistani property questions",
    "property listing questions",
    "property valuation questions",
    "property legal questions Pakistan",
    "property buying process Abbottabad",
    "property selling process Abbottabad",
    "do I need a lawyer to buy property Pakistan",
    "how to verify property documents",
    "property dealer commission Pakistan",
    "RA Estate Agent FAQs",
    "Abbottabad property help",
    "Mansehra property help",
    "Qalandarabad property help",
    "property consultation questions",
    "property agent questions Abbottabad",
    "first time buyer questions Pakistan",
    "land buying questions Pakistan",
    "house buying questions Pakistan",
    "commercial property questions Abbottabad",
  ],
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "Property FAQs | Abbottabad & Mansehra",
    description:
      "Common questions about buying, selling, fees, site visits, documents and overseas purchases.",
    url: "/faq",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RA Estate Agent - property consultancy in Abbottabad, Mansehra and Qalandarabad" }],
  },
};

const processFaqs = [
  {
    q: "How do I start a property search with you?",
    a: "Send a WhatsApp message with your preferred area, property type, approximate size, budget range and timeline. If you are unsure, we can start with a short conversation and narrow it down together.",
  },
  {
    q: "Can you show me properties the same day?",
    a: "Sometimes, subject to the seller's availability and travel time. For properties in Abbottabad we can often arrange a visit at short notice. Share your preferred day and time.",
  },
  {
    q: "Do you help sellers as well as buyers?",
    a: "Yes. For sellers, we discuss the asking price and presentation, share the property with relevant buyers, screen enquiries and coordinate viewings.",
  },
  {
    q: "Do you handle commercial property?",
    a: "Yes. We handle commercial plots, shops, plazas and office spaces, alongside residential plots, houses and villas. Tell us the intended business use so we focus on suitable options.",
  },
];

const trustFaqs = [
  {
    q: "Why are there no property listings with photos on this website?",
    a: "Because we do not want to publish unverified or outdated listings. Current opportunities are shared on request, with the details the seller has authorised us to share. The illustrations on this site are not photographs of specific properties for sale.",
  },
  {
    q: "Can you guarantee a property is dispute-free?",
    a: "No. We help you request documents and ask the right questions, but only the relevant government offices and your legal advisor can confirm title and encumbrances. Always complete independent due diligence.",
  },
  {
    q: "Is the valuation on this site official?",
    a: "No. We provide informal market guidance for buying and selling discussions. A bank, court or legal matter usually requires a valuation from a qualified valuer or approved firm.",
  },
  {
    q: "How do you handle my personal information?",
    a: "The website forms do not store your details. They prepare a WhatsApp message on your device. See the privacy page for more detail.",
  },
];

export default function FaqPage() {
  const allFaqs = [...HOME_FAQS, ...processFaqs, ...CONTACT_FAQS, ...trustFaqs];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: "Property FAQs | RA Estate Agent Abbottabad & Mansehra", description: "Common questions about buying, selling, plots, houses, site visits, documents and overseas property enquiries in Abbottabad, Mansehra and Qalandarabad.", path: "/faq" }),
          faqSchema(allFaqs),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "FAQ", href: "/faq" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="FAQs"
        title="Questions about buying and selling property"
        intro={[
          "Straight answers about how we work, what we charge, how site visits are arranged and what we can and cannot verify.",
          "If your question is not here, send it on WhatsApp. A short question is enough.",
        ]}
        image="/images/consultation-documents.svg"
        imageAlt="Illustration of property documents, keys and a site plan"
        secondaryHref="/contact"
        secondaryLabel="Contact us"
        note="Updated December 2026."
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
        <Breadcrumbs items={[{ name: "FAQ", href: "/faq" }]} />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div className="space-y-10">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Buying, selling and areas</h2>
            <FaqAccordion faqs={HOME_FAQS} className="mt-4" />
          </section>
          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Process and property types</h2>
            <FaqAccordion faqs={processFaqs} className="mt-4" />
          </section>
          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Contact and appointments</h2>
            <FaqAccordion faqs={CONTACT_FAQS} className="mt-4" />
          </section>
          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Trust and verification</h2>
            <FaqAccordion faqs={trustFaqs} className="mt-4" />
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24">
          <div className="surface-card p-6">
            <p className="eyebrow">Still unsure?</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900">Ask us directly</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Message us with the property type and area. We will answer the question and, if needed, arrange a
              visit.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-cream-50 transition hover:bg-brand-800"
            >
              Contact page
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="surface-card p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Popular pages</p>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/services/buy-property", label: "Buying property" },
                { href: "/services/sell-property", label: "Selling property" },
                { href: "/services/documentation-support", label: "Documentation support" },
                { href: "/areas/abbottabad", label: "Property in Abbottabad" },
                { href: "/areas/mansehra", label: "Property in Mansehra" },
                { href: "/areas/qalandarabad", label: "Property in Qalandarabad" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between rounded-xl border border-line bg-cream-50 px-3.5 py-2.5 text-sm font-semibold text-brand-800 transition hover:border-brand-300 hover:bg-white"
                  >
                    {item.label}
                    <ArrowRightIcon className="h-4 w-4 text-brand-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">??? ?????? (Urdu / English)</h2>
        <p className="mt-2 text-sm text-ink-500">?? ???? ?? ??????? ??? ???? ??? ?? ???? ???? You can message us in Urdu or English.</p>
        <FaqAccordion faqs={URDU_FAQS} className="mt-5" />
      </section>

      <CtaBand />
    </>
  );
}
