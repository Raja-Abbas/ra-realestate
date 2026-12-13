import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, itemListSchema, webPageSchema } from "@/lib/schema";
import { SERVICES } from "@/lib/services";
import { AREAS } from "@/lib/areas";
import { ArrowRightIcon, CheckIcon, CloseIcon, DocumentIcon, MapPinIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Property Services in Abbottabad & Mansehra",
  description:
    "Explore RA Estate Agent services: buying and selling property, residential and commercial plots, houses and villas, valuation guidance, documentation support and site visits in Abbottabad, Mansehra and Qalandarabad.",
  keywords: [
    "property services Abbottabad",
    "real estate services Abbottabad",
    "estate agent services Abbottabad",
    "property dealer services Abbottabad",
    "buy property service Abbottabad",
    "sell property service Abbottabad",
    "plot buying service Abbottabad",
    "house buying service Abbottabad",
    "commercial property service Abbottabad",
    "property valuation guidance Abbottabad",
    "property documents support Abbottabad",
    "property site visits Abbottabad",
    "property consultant services Mansehra",
    "real estate services Mansehra",
    "property services Qalandarabad",
    "property guidance Abbottabad",
    "property buying help Abbottabad",
    "property selling help Abbottabad",
    "land buying help Abbottabad",
    "commercial property guidance Mansehra",
    "property documentation Mansehra",
    "property viewing service Abbottabad",
    "property market guidance Abbottabad",
    "residential property services Abbottabad",
    "commercial property services Abbottabad",
    "overseas Pakistani property services",
    "property negotiation support Abbottabad",
    "property shortlisting Abbottabad",
    "property dealer for plots Abbottabad",
    "property dealer for houses Abbottabad",
    "real estate consultancy Abbottabad",
    "property advisory Abbottabad",
    "property services Khyber Pakhtunkhwa",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Property Services in Abbottabad & Mansehra | RA Estate Agent",
    description:
      "Buying, selling, plots, houses, commercial property, valuation guidance, documentation support and site visits across Abbottabad, Mansehra and Qalandarabad.",
    url: "/services",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RA Estate Agent - property services in Abbottabad, Mansehra and Qalandarabad" }],
  },
};

const doesNot = [
  "Publish invented property listings or fake prices",
  "Guarantee investment returns or future appreciation",
  "Replace a lawyer or certify property title",
  "Issue official valuation reports for banks or courts",
  "Run a walk-in office without an appointment",
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Property Services in Abbottabad & Mansehra | RA Estate Agent",
            description:
              "Buying, selling, plots, houses, commercial property, valuation guidance, documentation support and site visits across Abbottabad, Mansehra and Qalandarabad.",
            path: "/services",
          }),
          itemListSchema(SERVICES.map((s)=>({name:s.name, url:`/services/${s.slug}`}))),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
          ]),
          faqSchema([
            {
              q: "What services does RA Estate Agent provide?",
              a: "We help buyers and sellers with residential and commercial plots, houses, villas and constructed buildings. That includes requirement discussions, shortlisting, site visits, market guidance, negotiation support and help organising property documents.",
            },
            {
              q: "Which areas do you cover?",
              a: "Abbottabad, Mansehra and Qalandarabad, including Abbottabad Tehsil, Mirpur, Jhangi Syedan and Kaghan Colony. Send the exact location and we will confirm whether we can assist.",
            },
            {
              q: "Do you charge for the first discussion?",
              a: "A short initial discussion is usually free. If the work requires site visits or detailed comparison, we explain any charge before proceeding.",
            },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Services"
        title="Property services built around the decisions that matter"
        intro={[
          "RA Estate Agent works with buyers and sellers across Abbottabad, Mansehra and Qalandarabad. Some clients need help finding a plot. Others need a realistic price conversation before selling. Many need both plus a document checklist.",
          "Every service below is grounded in the same approach: understand the requirement, inspect the property, ask for the paperwork and explain the next step clearly.",
        ]}
        image="/images/consultation-documents.svg"
        imageAlt="Illustration of property documents, keys and a site plan on a desk"
        secondaryHref="/contact"
        secondaryLabel="Contact us"
        note="Site visits and meetings are by appointment. Our listed hours are 24/7."
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
        <Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
      </div>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="surface-card surface-card-hover group flex flex-col overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={service.image} alt={service.imageAlt} className="aspect-[16/9] w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-serif text-xl font-semibold text-brand-900">{service.name}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{service.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                  Explore service
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="surface-card p-6">
            <p className="eyebrow">What we do</p>
            <ul className="mt-4 space-y-3 text-sm text-ink-700">
              {[
                "Discuss your requirement and narrow down realistic options",
                "Arrange property visits and inspect access, boundaries and condition",
                "Share informal market guidance on asking prices and negotiation",
                "Help collect and organise the documents a transaction needs",
                "Coordinate between buyers, sellers and your legal advisor",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="surface-card p-6">
            <p className="eyebrow">What we do not do</p>
            <ul className="mt-4 space-y-3 text-sm text-ink-700">
              {doesNot.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CloseIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-line bg-cream-100 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <MapPinIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-brand-900">Where we work</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                Our focus is Abbottabad, Mansehra and Qalandarabad. Open an area page for local detail, or ask
                about a nearby location.
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="rounded-full border border-line bg-white px-3.5 py-2 text-xs font-bold text-brand-800 transition hover:border-gold-400/60"
              >
                {area.name}
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/list-your-property"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800"
            >
              <DocumentIcon className="h-4 w-4" />
              List your property
            </Link>
            <Link
              href="/buyer-requirements"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-brand-800 transition hover:border-brand-300"
            >
              Share buyer requirements
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="surface-card p-6 sm:p-8">
          <p className="eyebrow">Popular property needs</p>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Buyers and sellers usually start here</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm text-ink-700">
            {["Buy a plot in Abbottabad","Sell a house in Mansehra","Commercial property in Abbottabad","Property in Qalandarabad","House or villa in Abbottabad","Agricultural land in Mansehra","Document and registry guidance","Site visit before you decide"].map((item) => (
              <div key={item} className="flex gap-2.5 rounded-xl border border-line bg-cream-50 px-3 py-3">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which service fits?" text="Tell us the property and your situation in a short WhatsApp message. We will point you to the right next step — even if that means telling you to wait." />
    </>
  );
}
