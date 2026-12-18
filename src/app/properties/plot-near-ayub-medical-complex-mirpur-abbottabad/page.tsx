import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { SITE, telLink, waLink } from "@/lib/site";
import PropertyGallery from "@/components/PropertyGallery";
import { CheckIcon, ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

const title = "Plot for Sale Near Ayub Medical Complex Mirpur Abbottabad | Around 1 Kanal";
const description =
  "Empty plot for sale near Ayub Medical Complex and Mirpur Healthcare Hospital, Mirpur Abbottabad. Around 1 kanal or above, about 5-minute walk from Mirpur Road, normal car access. Asking PKR 3.5 crore (negotiable). Contact RA Estate Agent for visit and details.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "plot for sale near Ayub Medical Complex Abbottabad",
    "1 kanal plot for sale near Ayub Medical Complex",
    "plot for sale near Mirpur Healthcare Hospital Abbottabad",
    "empty plot for sale Mirpur Abbottabad",
    "land for sale near Ayub Medical College Abbottabad",
    "Ayub Medical Complex Abbottabad plot for sale",
    "Mirpur Abbottabad plot for sale",
    "1 kanal plot for sale Abbottabad",
    "plot near Mirpur Road Abbottabad",
    "Mirpur Road Abbottabad plot for sale",
    "property for sale Abbottabad Mirpur",
    "plot for sale Abbottabad 3.5 crore",
    "buy plot in Abbottabad",
    "sell plot in Mirpur Abbottabad",
    "Abbottabad plot for sale contact number",
    "RA Estate Agent plot Abbottabad",
    "Abbottabad real estate agent contact number",
    "investment plot Abbottabad",
    "plot near hospital Abbottabad",
    "residential plot near Ayub Medical Complex",
    "land for sale Abbottabad KPK",
    "plot dealer near Ayub Medical Complex Abbottabad",
    "property dealer Mirpur Abbottabad",
    "buy land in Abbottabad Pakistan",
    "overseas Pakistani buy land Abbottabad",
    "buy plot in Abbottabad from Saudi Arabia",
    "buy plot in Abbottabad from UAE",
    "buy plot in Abbottabad from Oman",
    "UK overseas Pakistani property Abbottabad",
    "Islamabad buyers plot in Abbottabad",
    "Peshawar buyers property Abbottabad",
    "Karachi buyer property Abbottabad",
    "Lahore buyer plot Abbottabad",
    "property for sale near Mandian Abbottabad",
    "Mansehra Road Mirpur Abbottabad plot",
    "Kakul Road Abbottabad plot for sale",
    "Havelian Abbottabad property investment",
    "plot for sale near Ayub Teaching Hospital Abbottabad",
    "commercial or residential plot Abbottabad Mirpur",
    "contact owner agent for plot Abbottabad",
  ],
  alternates: { canonical: "/properties/plot-near-ayub-medical-complex-mirpur-abbottabad" },
  openGraph: {
    title,
    description,
    url: "/properties/plot-near-ayub-medical-complex-mirpur-abbottabad",
    images: [
      { url: "/images/property-mirpur-1.jpg", width: 1200, height: 900, alt: "Empty plot for sale near Ayub Medical Complex Mirpur Abbottabad" },
      { url: "/images/property-mirpur-2.jpg", width: 1200, height: 900, alt: "Plot near Mirpur Healthcare Hospital Abbottabad - site view" },
    ],
  },
};

