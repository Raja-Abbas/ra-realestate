import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { SITE, telLink } from "@/lib/site";
import { CheckIcon, ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

const title = "Plot for Sale Near Ayub Medical Complex Abbottabad | Mirpur Plot PKR 3.5 Crore";
const description = "Empty plot for sale near Mirpur Healthcare Hospital and Ayub Medical Complex, Abbottabad. Around 3-5 minute walk from main road. Asking price PKR 3.5 crore (negotiable). Contact RA Estate Agent for overseas and Pakistan buyers.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "plot for sale near Ayub Medical Complex Abbottabad","plot for sale near Mirpur Healthcare Hospital Abbottabad","plot for sale Mirpur Abbottabad","land for sale near Ayub Medical College Abbottabad","Ayub Medical Complex Abbottabad plot for sale","Mirpur Abbottabad plot for sale","empty plot for sale Abbottabad","residential plot Abbottabad for sale","commercial plot Abbottabad near Ayub","plot near main road Mirpur Abbottabad","big plot for sale Abbottabad","property for sale Abbottabad Mirpur","plot for sale Abbottabad 3.5 crore","buy plot in Abbottabad","Abbottabad plot for sale contact","RA Estate Agent plot Abbottabad","real estate Abbottabad plot","investment plot Abbottabad","plot near hospital Abbottabad","property in Abbottabad for overseas Pakistani","buy plot in Abbottabad from Saudi Arabia","buy plot in Abbottabad from Oman","buy property in Abbottabad from UAE","Pakistan property for overseas buyers","plot for sale Abbottabad Pakistan","Abbottabad property for sale Islamabad buyers","Abbottabad property for Karachi buyers","Abbottabad property for Lahore buyers","Abbottabad property for Peshawar buyers","plot for sale KPK Pakistan","property near Ayub Teaching Hospital Abbottabad","land for sale Mirpur Abbottabad","plot dealer Abbottabad","estate agent Abbottabad plots"
  ],
  alternates: { canonical: "/properties/plot-near-ayub-medical-complex-mirpur-abbottabad" },
  openGraph: {
    title,
    description,
    url: "/properties/plot-near-ayub-medical-complex-mirpur-abbottabad",
    images: [
      { url: "/images/property-mirpur-1.jpg", width: 1200, height: 900, alt: "Empty plot for sale near Ayub Medical Complex Mirpur Abbottabad" },
      { url: "/images/property-mirpur-2.jpg", width: 1200, height: 900, alt: "Plot near Mirpur Healthcare Hospital Abbottabad" },
    ],
  },
};

const faqs = [
  { q: "Where is this plot located?", a: "The plot is near Mirpur Healthcare Hospital and Ayub Medical Complex, Abbottabad (approx. coordinates 34.207810, 73.248446). It is around a 3-5 minute walk from the main road. Contact us for the exact location and site visit." },
  { q: "What is the asking price?", a: "The asking price is around PKR 3.5 crore, negotiable. Final price and terms are confirmed directly with the owner/seller." },
  { q: "What is the plot size?", a: "The size is shown in the shared images/details. Please contact RA Estate Agent on WhatsApp or call for the confirmed marla/kanal size and boundaries." },
  { q: "Can overseas Pakistanis buy this plot?", a: "Yes. Buyers from Saudi Arabia, UAE, Oman, UK, USA, and other countries can contact us on WhatsApp. We can share photos, location details, and arrange a site visit by appointment through a representative. All documents must be independently verified before any payment." },
  { q: "Can buyers from other cities of Pakistan contact?", a: "Yes. Buyers from Islamabad, Rawalpindi, Lahore, Karachi, Peshawar, Mansehra, Haripur, and anywhere in Pakistan can contact us for details and a site visit." },
  { q: "How do I visit or buy this plot?", a: "Message RA Estate Agent on WhatsApp or call 0316 0539959. We will share available details, confirm the size/price, and arrange a site visit by appointment." },
];

const images = [
  { src: "/images/property-mirpur-1.jpg", alt: "Empty plot for sale near Ayub Medical Complex Mirpur Abbottabad - view 1" },
  { src: "/images/property-mirpur-2.jpg", alt: "Empty plot for sale near Ayub Medical Complex Mirpur Abbottabad - view 2" },
  { src: "/images/property-mirpur-3.jpg", alt: "Plot for sale near Mirpur Healthcare Hospital Abbottabad - view 3" },
  { src: "/images/property-mirpur-4.jpg", alt: "Land for sale near Ayub Medical College Abbottabad - view 4" },
];

