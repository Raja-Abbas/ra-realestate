import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { AREAS } from "@/lib/areas";
import { SITE, telLink, waLink } from "@/lib/site";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  DocumentIcon,
  HandshakeIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "About RA Estate Agent Abbottabad",
  description:
    "RA Estate Agent is a property consultancy serving Abbottabad, Mansehra and Qalandarabad. Clear communication, market-based guidance, negotiable options, and honest support for buying and selling plots, houses, villas, and buildings.",
  keywords: [
    "about RA Estate Agent",
    "RA Estate Agent Abbottabad",
    "property consultancy Abbottabad",
    "estate agent Abbottabad",
    "real estate agent Abbottabad",
    "property dealer Abbottabad",
    "property consultant Abbottabad",
    "local property agent Abbottabad",
    "trusted property dealer Abbottabad",
    "property agent Mansehra",
    "property agent Qalandarabad",
    "real estate consultancy Khyber Pakhtunkhwa",
    "property guidance Abbottabad",
    "property buying help Abbottabad",
    "property selling help Abbottabad",
    "site visit based estate agent",
    "appointment based property dealer",
    "property documentation guidance Abbottabad",
    "property market guidance Abbottabad",
    "buy and sell property Abbottabad",
    "residential property Abbottabad",
    "commercial property Abbottabad",
    "plots and land Abbottabad",
    "houses and villas Abbottabad",
    "overseas Pakistani property help",
    "honest property dealer Abbottabad",
    "property advice without fake listings",
    "real estate agent near me Abbottabad",
    "estate agent near me Mansehra",
    "property services Abbottabad district",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About RA Estate Agent Abbottabad",
    description:
      "How we help buyers and sellers in Abbottabad, Mansehra and Qalandarabad — and what we do not promise.",
    url: "/about",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RA Estate Agent - property consultancy in Abbottabad, Mansehra and Qalandarabad" }],
  },
};

const values = [
  {
    Icon: HandshakeIcon,
    title: "Straight dealing",
    text: "We tell you when a property or a price does not look right, even if that means the deal does not happen today.",
  },
  {
    Icon: DocumentIcon,
    title: "Paperwork in view",
    text: "We help you request and organise the records a deal needs, and remind you to get independent legal review.",
  },
  {
    Icon: MapPinIcon,
    title: "Local focus",
    text: "Abbottabad, Mansehra and Qalandarabad are our working areas. We do not pretend to cover the whole country.",
  },
  {
    Icon: ShieldIcon,
    title: "No invented claims",
    text: "No fake listings, fabricated reviews, guaranteed returns or made-up rankings. The site describes what we actually do.",
  },
];

