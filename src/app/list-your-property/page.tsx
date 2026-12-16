import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { AREAS } from "@/lib/areas";
import { ArrowRightIcon, CheckIcon, DocumentIcon, ShieldIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "List Your Property in Abbottabad",
  description:
    "Selling a house, plot or commercial property in Abbottabad, Mansehra or Qalandarabad? Share the details with RA Estate Agent for honest pricing feedback, buyer matching and viewings.",
  keywords: [
    "list your property Abbottabad",
    "sell my property Abbottabad",
    "sell house Abbottabad",
    "sell plot Abbottabad",
    "sell land Abbottabad",
    "sell commercial property Abbottabad",
    "property for sale by owner Abbottabad",
    "list property for sale Abbottabad",
    "property listing Abbottabad",
    "house sale Abbottabad",
    "plot sale Abbottabad",
    "sell property Mansehra",
    "sell house Mansehra",
    "sell plot Mansehra",
    "sell villa in Abbottabad",
    "sell building in Abbottabad",
    "sell my plot online Abbottabad",
    "add my property for sale Abbottabad",
    "list my house for sale Mansehra",
    "property dealer to sell plot Abbottabad",
    "sell land in KPK Pakistan",
    "sell property Abbottabad WhatsApp",
    "overseas Pakistani sell property Abbottabad",
    "sell plot Mirpur Abbottabad",
    "sell commercial plot Abbottabad",
    "sell house Havelian Abbottabad",
    "property buyer seller Abbottabad",
    "post property for sale Abbottabad",
    "sell property near Ayub Medical Complex",
    "property agent for sellers Abbottabad",
    "contact estate agent to sell property Pakistan",
    "sell property from UAE Saudi Arabia Abbottabad",
    "Dubai overseas Pakistani sell plot Abbottabad",
    "sell land Mansehra",
    "sell property Qalandarabad",
    "sell house Qalandarabad",
    "sell plot Qalandarabad",
    "sell inherited property Pakistan",
    "sell joint property Pakistan",
    "sell property overseas Pakistani",
    "overseas property sale Pakistan",
    "property valuation Abbottabad",
    "property price guidance Abbottabad",
    "property buyer Abbottabad",
    "find buyer for property Abbottabad",
    "property dealer for sellers Abbottabad",
    "real estate agent for sellers Abbottabad",
    "property viewing Abbottabad",
    "property negotiation Abbottabad",
    "house selling checklist Pakistan",
    "property sale documents Abbottabad",
    "sell property with incomplete documents",
    "property agent for sellers Mansehra",
    "property agent for sellers Qalandarabad",
  ],
  alternates: { canonical: "/list-your-property" },
  openGraph: {
    title: "List Your Property | RA Estate Agent",
    description:
      "Honest pricing feedback, buyer matching and viewing coordination for sellers in Abbottabad, Mansehra and Qalandarabad.",
    url: "/list-your-property",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RA Estate Agent - property consultancy in Abbottabad, Mansehra and Qalandarabad" }],
  },
};

const sellerFaqs = [
  {
    q: "What details should I send about my property?",
    a: "Send the exact location, property type, approximate size (marla, kanal or square feet), expected price, number of bedrooms for a house, access road details, and which documents you have. Photos help, but an honest description matters more.",
  },
  {
    q: "How do you decide a realistic asking price?",
    a: "We compare the location, size, access, condition and the asking prices of similar properties, then discuss current buyer interest. This is informal market guidance, not a certified valuation. The final price is your decision.",
  },
  {
    q: "What if my documents are incomplete?",
    a: "Some buyers will still consider the property, but the process is slower and the price may be affected. We will tell you which documents are usually requested so you can decide whether to complete them before listing.",
  },
  {
    q: "Can you sell a jointly owned or inherited property?",
    a: "We can help coordinate, but every legal owner must agree to the sale. Shares and authority to sell should be confirmed by a lawyer and the relevant records before a buyer commits.",
  },
  {
    q: "I live abroad. Can you handle viewings?",
    a: "We can coordinate local viewings with your representative and share feedback after each visit. Keep legal and payment decisions under your control and use independent legal advice.",
  },
  {
    q: "Will my address be published publicly?",
    a: "We do not publish your exact address or personal contact details without your permission. We share property details with relevant buyers and our network for the purpose of the sale.",
  },
];

