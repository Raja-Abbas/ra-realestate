import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import KeywordChips from "@/components/KeywordChips";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { areaSchema, breadcrumbSchema, faqSchema, placeSchema, webPageSchema } from "@/lib/schema";
import { AREAS, getArea } from "@/lib/areas";
import { SERVICES } from "@/lib/services";
import { ArrowRightIcon, CheckIcon, HomeIcon, MapPinIcon } from "@/components/icons";

type Params = { area: string };

export function generateStaticParams(): Params[] {
  return AREAS.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) return {};

  return {
    title: area.title,
    description: area.description,
    keywords: area.keywords,
    alternates: { canonical: `/areas/${area.slug}` },
    openGraph: {
      title: area.title,
      description: area.description,
      url: `/areas/${area.slug}`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `Property in ${area.name} - RA Estate Agent`,
        },
      ],
    },
  };
}

export default async function AreaPage({ params }: { params: Promise<Params> }) {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const nearbyAreas = area.nearby
    .map((name) => AREAS.find((item) => item.name === name || item.shortName === name))
    .filter((item): item is NonNullable<typeof item> => Boolean(item) && item?.slug !== area.slug);

  const propertyServices = ["buy-property", "sell-property", "plots", "houses-villas"]
    .map((serviceSlug) => SERVICES.find((service) => service.slug === serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: area.title,
            description: area.description,
            path: `/areas/${area.slug}`,
          }),
          areaSchema(area),
          placeSchema(area),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Areas", href: "/areas" },
            { name: area.name, href: `/areas/${area.slug}` },
          ]),
          faqSchema(area.faqs),
        ]}
      />

      <PageHero
        eyebrow={`Area guide · ${area.name}`}
        title={area.h1}
        intro={area.intro}
        image={area.image}
        imageAlt={area.imageAlt}
        secondaryHref="/areas"
        secondaryLabel="All areas"
        note="Site visits by appointment · 24/7 WhatsApp enquiries"
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Areas", href: "/areas" },
            { name: area.shortName, href: `/areas/${area.slug}` },
          ]}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">
              What buyers and sellers ask about {area.shortName}
            </h2>
            <ul className="mt-5 grid gap-3">
              {area.highlights.map((item) => (
                <li key={item} className="flex gap-2.5 rounded-xl border border-line bg-white p-3.5 text-sm text-ink-700">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">
              Property types in {area.shortName}
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {area.propertyTypes.map((type) => (
                <div key={type.name} className="surface-card p-4">
                  <h3 className="text-sm font-bold text-brand-900">{type.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{type.note}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">
              Practical checks before you commit
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              These are the checks we walk through with clients. They are general guidance, not a legal
              certificate.
            </p>
            <ol className="mt-5 space-y-3">
              {area.checks.map((check, index) => (
                <li key={check} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-900 text-xs font-bold text-gold-300">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-ink-700">{check}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-10 rounded-2xl border border-line bg-cream-100 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-serif text-xl font-semibold text-brand-900">Nearby areas we cover</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                  If your property is close to {area.shortName}, these guides may be relevant too.
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {nearbyAreas.map((item) => (
                <Link
                  key={item.slug}
                  href={`/areas/${item.slug}`}
                  className="rounded-full border border-line bg-white px-3.5 py-2 text-xs font-bold text-brand-800 transition hover:border-gold-400/60"
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/areas"
                className="rounded-full bg-brand-800 px-3.5 py-2 text-xs font-bold text-cream-50 transition hover:bg-brand-900"
              >
                All areas
              </Link>
            </div>
          </section>

          {area.slug === "mirpur-abbottabad" && (
            <section className="mt-10 rounded-2xl border border-gold-400/40 bg-gold-300/10 p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-700">Current opportunity</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-900">Plot for sale near Ayub Medical Complex</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">Empty plot (around 1 kanal or above, confirm exact size) near Mirpur Healthcare Hospital / Ayub Medical Complex, about 5 minute walk from Mirpur Road with normal car access. Asking around PKR 3.5 crore (negotiable).</p>
              <Link href="/properties/plot-near-ayub-medical-complex-mirpur-abbottabad" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800">View plot details <ArrowRightIcon className="h-4 w-4" /></Link>
            </section>
          )}

          <section className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="surface-card p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">Buyers</p>
              <h2 className="mt-2 font-serif text-xl font-semibold text-brand-900">Buying property in {area.shortName}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">Looking for a plot, house, villa or commercial property in {area.name}? Share your budget and requirement and we’ll arrange a site visit.</p>
              <Link href="/buyer-requirements" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4">
                Send buying requirement <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <div className="surface-card p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">Sellers</p>
              <h2 className="mt-2 font-serif text-xl font-semibold text-brand-900">Selling property in {area.shortName}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">Want to sell a plot, house or commercial property in {area.name}? We’ll give honest market feedback and connect you with serious buyers.</p>
              <Link href="/list-your-property" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4">
                List your property <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">
              FAQs about property in {area.shortName}
            </h2>
            <FaqAccordion faqs={area.faqs} className="mt-5" />
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24">
          <LeadForm
            heading={`Looking in ${area.shortName}?`}
            intro="Share your requirement and we will open WhatsApp with a prepared message. No form data is stored on this site."
            context={`Area: ${area.name}`}
            submitLabel="Send area enquiry"
          />
          <div className="surface-card p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Services in this area</p>
            <ul className="mt-3 space-y-2.5">
              {propertyServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-line bg-cream-50 px-3.5 py-2.5 text-sm font-semibold text-brand-800 transition hover:border-brand-300 hover:bg-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <HomeIcon className="h-4 w-4 text-brand-500" />
                      {service.name}
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-brand-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <KeywordChips searches={area.popularSearches} place={area.name} />

      <CtaBand
        title={`Buying or selling in ${area.shortName}?`}
        text="Send the property type, size and your budget or expected price. We will tell you what is realistic and arrange a visit if it makes sense."
      />
    </>
  );
}