const aboutFaqs = [
  {
    q: "Is RA Estate Agent a registered company?",
    a: "RA Estate Agent operates as a local property consultancy. For any formal agreement, ask us for the current business details and confirm them in writing before you engage.",
  },
  {
    q: "Do you have an office I can visit?",
    a: "No. We work by appointment and site visits rather than running a walk-in office. Meetings can be arranged at the property or another mutually agreed place.",
  },
  {
    q: "How long have you been working in property?",
    a: "We do not publish a years-in-business claim here. What matters for your decision is how we work: clear communication, site visits, document checklists and honest feedback. Ask us directly about our experience with your type of property.",
  },
  {
    q: "Do you work with other agents?",
    a: "We coordinate with property owners, sellers and local contacts where it helps a client. Any commission or referral arrangement is explained before work begins.",
  },
  {
    q: "Which languages do you use?",
    a: "We communicate in English and Urdu. Tell us what is easiest for you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: "About RA Estate Agent | Property Consultancy in Abbottabad", description: "RA Estate Agent helps buyers and sellers in Abbottabad, Mansehra and Qalandarabad with plots, houses, commercial property, site visits and document guidance.", path: "/about", type: "AboutPage" }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]),
          faqSchema(aboutFaqs),
        ]}
      />

      <PageHero
        eyebrow="About us"
        title="A local property consultancy built on clear communication"
        intro={[
          "RA Estate Agent helps people buy and sell property in Abbottabad, Mansehra and Qalandarabad. We work with families looking for a home, investors comparing plots, and owners who need a realistic read on the market.",
          "Our approach is simple: understand what you need, show you options that actually fit, inspect the property properly and keep the paperwork visible. We do not promise outcomes we cannot control.",
        ]}
        image="/images/house-villa.svg"
        imageAlt="Illustration of a modern villa with a garden"
        secondaryHref="/contact"
        secondaryLabel="Contact us"
        note="Open 24 hours, 7 days · Site visits by appointment"
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
        <Breadcrumbs items={[{ name: "About", href: "/about" }]} />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">What we actually do</h2>
            <div className="prose-custom mt-4 text-sm sm:text-base">
              <p>
                We are a property facilitation service, not a law firm or a government office. Our work sits
                between the people who want to transact and the practical steps that make a transaction safer:
                understanding the requirement, shortlisting sensibly, visiting the site, comparing prices and
                organising documents.
              </p>
              <p>
                For buyers, that means less time wasted on properties that do not fit. For sellers, it means
                honest feedback on presentation and price, screening of enquiries and coordinated viewings.
              </p>
            </div>
          </section>

          <section className="mt-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">How we work</h2>
            <ol className="mt-5 space-y-3">
              {[
                {
                  title: "We start with a conversation",
                  text: "WhatsApp or a call. Tell us what you want to buy or sell, where, and your timeline.",
                },
                {
                  title: "We agree on scope and fees",
                  text: "Before any work, we explain what we will do and any commission or service charge.",
                },
                {
                  title: "We shortlist and visit",
                  text: "We share options or buyer profiles, then arrange viewings and inspect the property with you.",
                },
                {
                  title: "We support the paperwork",
                  text: "We help collect records and coordinate with your lawyer, while you keep decision-making control.",
                },
              ].map((step, index) => (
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

          <section className="mt-9 grid gap-4 sm:grid-cols-2">
            {values.map(({ Icon, title, text }) => (
              <div key={title} className="surface-card p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-base font-bold text-brand-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{text}</p>
              </div>
            ))}
          </section>

          <section className="mt-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Areas we serve</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Our core coverage is Abbottabad, Mansehra and Qalandarabad. We also receive enquiries from
              surrounding localities within Abbottabad Tehsil.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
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
          </section>

          <section className="mt-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">About this website</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              The images on this site are original illustrations, not photographs of specific properties for
              sale. We do not publish unverified listings or prices. Current opportunities are shared on
              request, with the details the seller has authorised us to share.
            </p>
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24">
          <div className="surface-card p-6">
            <p className="eyebrow">Business details</p>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Business name</dt>
                <dd className="mt-0.5 font-semibold text-brand-900">{SITE.name}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Category</dt>
                <dd className="mt-0.5 font-semibold text-brand-900">Estate agent / property consultancy</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Phone</dt>
                <dd className="mt-0.5">
                  <a href={telLink()} className="font-semibold text-brand-700 hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Hours</dt>
                <dd className="mt-0.5 font-semibold text-brand-900">{SITE.hours}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Location</dt>
                <dd className="mt-0.5 font-semibold text-brand-900">
                  No walk-in office. Site visits and meetings by appointment.
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Service areas</dt>
                <dd className="mt-0.5 font-semibold text-brand-900">
                  Abbottabad · Mansehra · Qalandarabad
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Languages</dt>
                <dd className="mt-0.5 font-semibold text-brand-900">English · Urdu</dd>
              </div>
            </dl>
            <div className="mt-5 grid gap-2">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-cream-50 transition hover:bg-brand-800"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Message on WhatsApp
              </a>
              <a
                href={telLink()}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-cream-50 px-4 py-3 text-sm font-bold text-brand-800"
              >
                <PhoneIcon className="h-4 w-4" />
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-gold-400/40 bg-gold-300/15 p-5 text-xs leading-relaxed text-ink-700">
            <p className="flex items-center gap-2 font-bold text-brand-900">
              <ClockIcon className="h-4 w-4 text-gold-700" />
              About our listed hours
            </p>
            <p className="mt-2">
              Our hours are listed as 24 hours, 7 days a week. That means you can send a message at any time.
              Replies are handled as soon as possible; site visits are scheduled around availability.
            </p>
          </div>

          <div className="surface-card p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Quick links</p>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/services", label: "Services" },
                { href: "/areas", label: "Service areas" },
                { href: "/guides", label: "Property guides" },
                { href: "/faq", label: "FAQs" },
                { href: "/contact", label: "Contact" },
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
        <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Questions about us</h2>
        <FaqAccordion faqs={aboutFaqs} className="mt-5" />
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="surface-card p-6">
            <p className="eyebrow">Buying?</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900">Share your requirement</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Tell us the area, property type and budget. We will tell you what is realistic and arrange visits
              for the options that fit.
            </p>
            <Link
              href="/buyer-requirements"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4"
            >
              Start a buyer requirement
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="surface-card p-6">
            <p className="eyebrow">Selling?</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900">List your property</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Share the location, size, expected price and available documents. We will discuss the buyer
              interest and how to present it honestly.
            </p>
            <Link
              href="/list-your-property"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4"
            >
              List your property
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
