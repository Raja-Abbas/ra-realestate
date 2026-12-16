import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { AREAS } from "@/lib/areas";
import { ArrowRightIcon, CheckIcon, CompassIcon, ShieldIcon, WhatsAppIcon } from "@/components/icons";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Buyer Requirements | Abbottabad Property",
  description:
    "Looking for property in Abbottabad, Mansehra or Qalandarabad? Share your budget, preferred area and property type with RA Estate Agent so we can shortlist realistic options.",
  keywords: [
    "buyer requirements Abbottabad",
    "property buyer registration Abbottabad",
    "looking for property Abbottabad",
    "looking for plot Abbottabad",
    "looking for house Abbottabad",
    "looking for land Abbottabad",
    "property search Abbottabad",
    "property shortlist Abbottabad",
    "buy property in Abbottabad",
    "buy plot in Abbottabad",
    "buy house in Abbottabad",
    "buy villa Abbottabad",
    "buy commercial property Abbottabad",
    "buy plot in Abbottabad contact number",
    "buy house in Abbottabad WhatsApp",
    "plot buyer Abbottabad Mansehra",
    "buy commercial building Abbottabad",
    "overseas Pakistani buy property Abbottabad",
    "buy plot near Ayub Medical Complex Abbottabad",
    "buy land in Mirpur Abbottabad",
    "property wanted Abbottabad",
    "looking for plot in Abbottabad",
    "buy 5 marla plot Abbottabad",
    "buy 10 marla plot Abbottabad",
    "buy 1 kanal plot Abbottabad",
    "buy property from Saudi Arabia Pakistan Abbottabad",
    "buy property from UAE Abbottabad",
    "UK overseas Pakistani property Abbottabad",
    "house wanted Mansehra",
    "plot wanted Qalandarabad",
    "contact property dealer Abbottabad buyer",
    "find property in Abbottabad fast",
    "property in Mansehra for sale",
    "buy plot Mansehra",
    "buy house Mansehra",
    "buy property Qalandarabad",
    "buy plot Qalandarabad",
    "property budget Abbottabad",
    "property for first time buyer Abbottabad",
    "property for family Abbottabad",
    "property for investment Abbottabad",
    "overseas Pakistani buyer Abbottabad",
    "remote property viewing Abbottabad",
    "property site visit request",
    "property dealer buyer list Abbottabad",
    "real estate agent buyer requirements",
    "5 marla plot requirement Abbottabad",
    "10 marla plot requirement Abbottabad",
    "1 kanal plot requirement Abbottabad",
    "property search Mansehra",
    "property search Qalandarabad",
    "residential property requirement Abbottabad",
    "commercial property requirement Abbottabad",
  ],
  alternates: { canonical: "/buyer-requirements" },
  openGraph: {
    title: "Share Your Buyer Requirements | RA Estate Agent",
    description:
      "Tell us your area, property type and budget so we can shortlist realistic options in Abbottabad, Mansehra and Qalandarabad.",
    url: "/buyer-requirements",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RA Estate Agent - property consultancy in Abbottabad, Mansehra and Qalandarabad" }],
  },
};

const buyerFaqs = [
  {
    q: "What should I include in my buyer requirement?",
    a: "The area you prefer, property type, approximate size, budget range, timeline and whether you are buying for family use or investment. If you are flexible on area or size, tell us — it widens the options.",
  },
  {
    q: "Is there a charge to share a requirement?",
    a: "Sharing a requirement is free. Any commission or service charge for our work is explained clearly before you engage us.",
  },
  {
    q: "How quickly will I hear about suitable properties?",
    a: "It depends on availability. If something matches, we will share it as soon as we can. If nothing fits your budget right now, we will tell you rather than send irrelevant listings.",
  },
  {
    q: "Can I buy from another city or abroad?",
    a: "Yes. We can share photos and arrange a live video walkthrough, then coordinate a physical visit through you or a trusted representative. Keep legal verification independent.",
  },
  {
    q: "Do you only show properties you control?",
    a: "We work with owners, sellers and local contacts. If we do not have a direct match, we can still help you understand the market and coordinate with sellers who have suitable properties.",
  },
];

