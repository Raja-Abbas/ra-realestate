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
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { SERVICES, getService } from "@/lib/services";
import { AREAS } from "@/lib/areas";
import { ArrowRightIcon, CheckIcon, MapPinIcon } from "@/components/icons";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.description,
    keywords: service.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.description,
      url: `/services/${service.slug}`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${service.name} - RA Estate Agent, Abbottabad`,
        },
      ],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((item) => item.slug !== service.slug).slice(0, 3);
  const contextLabel = `Service: ${service.name}`;

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: service.title,
            description: service.description,
            path: `/services/${service.slug}`,
          }),
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: service.name, href: `/services/${service.slug}` },
          ]),
          faqSchema(service.faqs),
        ]}
      />

      <PageHero
        eyebrow={`Service · ${service.name}`}
        title={service.h1}
        intro={service.intro}
        image={service.image}
        imageAlt={service.imageAlt}
        secondaryHref="/areas"
        secondaryLabel="Browse service areas"
        note="Site visits by appointment · WhatsApp replies handled as soon as possible"
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Services", href: "/services" },
            { name: service.name, href: `/services/${service.slug}` },
          ]}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">What is included</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-2.5 rounded-xl border border-line bg-white p-3.5 text-sm text-ink-700">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Who this is for</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.audience.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line bg-cream-100 px-3.5 py-2 text-xs font-semibold text-ink-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">How the process works</h2>
            <ol className="mt-5 space-y-3">
              {service.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4 rounded-2xl border border-line bg-white p-4 sm:p-5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-gold-300">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-brand-900">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="surface-card p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">For buyers</p>
              <h3 className="mt-2 text-base font-bold text-brand-900">Need help buying in this category?</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">Share your area, budget and timeline. We’ll reply with realistic options and the next step.</p>
              <Link href="/buyer-requirements" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4">Buyer requirements <ArrowRightIcon className="h-4 w-4" /></Link>
            </div>
            <div className="surface-card p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">For sellers</p>
              <h3 className="mt-2 text-base font-bold text-brand-900">Want to sell a property like this?</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">Send the location, size and expected price. We’ll give honest feedback and connect with serious buyers.</p>
              <Link href="/list-your-property" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4">List your property <ArrowRightIcon className="h-4 w-4" /></Link>
            </div>
          </section>

          <section className="mt-10 rounded-2xl border border-line bg-cream-100 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-serif text-xl font-semibold text-brand-900">Available across these areas</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                  Tell us the exact location. If it is outside these areas, we will say so rather than overpromise.
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {AREAS.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-bold text-brand-800 transition hover:border-gold-400/60"
                >
                  {area.shortName}
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">
              Questions about this service
            </h2>
            <FaqAccordion faqs={service.faqs} className="mt-5" />
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24">
          <LeadForm
            heading={`Enquire about ${service.name.toLowerCase()}`}
            defaultIntent={
              service.slug === "sell-property" ? "Sell" : service.slug === "property-valuation" ? "Investment guidance" : "Buy"
            }
            context={contextLabel}
            submitLabel="Send enquiry on WhatsApp"
          />
          <div className="surface-card p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Related services</p>
            <ul className="mt-3 space-y-2.5">
              {relatedServices.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-line bg-cream-50 px-3.5 py-2.5 text-sm font-semibold text-brand-800 transition hover:border-brand-300 hover:bg-white"
                  >
                    {item.name}
                    <ArrowRightIcon className="h-4 w-4 text-brand-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <KeywordChips searches={service.popularSearches} place={service.name} />

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-brand-900">More ways we can help</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.filter((item) => item.slug !== service.slug)
            .slice(0, 4)
            .map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="surface-card surface-card-hover p-4 text-sm font-bold text-brand-900"
              >
                {item.name}
                <span className="mt-2 block text-xs font-medium leading-relaxed text-ink-500">{item.short}</span>
              </Link>
            ))}
        </div>
      </section>

      <CtaBand
        title={`Talk to us about ${service.name.toLowerCase()}`}
        text="A short WhatsApp message is enough. Tell us the area, property type and your timeline, and we will reply with the next practical step."
      />
    </>
  );
}
