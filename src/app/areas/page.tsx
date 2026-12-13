import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { breadcrumbSchema, faqSchema, itemListSchema, webPageSchema } from "@/lib/schema";
import { AREAS } from "@/lib/areas";
import { ArrowRightIcon, ClockIcon, MapPinIcon, ShieldIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Property Areas We Cover in Abbottabad & Mansehra",
  description:
    "Explore property areas served by RA Estate Agent: Abbottabad, Mansehra, Qalandarabad, Abbottabad Tehsil, Mirpur, Jhangi Syedan and Kaghan Colony. Local guides for buyers and sellers.",
  keywords: [
    "property areas Abbottabad",
    "areas in Abbottabad for property",
    "property in Abbottabad",
    "property in Mansehra",
    "property in Qalandarabad",
    "property in Abbottabad Tehsil",
    "property in Mirpur Abbottabad",
    "property in Jhangi Syedan Abbottabad",
    "property in Kaghan Colony Abbottabad",
    "best areas to buy property in Abbottabad",
    "residential areas Abbottabad",
    "commercial areas Abbottabad",
    "property for sale Abbottabad city",
    "plots in Abbottabad city",
    "houses in Abbottabad city",
    "property near Abbottabad",
    "property in Abbottabad district",
    "property in Hazara region",
    "property guide Abbottabad",
    "property dealer area guide Abbottabad",
    "real estate agent areas Abbottabad",
    "Mansehra property areas",
    "Qalandarabad property guide",
    "Abbottabad Tehsil property",
    "Mirpur Abbottabad plots",
    "Jhangi Syedan property",
    "Kaghan Colony property",
    "buy property near Abbottabad",
    "sell property near Abbottabad",
    "property site visits Abbottabad region",
    "property investment areas Abbottabad",
    "property in Khyber Pakhtunkhwa",
    "local property agent Abbottabad",
  ],
  alternates: { canonical: "/areas" },
  openGraph: {
    title: "Property Areas We Cover | RA Estate Agent",
    description:
      "Local property guides for Abbottabad, Mansehra, Qalandarabad, Abbottabad Tehsil, Mirpur, Jhangi Syedan and Kaghan Colony.",
    url: "/areas",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RA Estate Agent - property consultancy in Abbottabad, Mansehra and Qalandarabad" }],
  },
};

export default function AreasPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Property Areas We Cover in Abbottabad & Mansehra | RA Estate Agent",
            description:
              "Local property guides for Abbottabad, Mansehra, Qalandarabad, Abbottabad Tehsil, Mirpur, Jhangi Syedan and Kaghan Colony.",
            path: "/areas",
          }),
          itemListSchema(AREAS.map((a)=>({name:`Property in ${a.name}`, url:`/areas/${a.slug}`}))),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Areas", href: "/areas" },
          ]),
          faqSchema([
            {
              q: "Which areas does RA Estate Agent cover?",
              a: "Our main areas are Abbottabad, Mansehra and Qalandarabad, including Abbottabad Tehsil, Mirpur, Jhangi Syedan and Kaghan Colony. Send the exact location and we will confirm whether we can help directly.",
            },
            {
              q: "Do you cover villages around Abbottabad?",
              a: "We receive enquiries from across Abbottabad Tehsil. Share the specific location and we will confirm whether we can assist or coordinate with a local contact.",
            },
            {
              q: "Can you arrange a site visit outside the city?",
              a: "Yes, by appointment. Travel time affects how many visits can be combined in one trip, so share your shortlist and available days.",
            },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Service areas"
        title="Property guidance across Abbottabad, Mansehra and Qalandarabad"
        intro={[
          "Every area has its own patterns: how streets are laid out, what plot sizes are common, how access works and what buyers tend to ask. The pages below focus on those practical details.",
          "If you are unsure which area suits your budget or plans, message us and we will explain the trade-offs honestly.",
        ]}
        image="/images/plots-land.svg"
        imageAlt="Illustration of a surveyed plot with hills in the background"
        secondaryHref="/services"
        secondaryLabel="Our services"
        note="Site visits by appointment across the region."
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
        <Breadcrumbs items={[{ name: "Areas", href: "/areas" }]} />
      </div>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {AREAS.map((area) => (
            <Link
              key={area.slug}
              href={`/areas/${area.slug}`}
              className="surface-card surface-card-hover group flex flex-col overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={area.image} alt={area.imageAlt} className="aspect-[16/8] w-full object-cover" />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-600">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  Area guide
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-900">{area.name}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{area.intro[0]}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {area.propertyTypes.slice(0, 3).map((type) => (
                    <span
                      key={type.name}
                      className="rounded-full border border-line bg-cream-100 px-2.5 py-1 text-[11px] font-semibold text-ink-700"
                    >
                      {type.name}
                    </span>
                  ))}
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                  Read the {area.shortName} guide
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              Icon: ClockIcon,
              title: "Appointment-based visits",
              text: "We coordinate with the seller and meet you at the property or an agreed point.",
            },
            {
              Icon: ShieldIcon,
              title: "No invented availability",
              text: "If we do not have a suitable option, we say so instead of describing a property that does not exist.",
            },
            {
              Icon: MapPinIcon,
              title: "Local coordination",
              text: "For remote buyers, we can start with photos and a live walkthrough, then arrange a physical visit.",
            },
          ].map(({ Icon, title, text }) => (
            <div key={title} className="surface-card p-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-3 text-base font-bold text-brand-900">{title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="surface-card p-6 sm:p-8">
          <p className="eyebrow">Buy or sell by area</p>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Looking for property in a specific area?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">Choose your area to see local guidance for plots, houses, commercial property, site visits and document checks. We also handle enquiries for Jinnahabad, Jadoon Colony, Havelian, Nathia Gali, Murree, Naran, Kaghan and nearby areas of Khyber Pakhtunkhwa where we can assist.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {AREAS.map((area) => (
              <Link key={area.slug} href={'/areas/' + area.slug} className="rounded-2xl border border-line bg-cream-50 p-4 transition hover:border-gold-400/60 hover:bg-white">
                <p className="text-sm font-bold text-brand-900">{area.name}</p>
                <p className="mt-1 text-xs text-ink-500">Buy or sell property in {area.shortName}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us where you want to buy or sell"
        text="Share the area, property type and budget or expected price. We will reply with what is realistic and the next step."
      />
    </>
  );
}