const faqs = [
  {
    q: "Where is this plot located?",
    a: "The plot is near Mirpur Healthcare Hospital and Ayub Medical Complex, Mirpur, Abbottabad (approx. coordinates 34.207810, 73.248446). It is about a 5-minute walk from Mirpur Road. Contact RA Estate Agent for the exact pin location and a site visit.",
  },
  {
    q: "What is the asking price of the plot?",
    a: "The asking price is around PKR 3.5 crore (PKR 35,000,000), negotiable. Final price and terms are confirmed directly during discussion with the seller/owner side.",
  },
  {
    q: "What is the plot size?",
    a: "The plot is around 1 kanal or above (as shared). Please contact RA Estate Agent to confirm the exact marla/kanal size, boundaries, and on-ground measurements before making any decision.",
  },
  {
    q: "Is there car access to the plot?",
    a: "Yes, normal car access is available as shared. The exact street width, approach route, and access details can be confirmed during a site visit.",
  },
  {
    q: "Is this plot suitable for a house or other use?",
    a: "It is an empty plot in a good Mirpur/AMC-area location and may suit a buyer’s own plan, subject to local rules, approvals, and site suitability. Please verify permitted use with the relevant authorities before purchase.",
  },
  {
    q: "How can I book a site visit?",
    a: "Call or WhatsApp RA Estate Agent at 0316 0539959. We will share available details and arrange a site visit by appointment.",
  },
  {
    q: "What documents should I verify before buying?",
    a: "Before any payment, independently verify ownership/title documents, boundaries, access, utilities, taxes/dues (if any), and local approvals with a legal advisor. RA Estate Agent can help coordinate the visit and discussion, but legal verification must be independent.",
  },
  {
    q: "Can overseas Pakistanis or buyers from other cities contact?",
    a: "Yes. Buyers from Islamabad, Rawalpindi, Lahore, Karachi, Peshawar, or overseas (including Saudi Arabia, UAE, Oman, UK, and USA) can contact us on WhatsApp for photos, location details, and to coordinate a site visit through a local representative.",
  },
  {
    q: "I am a property owner. Can I list my plot/house/villa for sale?",
    a: "Yes. Property owners can contact RA Estate Agent on WhatsApp with location, property type, size, demand/price, and photos. After confirmation, we can add the property details on our website and connect with interested buyers.",
  },
  {
    q: "How does RA Estate Agent connect buyers and sellers?",
    a: "Sellers share property details with RA Estate Agent. We review the details, confirm what can be shared, and then connect serious buyers who contact us. Site visits and discussions are arranged by appointment.",
  },
];

const images = [
  { src: "/images/property-mirpur-1.jpg", alt: "Empty plot for sale near Ayub Medical Complex, Mirpur Abbottabad - ground view" },
  { src: "/images/property-mirpur-2.jpg", alt: "Open land plot near Mirpur Healthcare Hospital Abbottabad - surroundings view" },
  { src: "/images/property-mirpur-3.jpg", alt: "Plot location near Ayub Medical Complex Abbottabad - road and access view" },
  { src: "/images/property-mirpur-4.jpg", alt: "Empty plot in Mirpur Abbottabad near Ayub Medical College area - site view" },
];