export default function BuyerRequirementsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: "Buyer Requirements | Find Property in Abbottabad, Mansehra & Qalandarabad", description: "Share your property requirement with RA Estate Agent. We help buyers find plots, houses, villas and commercial property with site visits and document guidance.", path: "/buyer-requirements" }),
          faqSchema(buyerFaqs),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Buyer requirements", href: "/buyer-requirements" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Buyer requirement matching",
            serviceType: "Real estate buyer representation",
            provider: { "@id": "https://ra-realestate.netlify.app/#organization" },
            areaServed: AREAS.map((area) => ({ "@type": "Place", name: area.name })),
            url: "https://ra-realestate.netlify.app/buyer-requirements",
            description:
              "Buyer requirement matching for plots, houses and commercial property in Abbottabad, Mansehra and Qalandarabad.",
          },
        ]}
      />

      <section className="border-b border-line bg-cream-100">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <Breadcrumbs items={[{ name: "Buyer requirements", href: "/buyer-requirements" }]} />
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="eyebrow">For buyers</p>
              <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-900 sm:text-5xl">
                Tell us what you are looking for
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-500">
                A clear requirement saves everyone time. Share your budget, area and property type, and we will
                shortlist options that genuinely fit — or tell you honestly if the budget is not realistic in
                that area.
              </p>
              <ul className="mt-6 grid gap-2.5 text-sm text-ink-700 sm:grid-cols-2">
                {[
                  "Shortlist based on your budget",
                  "Site visits arranged by appointment",
                  "Live video walkthrough for remote buyers",
                  "Access and boundary checks",
                  "Document checklist before payment",
                  "No fake listings or invented prices",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={waLink("Assalam o Alaikum RA Estate Agent! I am looking for property. Here is my requirement:")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Prefer to just message us?
              </a>
            </div>

            <LeadForm
              heading="Your buyer requirement"
              intro="This opens WhatsApp with a prepared message. Add any extra details in the chat."
              defaultIntent="Buy"
              context="Buyer requirements page"
              submitLabel="Send my requirement"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="surface-card p-6">
            <div className="flex items-center gap-2">
              <CompassIcon className="h-5 w-5 text-brand-600" />
              <h2 className="font-serif text-2xl font-semibold text-brand-900">What makes a useful requirement</h2>
            </div>
            <ol className="mt-4 space-y-3">
              {[
                {
                  title: "Area and purpose",
                  text: "Where you want to live or invest, and whether the property is for family use, rental or long-term holding.",
                },
                {
                  title: "Property type and size",
                  text: "Plot, house, villa, commercial unit or land — plus the size range you are considering.",
                },
                {
                  title: "Budget and timeline",
                  text: "A realistic range and when you want to complete. If you are flexible, say so.",
                },
                {
                  title: "Non-negotiables",
                  text: "Access, parking, number of bedrooms, nearby school, documents status — tell us what matters most.",
                },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-3 rounded-xl border border-line bg-cream-50 p-3.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-900 text-xs font-bold text-gold-300">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-brand-900">{step.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-500">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-gold-400/40 bg-gold-300/15 p-5 text-sm leading-relaxed text-ink-700">
              <p className="flex items-center gap-2 font-bold text-brand-900">
                <ShieldIcon className="h-4 w-4 text-gold-700" />
                What we will not do
              </p>
              <p className="mt-2">
                We will not send invented listings, quote a price we cannot support, or pressure you into a
                token payment. If a property has a document gap, we will say so.
              </p>
            </div>
            <div className="surface-card p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Areas we cover</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {AREAS.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/areas/${area.slug}`}
                    className="rounded-full border border-line bg-cream-50 px-3 py-1.5 text-xs font-bold text-brand-800 transition hover:border-gold-400/60 hover:bg-white"
                  >
                    {area.shortName}
                  </Link>
                ))}
              </div>
            </div>
            <div className="surface-card p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Read first</p>
              <ul className="mt-3 space-y-2">
                {[
                  { href: "/guides/buying-a-plot-in-abbottabad-checklist", label: "Plot buying checklist" },
                  { href: "/guides/how-to-verify-property-documents-abbottabad", label: "Verify property documents" },
                  { href: "/guides/overseas-pakistani-property-purchase-guide", label: "Overseas buyer guide" },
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
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Buyer questions</h2>
        <FaqAccordion faqs={buyerFaqs} className="mt-5" />
      </section>

      <CtaBand
        title="Ready to start your search?"
        text="Send your budget, preferred area and property type. We will reply with what is realistic and the next practical step."
      />
    </>
  );
}
