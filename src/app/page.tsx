import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { faqSchema, webPageSchema } from "@/lib/schema";
import { AREAS } from "@/lib/areas";
import { GUIDES } from "@/lib/guides";
import { HOME_FAQS, URDU_FAQS } from "@/lib/faqs";
import { SERVICES } from "@/lib/services";
import { SITE, telLink, waLink } from "@/lib/site";
import {
  ArrowRightIcon,
  BuildingIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CompassIcon,
  DocumentIcon,
  HandshakeIcon,
  HomeIcon,
  KeyIcon,
  MapPinIcon,
  PhoneIcon,
  PlotIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: { absolute: "RA Estate Agent | Buy & Sell Plots, Houses, Villas & Buildings in Abbottabad, Mansehra" },
  description:
    "RA Estate Agent (RA Real Estate) helps you buy and sell residential and commercial plots, houses, villas, buildings and property in Abbottabad, Mansehra, Qalandarabad and nearby areas. WhatsApp 0316 0539959 for site visits, market guidance and document support.",
  keywords: [
    "RA Estate Agent",
    "RA Real Estate",
    "RA Real Estate Abbottabad",
    "buy and sell property Abbottabad",
    "buy sell plots houses villas buildings",
    "estate agent in Abbottabad",
    "real estate agent in Abbottabad",
    "property dealer in Abbottabad",
    "property consultant Abbottabad",
    "property for sale in Abbottabad",
    "property in Abbottabad",
    "plots for sale in Abbottabad",
    "residential plots Abbottabad",
    "commercial plots Abbottabad",
    "houses for sale in Abbottabad",
    "villa for sale Abbottabad",
    "land for sale Abbottabad",
    "commercial property Abbottabad",
    "property for sale in Mansehra",
    "property in Mansehra",
    "plots for sale in Mansehra",
    "houses for sale in Mansehra",
    "agricultural land Mansehra",
    "commercial property Mansehra",
    "property in Qalandarabad",
    "plots in Qalandarabad",
    "property in Abbottabad Tehsil",
    "property in Mirpur Abbottabad",
    "property in Jhangi Syedan",
    "property in Kaghan Colony Abbottabad",
    "property in Jinnahabad Abbottabad",
    "property in Jadoon Colony Abbottabad",
    "property in Havelian",
    "property in Nathia Gali",
    "property in Murree",
    "property in Naran Kaghan",
    "property in Khyber Pakhtunkhwa",
    "buy property in Abbottabad",
    "sell property in Abbottabad",
    "buy plot in Abbottabad",
    "sell plot in Abbottabad",
    "buy house in Abbottabad",
    "sell house in Abbottabad",
    "property site visit Abbottabad",
    "property valuation Abbottabad",
    "property documents Abbottabad",
    "property investment Abbottabad",
    "5 marla plot Abbottabad",
    "10 marla plot Abbottabad",
    "1 kanal plot Abbottabad",
    "real estate Abbottabad Khyber Pakhtunkhwa",
    "overseas Pakistani property Abbottabad",
    "property dealer Mansehra",
    "property dealer Qalandarabad",
    "trusted estate agent Abbottabad",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "RA Estate Agent | Property in Abbottabad, Mansehra & Qalandarabad",
    description:
      "Buy or sell plots, houses, villas and commercial property with local guidance, site visits and document support. WhatsApp 0316 0539959.",
    url: "/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RA Estate Agent - property consultancy in Abbottabad, Mansehra and Qalandarabad" }],
  },
};

const quickActions = [
  {
    href: "/services/buy-property",
    label: "I want to buy",
    text: "A plot, house or commercial space",
    Icon: KeyIcon,
  },
  {
    href: "/services/sell-property",
    label: "I want to sell",
    text: "Get buyer interest and honest feedback",
    Icon: HandshakeIcon,
  },
  {
    href: "/services/plots",
    label: "Plots & land",
    text: "Check access, boundaries and records",
    Icon: PlotIcon,
  },
  {
    href: "/services/commercial-property",
    label: "Commercial",
    text: "Shops, plazas and commercial plots",
    Icon: BuildingIcon,
  },
];

const serviceIcons = [
  KeyIcon,
  HandshakeIcon,
  PlotIcon,
  HomeIcon,
  BuildingIcon,
  CompassIcon,
  DocumentIcon,
  CalendarIcon,
];

