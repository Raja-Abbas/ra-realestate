import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import FaqAccordion from "@/components/FaqAccordion";
import LeadForm from "@/components/LeadForm";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { CONTACT_FAQS } from "@/lib/faqs";
import { SITE, telLink, waLink } from "@/lib/site";
import {
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact Us | Abbottabad & Mansehra",
  description:
    "Contact RA Estate Agent on WhatsApp or call 0316 0539959. Open 24 hours, 7 days a week. Site visits and meetings are by appointment across Abbottabad, Mansehra and Qalandarabad.",
  keywords: [
    "contact RA Estate Agent",
    "RA Estate Agent phone number",
    "estate agent contact Abbottabad",
    "property dealer contact Abbottabad",
    "real estate agent Abbottabad contact",
    "property consultant Abbottabad contact",
    "WhatsApp property dealer Abbottabad",
    "property enquiry Abbottabad",
    "property site visit appointment Abbottabad",
    "property appointment Mansehra",
    "property appointment Qalandarabad",
    "call property dealer Abbottabad",
    "estate agent phone number Abbottabad",
    "real estate agent phone number Abbottabad",
    "property help Abbottabad",
    "property advice Abbottabad",
    "contact property agent Mansehra",
    "contact property agent Qalandarabad",
    "24 hour property dealer Abbottabad",
    "appointment based estate agent Abbottabad",
    "property meeting Abbottabad",
    "property consultation Abbottabad",
    "site visit booking Abbottabad",
    "buy property enquiry Abbottabad",
    "sell property enquiry Abbottabad",
    "property guidance contact",
    "RA Estate Agent WhatsApp",
    "Abbottabad property contact",
    "Mansehra property contact",
    "Qalandarabad property contact",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact RA Estate Agent | 0316 0539959",
    description:
      "WhatsApp or call 0316 0539959. Open 24 hours, 7 days. Site visits by appointment in Abbottabad, Mansehra and Qalandarabad.",
    url: "/contact",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RA Estate Agent - contact 0316 0539959" }],
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE.url}/contact#page`,
  name: "Contact RA Estate Agent",
  url: `${SITE.url}/contact`,
  description:
    "Contact details for RA Estate Agent, a property consultancy serving Abbottabad, Mansehra and Qalandarabad.",
  mainEntity: { "@id": `${SITE.url}/#organization` },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[contactSchema, breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]), faqSchema(CONTACT_FAQS)]} />

      <section className="border-b border-line bg-cream-100">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight text-brand-900 sm:text-5xl">
            Let&apos;s talk about your property
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-500">
            WhatsApp is the quickest way to reach us. Share the area, property type and what you want to do —
            buy, sell or simply understand the market. We will reply with the next practical step.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card surface-card-hover flex items-start gap-3 p-4"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">
                  WhatsApp
                </span>
                <span className="mt-0.5 block text-sm font-bold text-brand-900">{SITE.phoneDisplay}</span>
              </span>
            </a>
            <a href={telLink()} className="surface-card surface-card-hover flex items-start gap-3 p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Call</span>
                <span className="mt-0.5 block text-sm font-bold text-brand-900">{SITE.phoneDisplay}</span>
              </span>
            </a>
            <div className="surface-card flex items-start gap-3 p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <ClockIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Hours</span>
                <span className="mt-0.5 block text-sm font-bold text-brand-900">{SITE.hours}</span>
              </span>
            </div>
            <div className="surface-card flex items-start gap-3 p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">
                  Location
                </span>
                <span className="mt-0.5 block text-sm font-bold text-brand-900">
                  No walk-in office · By appointment
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:items-start">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">What happens after you message</h2>
          <ol className="mt-5 space-y-3">
            {[
              {
                title: "We read your requirement",
                text: "If anything important is missing — budget, area, property type or timeline — we ask for it.",
              },
              {
                title: "We reply with a realistic view",
                text: "That may be a shortlist, a few questions, or an honest note that the requirement is difficult at that budget.",
              },
              {
                title: "We schedule a visit if it fits",
                text: "Site visits are arranged around your availability and the seller's. For remote buyers, we can start with a live walkthrough.",
              },
              {
                title: "We agree the next step in writing",
                text: "Any fee, scope or offer discussion is confirmed clearly so there are no surprises later.",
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

          <div className="mt-8 rounded-2xl border border-line bg-cream-100 p-5 sm:p-6">
            <h2 className="font-serif text-xl font-semibold text-brand-900">Helpful details to include</h2>
            <ul className="mt-3 grid gap-2 text-sm text-ink-700 sm:grid-cols-2">
              {[
                "Buy or sell",
                "Property type and size",
                "Preferred area",
                "Budget or expected price",
                "Timeline",
                "Documents available (for sellers)",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-2xl border border-gold-400/40 bg-gold-300/15 p-5 text-xs leading-relaxed text-ink-700">
            <p className="font-bold text-brand-900">A note on 24/7 hours</p>
            <p className="mt-1.5">
              You can send a message at any time. Replies are handled as soon as possible; an immediate response
              at every moment is not guaranteed. Site visits are scheduled by appointment.
            </p>
          </div>
        </div>

        <div className="space-y-5 lg:sticky lg:top-24">
          <LeadForm
            heading="Send an enquiry"
            intro="Complete the details and we will open WhatsApp with your message ready to send. Nothing is stored on this website."
            defaultIntent="General question"
            context="Contact page"
            submitLabel="Open WhatsApp with my message"
          />
          <div className="surface-card p-5 text-sm leading-relaxed text-ink-500">
            <p className="font-bold text-brand-900">Prefer to call?</p>
            <p className="mt-1.5">
              Call{" "}
              <a href={telLink()} className="font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4">
                {SITE.phoneDisplay}
              </a>
              . If the line is busy, send a WhatsApp message with your name and requirement and we will get back
              to you.
            </p>
            <p className="mt-3">
              <a href={SITE.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4">View our Google profile &amp; reviews</a>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Contact questions</h2>
        <FaqAccordion faqs={CONTACT_FAQS} className="mt-5" />
      </section>

      <CtaBand
        title="One message is enough to start"
        text="Send your name, the area and whether you want to buy or sell. We will take it from there."
      />
    </>
  );
}