export default function ListYourPropertyPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: "List Your Property | Sell in Abbottabad, Mansehra & Qalandarabad", description: "List your plot, house, villa or commercial property with RA Estate Agent for honest pricing feedback, buyer matching and organised viewings.", path: "/list-your-property" }),
          faqSchema(sellerFaqs),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "List your property", href: "/list-your-property" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Property selling support",
            serviceType: "Real estate selling support",
            provider: { "@id": "https://ra-realestate.netlify.app/#organization" },
            areaServed: AREAS.map((area) => ({ "@type": "Place", name: area.name })),
            url: "https://ra-realestate.netlify.app/list-your-property",
            description:
              "Property selling support for owners in Abbottabad, Mansehra and Qalandarabad, including pricing feedback, buyer matching and viewing coordination.",
          },
        ]}
      />

      <section className="border-b border-line bg-cream-100">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <Breadcrumbs items={[{ name: "List your property", href: "/list-your-property" }]} />
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="eyebrow">For sellers</p>
              <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-900 sm:text-5xl">
                List your property with a realistic plan
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-500">
                A good sale starts with an honest conversation about price, presentation and paperwork. Share
                your property details and we will discuss what serious buyers are likely to ask — before you
                commit to viewings.
              </p>
              <ul className="mt-6 grid gap-2.5 text-sm text-ink-700 sm:grid-cols-2">
                {[
                  "Honest asking-price feedback",
                  "Buyer matching by area and budget",
                  "Screened enquiries before viewings",
                  "Support with the document checklist",
                  "Coordination for overseas owners",
                  "No public address without permission",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <LeadForm
              heading="Tell us about your property"
              intro="This opens WhatsApp with a prepared message. Add photos and documents in the chat once it opens."
              defaultIntent="Sell"
              context="List your property page"
              submitLabel="Send property details"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">What happens after you send details</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "1. Details reviewed",
              text: "We check the location, size, type and the documents you have, and ask for anything missing.",
            },
            {
              title: "2. Price discussion",
              text: "We share comparable asking prices and current buyer interest, and explain where negotiation may be expected.",
            },
            {
              title: "3. Buyer matching",
              text: "We contact buyers whose budget and area fit, and screen out casual enquiries before arranging visits.",
            },
            {
              title: "4. Viewings and offers",
              text: "We coordinate visits, pass on feedback and offers, and support the next steps with your lawyer.",
            },
          ].map((step) => (
            <div key={step.title} className="surface-card p-5">
              <h3 className="text-sm font-bold text-brand-900">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="surface-card p-6">
            <div className="flex items-center gap-2">
              <DocumentIcon className="h-5 w-5 text-brand-600" />
              <h2 className="font-serif text-2xl font-semibold text-brand-900">Documents buyers usually ask for</h2>
            </div>
            <ul className="mt-4 grid gap-2.5 text-sm text-ink-700 sm:grid-cols-2">
              {[
                "Latest fard / record of rights",
                "Sale deed or registry",
                "Mutation (intiqal)",
                "Approved layout or building plan",
                "No Objection Certificate where required",
                "Tax, utility and society dues receipts",
                "CNIC of the recorded owner(s)",
                "Any power of attorney or authority letter",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-ink-400">
              The exact list depends on the property and location. Your lawyer should confirm what applies before
              a buyer relies on it.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-gold-400/40 bg-gold-300/15 p-5 text-sm leading-relaxed text-ink-700">
              <p className="flex items-center gap-2 font-bold text-brand-900">
                <ShieldIcon className="h-4 w-4 text-gold-700" />
                Honest pricing beats a high listing
              </p>
              <p className="mt-2">
                An inflated asking price can keep a property on the market for months and attract the wrong
                enquiries. We would rather tell you that early than waste your time. We do not guarantee a sale
                price or a timeline.
              </p>
            </div>
            <div className="surface-card p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">We work with</p>
              <ul className="mt-3 space-y-2 text-sm text-ink-700">
                {[
                  "Owners selling a house or plot",
                  "Families settling an inherited property",
                  "Overseas owners needing local coordination",
                  "Investors exiting a land or commercial holding",
                  "Owners testing the market before deciding",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface-card p-5 text-sm leading-relaxed text-ink-500">
              <p className="font-bold text-brand-900">Prefer to talk first?</p>
              <p className="mt-1.5">
                Open the{" "}
                <Link href="/contact" className="font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4">
                  contact page
                </Link>{" "}
                for WhatsApp and call details. We are listed as open 24 hours, 7 days a week.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Seller questions</h2>
        <FaqAccordion faqs={sellerFaqs} className="mt-5" />
        <Link
          href="/services/sell-property"
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4"
        >
          Read about our selling service
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </section>

      <CtaBand
        title="Selling in Abbottabad, Mansehra or Qalandarabad?"
        text="Send the property details and expected price. We will tell you what is realistic and what buyers are likely to ask."
      />
    </>
  );
}