const whyUs = [
  {
    Icon: MapPinIcon,
    title: "Focused on this region",
    text: "We work across Abbottabad, Mansehra and Qalandarabad, including Mirpur, Jhangi Syedan, Kaghan Colony and Abbottabad Tehsil.",
  },
  {
    Icon: HandshakeIcon,
    title: "Buyer and seller side",
    text: "We help buyers shortlist realistically and help sellers understand what serious buyers are actually responding to.",
  },
  {
    Icon: CalendarIcon,
    title: "Site visits by appointment",
    text: "We meet you at the property or an agreed place. There is no walk-in office, so your time is not wasted on a queue.",
  },
  {
    Icon: DocumentIcon,
    title: "Documents kept in view",
    text: "We help you request and organise ownership, mutation and approval records — with a clear reminder to get independent legal review.",
  },
  {
    Icon: WhatsAppIcon,
    title: "WhatsApp-first communication",
    text: "Send your requirement any time. Our listed hours are 24/7; replies are handled as soon as possible.",
  },
  {
    Icon: ShieldIcon,
    title: "No invented listings",
    text: "We do not publish fake properties, made-up prices or guaranteed returns. Current opportunities are shared on request.",
  },
  {
    Icon: CheckIcon,
    title: "Clear communication & negotiable options",
    text: "We explain options clearly, share market-based guidance, and help buyers and sellers discuss negotiable prices based on the property and seller.",
  },
];