const cities = ["Abbottabad", "Islamabad", "Rawalpindi", "Lahore", "Karachi", "Peshawar", "Mansehra", "Haripur", "Faisalabad", "Multan", "Gujranwala", "Sialkot"];
const countries = ["Saudi Arabia", "UAE", "Oman", "Qatar", "Bahrain", "Kuwait", "UK", "USA", "Canada", "Australia"];

export default function PlotNearAyubPage() {
  const msg = encodeURIComponent("Assalam o Alaikum RA Estate Agent, I am interested in the plot for sale near Ayub Medical Complex / Mirpur Healthcare Hospital, Abbottabad (around PKR 3.5 crore). Please share size, exact location, and site visit details.");
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "WebPage", name: title, description, url: `${SITE.url}/properties/plot-near-ayub-medical-complex-mirpur-abbottabad`, inLanguage: "en-PK" },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Areas", item: `${SITE.url}/areas` },
          { "@type": "ListItem", position: 3, name: "Mirpur Abbottabad", item: `${SITE.url}/areas/mirpur-abbottabad` },
          { "@type": "ListItem", position: 4, name: "Plot near Ayub Medical Complex", item: `${SITE.url}/properties/plot-near-ayub-medical-complex-mirpur-abbottabad` },
        ] },
        { "@context": "https://schema.org", "@type": "RealEstateListing", name: "Empty plot for sale near Ayub Medical Complex, Mirpur Abbottabad", description, url: `${SITE.url}/properties/plot-near-ayub-medical-complex-mirpur-abbottabad`, datePosted: "2026-12-16", image: images.map((i) => `${SITE.url}${i.src}`), offers: { "@type": "Offer", priceCurrency: "PKR", price: "35000000", availability: "https://schema.org/InStock", description: "Asking price around PKR 3.5 crore, negotiable. Confirm final price on contact.", seller: { "@id": `${SITE.url}/#organization` } }, address: { "@type": "PostalAddress", streetAddress: "Near Mirpur Healthcare Hospital, Ayub Medical Complex area", addressLocality: "Abbottabad", addressRegion: "Khyber Pakhtunkhwa", postalCode: "22040", addressCountry: "PK" }, geo: { "@type": "GeoCoordinates", latitude: 34.20781042838072, longitude: 73.24844630181329 }, provider: { "@id": `${SITE.url}/#organization` } },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ]} />

      <section className="border-b border-line bg-cream-100">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <Breadcrumbs items={[{ name: "Areas", href: "/areas" }, { name: "Mirpur Abbottabad", href: "/areas/mirpur-abbottabad" }, { name: "Plot near Ayub Medical Complex", href: "/properties/plot-near-ayub-medical-complex-mirpur-abbottabad" }]} />
          <p className="eyebrow">Property opportunity · Mirpur, Abbottabad</p>
          <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight text-brand-900 sm:text-5xl">Empty plot for sale near Ayub Medical Complex, Mirpur Abbottabad</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-500">A large empty plot near Mirpur Healthcare Hospital / Ayub Medical Complex area, around a 3–5 minute walk from the main road. Suitable for buyers looking for a valuable location in Abbottabad. Buyers from Pakistan and overseas can contact for details.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`https://wa.me/${SITE.whatsappNumber}?text=${msg}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800"><WhatsAppIcon className="h-5 w-5" /> WhatsApp for details</a>
            <a href={telLink()} className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3.5 text-sm font-bold text-brand-800 transition hover:border-brand-300"><PhoneIcon className="h-4 w-4" /> Call {SITE.phoneDisplay}</a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-ink-500">
            <span className="inline-flex items-center gap-1.5"><MapPinIcon className="h-4 w-4 text-brand-500" />Mirpur / Ayub Medical Complex area</span>
            <span className="inline-flex items-center gap-1.5"><ClockIcon className="h-4 w-4 text-brand-500" />Site visit by appointment</span>
            <span className="inline-flex items-center gap-1.5"><CheckIcon className="h-4 w-4 text-brand-500" />Negotiable asking price</span>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {images.map((img) => (
                <div key={img.src} className="overflow-hidden rounded-2xl border border-line bg-cream-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink-500">Photos shared for this opportunity. Size/measurements can be confirmed on contact and during site visit.</p>
          </div>

          <div className="surface-card p-6">
            <p className="eyebrow">Plot details</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900">Asking price: PKR 3.5 Crore <span className="text-base font-sans font-semibold text-ink-500">(negotiable)</span></h2>
            <dl className="mt-5 space-y-3 text-sm">
              {([
                ["Location", "Near Mirpur Healthcare Hospital / Ayub Medical Complex, Abbottabad"],
                ["Access", "Around 3–5 minute walk from main road"],
                ["Plot type", "Empty plot (for sale)"],
                ["Size", "As shown in images / confirm marla/kanal on contact"],
                ["Price", "Around PKR 3.5 crore (negotiable)"],
                ["Availability", "Contact for current availability and details"],
                ["Coordinates", "34.207810, 73.248446"],
                ["Contact", "0316 0539959 (WhatsApp/Call)"],
              ] as const).map(([k, v]) => (
                <div key={k} className="flex gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                  <dt className="w-28 shrink-0 font-semibold text-brand-900">{k}</dt>
                  <dd className="text-ink-600">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-col gap-3">
              <a href={`https://wa.me/${SITE.whatsappNumber}?text=${msg}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800"><WhatsAppIcon className="h-5 w-5" /> Contact on WhatsApp</a>
              <a href={telLink()} className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3.5 text-sm font-bold text-brand-800 transition hover:border-brand-300"><PhoneIcon className="h-4 w-4" /> Call {SITE.phoneDisplay}</a>
              <a href="https://www.google.com/maps?q=34.20781042838072,73.24844630181329" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-cream-50 px-5 py-3 text-sm font-semibold text-brand-800 transition hover:bg-white"><MapPinIcon className="h-4 w-4" /> Open map location</a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink-500">Details shared for this opportunity. Buyers should independently verify ownership, documents, boundaries, size, and price before any payment.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
          <p className="eyebrow">Why this location</p>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Near Ayub Medical Complex, Mirpur Abbottabad</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {["Near Mirpur Healthcare Hospital and Ayub Medical Complex", "Around 3–5 minute walk from main road", "Empty plot — suitable for your own plan (subject to local rules/approvals)", "Asking price around PKR 3.5 crore (negotiable)", "Site visit by appointment", "Clear communication and document guidance"].map((item) => (
              <li key={item} className="flex gap-2.5 rounded-xl border border-line bg-cream-50 px-4 py-3 text-sm text-ink-700"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="surface-card p-6">
            <p className="eyebrow">For buyers in Pakistan</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900">Buyers from major cities can contact</h2>
            <p className="mt-2 text-sm text-ink-500">Interested in this Abbottabad plot? Contact us from any city for details and site visit.</p>
            <div className="mt-4 flex flex-wrap gap-2">{cities.map((c) => <span key={c} className="rounded-full border border-line bg-cream-50 px-3 py-1.5 text-xs font-semibold text-ink-700">{c}</span>)}</div>
          </div>
          <div className="surface-card p-6">
            <p className="eyebrow">For overseas Pakistanis</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900">Overseas buyers welcome</h2>
            <p className="mt-2 text-sm text-ink-500">Living abroad? Message on WhatsApp for photos, location, and site visit coordination. Documents must be verified independently.</p>
            <div className="mt-4 flex flex-wrap gap-2">{countries.map((c) => <span key={c} className="rounded-full border border-line bg-cream-50 px-3 py-1.5 text-xs font-semibold text-ink-700">{c}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">FAQs</h2>
        <div className="mt-5 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="surface-card group p-5">
              <summary className="cursor-pointer list-none text-base font-bold text-brand-900">{faq.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="surface-card p-6">
          <h2 className="font-serif text-2xl font-semibold text-brand-900">Related pages</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/areas/mirpur-abbottabad" className="rounded-full border border-line bg-cream-50 px-4 py-2 text-sm font-bold text-brand-800 hover:border-gold-400/60">Mirpur Abbottabad area</Link>
            <Link href="/services/plots" className="rounded-full border border-line bg-cream-50 px-4 py-2 text-sm font-bold text-brand-800 hover:border-gold-400/60">Plots & land service</Link>
            <Link href="/buyer-requirements" className="rounded-full border border-line bg-cream-50 px-4 py-2 text-sm font-bold text-brand-800 hover:border-gold-400/60">Send buyer requirement</Link>
            <Link href="/contact" className="rounded-full border border-line bg-cream-50 px-4 py-2 text-sm font-bold text-brand-800 hover:border-gold-400/60">Contact RA Estate Agent</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Interested in this plot near Ayub Medical Complex?" text="Call or WhatsApp RA Estate Agent for size, price discussion, and site visit. Asking price around PKR 3.5 crore (negotiable)." />
    </>
  );
}