export default function PlotNearAyubPage() {
  const buyerMsg = encodeURIComponent(
    "Assalam o Alaikum RA Estate Agent, I am interested in the empty plot (around 1 kanal or above) near Ayub Medical Complex / Mirpur Healthcare Hospital, Abbottabad (asking around PKR 3.5 crore). Please share exact size, location, documents, and site visit details."
  );
  const sellerMsg = encodeURIComponent(
    "Assalam o Alaikum RA Estate Agent, I want to sell/list my property. Area: ____. Property type (plot/house/villa/building): ____. Size: ____. Demand: ____. Please guide me."
  );
  const buyerWa = `https://wa.me/${SITE.whatsappNumber}?text=${buyerMsg}`;
  const sellerWa = waLink("Assalam o Alaikum RA Estate Agent, I want to sell/list my property. Area: ____. Property type (plot/house/villa/building): ____. Size: ____. Demand: ____. Please guide me.");

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: title,
            description,
            url: `${SITE.url}/properties/plot-near-ayub-medical-complex-mirpur-abbottabad`,
            inLanguage: "en-PK",
            about: { "@type": "Place", name: "Mirpur, Abbottabad" },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
              { "@type": "ListItem", position: 2, name: "Areas", item: `${SITE.url}/areas` },
              { "@type": "ListItem", position: 3, name: "Mirpur Abbottabad", item: `${SITE.url}/areas/mirpur-abbottabad` },
              { "@type": "ListItem", position: 4, name: "Plot near Ayub Medical Complex", item: `${SITE.url}/properties/plot-near-ayub-medical-complex-mirpur-abbottabad` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "RealEstateListing",
            name: "Empty plot (around 1 kanal or above) for sale near Ayub Medical Complex, Mirpur Abbottabad",
            description,
            url: `${SITE.url}/properties/plot-near-ayub-medical-complex-mirpur-abbottabad`,
            datePosted: "2026-12-16",
            image: images.map((i) => `${SITE.url}${i.src}`),
            offers: {
              "@type": "Offer",
              priceCurrency: "PKR",
              price: "35000000",
              availability: "https://schema.org/InStock",
              description: "Asking price around PKR 3.5 crore, negotiable. Confirm final price and terms on contact.",
              url: `${SITE.url}/properties/plot-near-ayub-medical-complex-mirpur-abbottabad`,
              seller: { "@id": `${SITE.url}/#organization` },
            },
            address: {
              "@type": "PostalAddress",
              streetAddress: "Near Mirpur Healthcare Hospital, Ayub Medical Complex area, Mirpur Road",
              addressLocality: "Abbottabad",
              addressRegion: "Khyber Pakhtunkhwa",
              postalCode: "22040",
              addressCountry: "PK",
            },
            geo: { "@type": "GeoCoordinates", latitude: 34.20781042838072, longitude: 73.24844630181329 },
            provider: { "@id": `${SITE.url}/#organization` },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />

      <section className="border-b border-line bg-cream-100">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <Breadcrumbs
            items={[
              { name: "Areas", href: "/areas" },
              { name: "Mirpur Abbottabad", href: "/areas/mirpur-abbottabad" },
              { name: "Plot near Ayub Medical Complex", href: "/properties/plot-near-ayub-medical-complex-mirpur-abbottabad" },
            ]}
          />
          <p className="eyebrow">Property opportunity · Mirpur, Abbottabad</p>
          <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight text-brand-900 sm:text-5xl">
            Empty Plot for Sale Near Ayub Medical Complex, Mirpur Abbottabad
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-500">
            A well-located empty plot (around 1 kanal or above, exact size to be confirmed) near Mirpur Healthcare Hospital and Ayub Medical Complex. About a 5-minute walk from Mirpur Road with normal car access. Interested buyers and property owners can contact RA Estate Agent for details, site visit, or to list a property.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={buyerWa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp for plot details
            </a>
            <a href={telLink()} className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3.5 text-sm font-bold text-brand-800 transition hover:border-brand-300">
              <PhoneIcon className="h-4 w-4" /> Call {SITE.phoneDisplay}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-ink-500">
            <span className="inline-flex items-center gap-1.5"><MapPinIcon className="h-4 w-4 text-brand-500" />Near Ayub Medical Complex, Mirpur</span>
            <span className="inline-flex items-center gap-1.5"><ClockIcon className="h-4 w-4 text-brand-500" />Site visit by appointment</span>
            <span className="inline-flex items-center gap-1.5"><CheckIcon className="h-4 w-4 text-brand-500" />Buyers & owners welcome to contact</span>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <PropertyGallery images={images} />
            <p className="mt-3 text-xs text-ink-500">Photos shared for this opportunity. Click any photo to enlarge. Contact us to confirm exact size, boundaries, access, and on-ground details.</p>
          </div>

          <div className="surface-card p-6">
            <p className="eyebrow">Plot details</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900">
              Asking price: PKR 3.5 Crore <span className="text-base font-sans font-semibold text-ink-500">(negotiable)</span>
            </h2>
            <dl className="mt-5 space-y-3 text-sm">
              {([
                ["Location", "Near Mirpur Healthcare Hospital / Ayub Medical Complex, Mirpur, Abbottabad"],
                ["Nearby road", "About 5-minute walk from Mirpur Road"],
                ["Access", "Normal car access available (confirm exact street/route on visit)"],
                ["Plot type", "Empty plot"],
                ["Size", "Around 1 kanal or above (confirm exact size on contact)"],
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
              <a href={buyerWa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800">
                <WhatsAppIcon className="h-5 w-5" /> I want to buy / enquire
              </a>
              <a href={telLink()} className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3.5 text-sm font-bold text-brand-800 transition hover:border-brand-300">
                <PhoneIcon className="h-4 w-4" /> Call {SITE.phoneDisplay}
              </a>
              <a href="https://www.google.com/maps?q=34.20781042838072,73.24844630181329" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-cream-50 px-5 py-3 text-sm font-semibold text-brand-800 transition hover:bg-white">
                <MapPinIcon className="h-4 w-4" /> Open map location
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink-500">
              For further discussion or to show interest, contact RA Estate Agent on WhatsApp/call. Please independently verify ownership/title documents, boundaries, access, utilities, and exact size before any payment. Site visits are by appointment.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="surface-card p-6">
            <p className="eyebrow">For buyers</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-900">Interested in this plot?</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              Contact RA Estate Agent for photos, location pin, size confirmation, price discussion, and site visit. We’ll share the available details and guide you on the next practical step.
            </p>
            <a href={buyerWa} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800">
              <WhatsAppIcon className="h-4 w-4" /> Contact as buyer
            </a>
          </div>
          <div className="surface-card p-6">
            <p className="eyebrow">For property owners</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-900">Want to sell your plot, house, or building?</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              Owners can send property details on WhatsApp (area, size, demand, photos, documents available). After confirmation, RA Estate Agent can add the property on the website and connect interested buyers.
            </p>
            <a href={sellerWa} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-brand-800 transition hover:border-brand-300">
              <WhatsAppIcon className="h-4 w-4" /> Contact as owner/seller
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
          <p className="eyebrow">Why this location</p>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Near Ayub Medical Complex & Mirpur Road, Abbottabad</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              "Near Mirpur Healthcare Hospital and Ayub Medical Complex area",
              "About 5-minute walk from Mirpur Road",
              "Normal car access available (confirm exact route/street on visit)",
              "Empty plot around 1 kanal or above (confirm exact size)",
              "Asking price around PKR 3.5 crore (negotiable, confirm on contact)",
              "Suitable for buyer’s own plan, subject to local rules/approvals",
              "Buyers from Abbottabad, other cities, or overseas can contact on WhatsApp",
              "Owners can also contact us to list/sell their property",
            ].map((item) => (
              <li key={item} className="flex gap-2.5 rounded-xl border border-line bg-cream-50 px-4 py-3 text-sm text-ink-700">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="surface-card p-6 sm:p-8">
          <p className="eyebrow">Buying from outside Abbottabad or abroad?</p>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900">Out-of-city and overseas buyers can enquire</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-600">
            Whether you are based in Islamabad, Rawalpindi, Lahore, Karachi, Peshawar, or living overseas in Saudi Arabia, UAE, Oman, UK, or the USA, you can contact RA Estate Agent on WhatsApp for photos, location details, and to arrange a site visit through a local representative. All documents and on-ground details should be independently verified before any payment.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Frequently asked questions</h2>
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
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
          <p className="eyebrow">Sell or buy with RA Estate Agent</p>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900">Owners and buyers can contact us</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-600">
            If you want to sell a plot, house, villa, or commercial building in Abbottabad, Mansehra, Qalandarabad or nearby areas, send your details on WhatsApp. After confirmation, we can add your property details on our website for interested buyers to see. If you are a buyer, send your requirement and we’ll contact you when a matching option is available.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={sellerWa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-cream-50 transition hover:bg-brand-800">
              <WhatsAppIcon className="h-4 w-4" /> Send property details
            </a>
            <Link href="/list-your-property" className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold text-brand-800 transition hover:border-brand-300">List your property</Link>
            <Link href="/buyer-requirements" className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold text-brand-800 transition hover:border-brand-300">I want to buy</Link>
          </div>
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

      <CtaBand
        title="Interested in this plot near Ayub Medical Complex?"
        text="Buyers and property owners can contact RA Estate Agent on WhatsApp/call for details, site visit, or to list a property. Asking around PKR 3.5 crore (negotiable)."
      />
    </>
  );
}