const steps = [
  {
    title: "Share your requirement",
    text: "Tell us the area, property type, size and budget, or the property you want to sell.",
  },
  {
    title: "Review realistic options",
    text: "We shortlist properties or buyer profiles that match — and tell you honestly when something does not fit.",
  },
  {
    title: "Visit and verify",
    text: "We arrange site visits, point out access and condition issues, and help you request the documents that matter.",
  },
  {
    title: "Negotiate with clarity",
    text: "We coordinate the offer and next steps while you keep control of the decision and your legal advisor reviews the paperwork.",
  },
];

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 6);
  const featuredGuides = GUIDES.slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "RA Estate Agent | Property in Abbottabad, Mansehra & Qalandarabad",
            description:
              "Buy or sell plots, houses, villas and commercial property in Abbottabad, Mansehra and Qalandarabad with local guidance, site visits and document support.",
            path: "/",
          }),
          faqSchema([...HOME_FAQS.slice(0, 8), ...URDU_FAQS]),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-cream-100">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-brand-200/40 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gold-300/30 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <p className="eyebrow">Estate agent · Abbottabad · Mansehra · Qalandarabad</p>
            <h1 className="mt-4 max-w-2xl font-serif text-4xl font-semibold leading-[1.05] text-brand-900 sm:text-5xl lg:text-[3.4rem]">
              Property guidance you can trust, from enquiry to site visit.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500">
              RA Estate Agent helps you buy or sell residential and commercial plots, houses, villas and
              constructed buildings in the Abbottabad region — with clear communication, practical advice and
              honest paperwork checks.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 text-sm font-bold text-cream-50 shadow-sm transition hover:bg-brand-800"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp your requirement
              </a>
              <a
                href={telLink()}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3.5 text-sm font-bold text-brand-800 transition hover:border-brand-300"
              >
                <PhoneIcon className="h-4 w-4" />
                {SITE.phoneDisplay}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-semibold text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon className="h-4 w-4 text-brand-500" />
                Open 24 hours, 7 days
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="h-4 w-4 text-brand-500" />
                Site visits by appointment
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 text-brand-500" />
                Direct buyer–seller coordination
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_40px_80px_-50px_rgba(10,43,32,0.6)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-property.svg"
                alt="Illustration of a modern stone and white house on a pine-covered hillside"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -left-3 top-6 rounded-xl border border-line bg-white/95 px-4 py-3 shadow-sm backdrop-blur sm:-left-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">Service areas</p>
              <p className="mt-1 text-xs font-bold text-brand-900">Abbottabad · Mansehra · Qalandarabad</p>
            </div>
            <div className="absolute -bottom-5 right-4 rounded-xl border border-line bg-brand-900 px-4 py-3 text-cream-50 shadow-lg sm:right-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-300">No walk-in office</p>
              <p className="mt-1 text-xs font-bold">We come to the property</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map(({ href, label, text, Icon }) => (
              <Link
                key={href}
                href={href}
                className="surface-card surface-card-hover group flex items-start gap-3 p-4"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-brand-900">{label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-ink-500">{text}</span>
                </span>
                <ArrowRightIcon className="ml-auto mt-1 h-4 w-4 shrink-0 text-brand-400 transition group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured opportunity */}
      <section className="mx-auto mt-8 w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-gold-400/40 bg-gradient-to-r from-gold-300/15 to-cream-50 p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="inline-flex rounded-full bg-brand-900 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300">Featured plot opportunity</p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Empty plot for sale near Ayub Medical Complex, Mirpur Abbottabad</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-700">Around 1 kanal or above (confirm exact size). Near Mirpur Healthcare Hospital / Ayub Medical Complex, about 5 minute walk from Mirpur Road, normal car access. Asking price around <span className="font-bold text-brand-900">PKR 3.5 Crore (negotiable)</span>. Buyers from Abbottabad, Pakistan, Saudi Arabia, UAE, Oman, UK and overseas can contact for details and site visit.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/properties/plot-near-ayub-medical-complex-mirpur-abbottabad" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-cream-50 transition hover:bg-brand-800">View plot details & photos <ArrowRightIcon className="h-4 w-4" /></Link>
                <a href={waLink("Assalam o Alaikum RA Estate Agent, I am interested in the plot near Ayub Medical Complex Mirpur Abbottabad (PKR 3.5 crore). Please share details.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold text-brand-800 transition hover:border-brand-300"><WhatsAppIcon className="h-4 w-4" /> WhatsApp now</a>
              </div>
            </div>
            <Link href="/properties/plot-near-ayub-medical-complex-mirpur-abbottabad" className="block overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/property-mirpur-1.jpg" alt="Plot for sale near Ayub Medical Complex Mirpur Abbottabad" className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-[1.02]" loading="lazy" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Services</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
              Practical help for every stage of the deal
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-500">
              Whether you are starting a search, preparing a sale or checking documents, we focus on the
              questions that actually change the outcome.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-brand-800 transition hover:border-brand-300"
          >
            All services
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) => {
            const Icon = serviceIcons[index] ?? KeyIcon;
            return (
              <Link key={service.slug} href={`/services/${service.slug}`} className="surface-card surface-card-hover group flex flex-col p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cream-200 text-brand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-brand-900">{service.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{service.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                  Learn more
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Buyers / Sellers */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="surface-card p-6 sm:p-7">
            <p className="eyebrow">For buyers</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">
              Find the right property, not just any listing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              Want to buy a plot, house, villa or commercial property? Tell us your area, budget and requirement. When sellers share properties with RA Estate Agent, we contact suitable buyers and arrange the next step.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-700">
              {[
                "Plots, houses, villas and commercial property in Abbottabad, Mansehra, Qalandarabad & nearby areas",
                "Get matched with seller-shared opportunities after confirmation",
                "Site visits by appointment, including for overseas/out-of-city buyers",
                "Document checklist before token money or agreement",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/buyer-requirements" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800">
                Share buying requirement
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/services/buy-property" className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-brand-800 transition hover:border-brand-300">
                How buying works
              </Link>
            </div>
          </div>

          <div className="surface-card p-6 sm:p-7">
            <p className="eyebrow">For sellers</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">
              Sell with clear pricing and serious enquiries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              Want to sell your plot, house, villa or building? Contact RA Estate Agent with your property details. After confirmation, we can add your property to our website and connect you with interested buyers who contact us.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-700">
              {[
                "Sell plot, house, villa, shop or commercial building",
                "Send details/photos on WhatsApp ? we can add your property after confirmation",
                "When a buyer contacts us, we share matching seller properties and arrange discussion",
                "Support for owners living in another city or abroad",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/list-your-property" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800">
                List your property
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/services/sell-property" className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-brand-800 transition hover:border-brand-300">
                How selling works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Property types */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <p className="eyebrow">Plots, houses & commercial property</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">Buy or sell the property type you need</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-500">From residential plots and family houses to shops, plazas and commercial land ? we help you take the next step with a site visit and document checklist.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/services/plots", title: "Plots & land", text: "Residential, commercial and agricultural plots in Abbottabad, Mansehra and Qalandarabad.", Icon: PlotIcon },
            { href: "/services/houses-villas", title: "Houses & villas", text: "Buy or sell family homes, villas and constructed houses with practical guidance.", Icon: HomeIcon },
            { href: "/services/commercial-property", title: "Commercial property", text: "Shops, plazas, offices and commercial buildings for buyers and sellers.", Icon: BuildingIcon },
            { href: "/services/site-visits", title: "Site visits", text: "See the property in person before you decide. Appointments arranged around availability.", Icon: CalendarIcon },
          ].map(({ href, title, text, Icon }) => (
            <Link key={href} href={href} className="surface-card surface-card-hover group p-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cream-200 text-brand-700"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-brand-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{text}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">Explore <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Areas */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Areas we cover</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
                Local knowledge, area by area
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-500">
                Each area has its own access, plot patterns and price expectations. Open a page to see what
                buyers and sellers usually ask us.
              </p>
            </div>
            <Link
              href="/areas"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4"
            >
              View all areas
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="group rounded-2xl border border-line bg-cream-50 p-4 transition hover:border-gold-400/60 hover:bg-white"
              >
                <span className="flex items-center gap-2 text-sm font-bold text-brand-900">
                  <MapPinIcon className="h-4 w-4 text-gold-500" />
                  {area.shortName}
                </span>
                <span className="mt-2 block text-xs leading-relaxed text-ink-500">
                  {area.highlights[0]}
                </span>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-700">
                  Area guide
                  <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <p className="eyebrow">Why RA Estate Agent</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
          Straight answers, not sales pressure
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map(({ Icon, title, text }) => (
            <div key={title} className="surface-card p-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-brand-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process + lead form */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
              Four steps, no guesswork
            </h2>
            <ol className="mt-7 space-y-4">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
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
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold-400/40 bg-gold-300/15 p-4 text-xs leading-relaxed text-ink-700">
              <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" />
              <p>
                We provide property facilitation and general guidance, not legal certification or official
                valuation. Always verify title documents and take independent legal advice before paying.
              </p>
            </div>
          </div>

          <LeadForm
            heading="Start with your requirement"
            intro="Fill this in and we will open WhatsApp with your details ready to send. No account, no stored form data."
            context="Homepage"
            submitLabel="Send requirement on WhatsApp"
          />
        </div>
      </section>

      {/* Guides */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Guides</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
              Read before you commit
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-500">
              Practical, plain-language guides on plots, documents, valuation and buying from abroad.
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-brand-800 transition hover:border-brand-300"
          >
            All guides
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {featuredGuides.map((guide) => (
            <Link key={guide.slug} href={`/guides/${guide.slug}`} className="surface-card surface-card-hover group overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={guide.image} alt={guide.imageAlt} className="aspect-[16/10] w-full object-cover" />
              <div className="p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">
                  {guide.category} · {guide.readTime}
                </p>
                <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-brand-900">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{guide.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                  Read guide
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
              What clients ask us first
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              Still unsure about something? Send a WhatsApp message — a short question is enough to start.
            </p>
            <Link
              href="/faq"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4"
            >
              Read all FAQs
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <FaqAccordion faqs={HOME_FAQS.slice(0, 8)} />
        </div>
        <div className="mt-10">
          <h3 className="font-serif text-2xl font-semibold text-brand-900">اردو سوالات (Urdu FAQs)</h3>
          <p className="mt-2 text-sm text-ink-500">Simple answers in Urdu and English for common property questions.</p>
          <FaqAccordion faqs={URDU_FAQS} className="mt-5" />
        </div>
      </section>

      {/* Local SEO / intent */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
          <p className="eyebrow">Property searches we help with</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
            Buyers and sellers across the Abbottabad region
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-500">
            People contact RA Estate Agent for plots, houses, commercial property, site visits and document
            guidance. If your requirement is in or near our service areas, send it on WhatsApp and we’ll tell
            you the practical next step.
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-brand-900">Popular areas</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {AREAS.map((area) => (
                  <Link key={area.slug} href={`/areas/${area.slug}`} className="rounded-full border border-line bg-cream-50 px-3.5 py-2 text-xs font-bold text-brand-800 transition hover:border-gold-400/60 hover:bg-white">
                    {area.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-brand-900">Popular services</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICES.map((service) => (
                  <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-full border border-line bg-cream-50 px-3.5 py-2 text-xs font-bold text-brand-800 transition hover:border-gold-400/60 hover:bg-white">
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm text-ink-700">
            {[
              "Plots for sale in Abbottabad",
              "Houses for sale in Mansehra",
              "Property in Qalandarabad",
              "Commercial property in Abbottabad",
              "Buy property in Abbottabad",
              "Sell property in Mansehra",
              "Site visit and document support",
              "Overseas buyer coordination",
            ].map((item) => (
              <div key={item} className="flex gap-2.5 rounded-xl border border-line bg-cream-50 px-3 py-3">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Search phrases */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
          <p className="eyebrow">People search for</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">Property searches we can help with</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-500">Common searches from buyers and sellers across Abbottabad, Mansehra, Qalandarabad and nearby areas. Tap a service or area page to get started.</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-brand-900">High-demand property searches</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["plot for sale near Ayub Medical Complex Abbottabad","plot for sale Mirpur Abbottabad","property for sale in Abbottabad","plots for sale in Abbottabad","house for sale in Abbottabad","property dealer in Abbottabad","real estate agent Abbottabad","property for sale in Mansehra","plots for sale in Mansehra","house for sale in Mansehra","commercial property in Abbottabad","buy property in Abbottabad","sell property in Abbottabad","property in Qalandarabad","plots in Qalandarabad","property consultant Abbottabad","land for sale in Abbottabad","houses for sale in Abbottabad","property dealer Mansehra","real estate Abbottabad","property for sale KPK","property agent Abbottabad"].map((t)=>(
                  <span key={t} className="rounded-full border border-line bg-cream-50 px-3 py-1.5 text-xs font-semibold text-ink-700">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-brand-900">Buy / sell intent searches</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["buy plot in Abbottabad","sell plot in Abbottabad","buy house in Mansehra","sell house in Mansehra","5 marla plot for sale Abbottabad","10 marla plot for sale Abbottabad","1 kanal plot for sale Abbottabad","commercial plot for sale Abbottabad","shop for sale in Abbottabad","house for rent or sale Abbottabad","buy villa in Abbottabad","sell commercial property Abbottabad","agricultural land Mansehra","plot for sale near Mandian Abbottabad","house for sale in Qalandarabad","buy residential plot Mansehra","sell inherited property Abbottabad","property investment Abbottabad","office or shop for sale Abbottabad","buy land in Abbottabad Tehsil"].map((t)=>(
                  <span key={t} className="rounded-full border border-line bg-cream-50 px-3 py-1.5 text-xs font-semibold text-ink-700">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-brand-900">Specific buyer & seller needs</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["sell my house in Abbottabad","buy 5 marla house Abbottabad","sell plot in Qalandarabad","buy commercial building Mansehra","plot for sale near Ayub Medical College","house for sale in Jhangi Syedan","plot for sale in Kaghan Colony","buy home in Abbottabad Tehsil","sell shop in Abbottabad","property valuation in Abbottabad","property documents check Abbottabad","site visit for property Abbottabad","overseas Pakistani buy property Abbottabad from Saudi Arabia","buy plot in Abbottabad from UAE Oman","sell land near Havelian","family house for sale Mansehra","new house for sale Abbottabad","plot dealer near Mirpur Abbottabad","commercial plaza investment Abbottabad","list my property in Mansehra"].map((t)=>(
                  <span key={t} className="rounded-full border border-line bg-cream-50 px-3 py-1.5 text-xs font-semibold text-ink-700">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-brand-900">Local area searches</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["property in Mirpur Abbottabad","property in Jinnahabad Abbottabad","property in Jadoon Colony Abbottabad","property in Havelian","property in Nathia Gali","property in Murree","property in Naran Kaghan","plot in Jhangi Syedan Abbottabad","house in Kaghan Colony Abbottabad","property near Abbottabad Tehsil"].map((t)=>(
                  <span key={t} className="rounded-full border border-line bg-cream-50 px-3 py-1.5 text-xs font-semibold text-ink-700">{t}</span>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-gold-400/40 bg-gold-300/10 p-4 text-sm text-ink-700">
                <p className="font-bold text-brand-900">پراپرٹی خریدنا یا بیچنا چاہتے ہیں؟</p>
                <p className="mt-1">ایبٹ آباد، مانسہرہ، قلندرآباد اور قریبی علاقوں میں پلاٹ، گھر یا کمرشل پراپرٹی کی خرید و فروخت کے لیے واٹس ایپ کریں: <span className="font-semibold">0316 0539959</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
