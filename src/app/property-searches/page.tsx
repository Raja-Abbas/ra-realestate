import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { AREAS } from "@/lib/areas";
import { SERVICES } from "@/lib/services";
import { waLink, telLink, SITE } from "@/lib/site";
import { ArrowRightIcon, CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Property Searches in Abbottabad, Mansehra & Qalandarabad",
  description: "Find property in Abbottabad, Mansehra, Qalandarabad and nearby areas. Browse common searches for plots, houses, commercial property, buying, selling and site visits with RA Estate Agent.",
  keywords: ["property searches Abbottabad","buy property Abbottabad","sell property Abbottabad","plots for sale Abbottabad","houses for sale Mansehra","property in Qalandarabad","RA Estate Agent","property dealer Abbottabad","real estate agent Mansehra","commercial property Abbottabad","plot for sale near Ayub Medical Complex Abbottabad","1 kanal plot for sale Abbottabad","Mirpur Road Abbottabad plot","house for sale Abbottabad","5 marla house for sale Abbottabad","10 marla plot Abbottabad","1 kanal house Abbottabad","commercial plot Mansehra Road Abbottabad","property dealer Mirpur Abbottabad","land for sale Havelian","plot for sale Jhangi Syedan","house for sale Jinnahabad Abbottabad","overseas Pakistani property Abbottabad","property agent Abbottabad WhatsApp number","sell my plot in Abbottabad","shop for sale Abbottabad","agricultural land Mansehra","real estate investment KPK","property near Ayub Medical College Abbottabad","plot for sale near Ayub Teaching Hospital Abbottabad"],
  alternates: { canonical: "/property-searches" },
  openGraph: { title: "Property Searches | RA Estate Agent", description: "Common property searches across Abbottabad, Mansehra, Qalandarabad and nearby areas.", url: "/property-searches", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "RA Estate Agent property searches" }] },
};

const groups = [
  { title: "Featured opportunity (live)", items: ["plot for sale near Ayub Medical Complex Abbottabad","plot for sale near Mirpur Healthcare Hospital Abbottabad","empty plot for sale Mirpur Abbottabad","land near Ayub Medical College Abbottabad","plot for sale Abbottabad 3.5 crore negotiable","big plot near main road Mirpur Abbottabad","buy plot Abbottabad from Saudi Arabia","buy plot Abbottabad from UAE Oman UK","overseas Pakistani property Abbottabad","plot for sale Abbottabad Pakistan contact"] },
  { title: "High-demand property searches", items: ["property for sale in Abbottabad","plots for sale in Abbottabad","house for sale in Abbottabad","property dealer in Abbottabad","real estate agent Abbottabad","property for sale in Mansehra","plots for sale in Mansehra","house for sale in Mansehra","commercial property in Abbottabad","buy property in Abbottabad","sell property in Abbottabad","property in Qalandarabad","plots in Qalandarabad","property consultant Abbottabad","land for sale in Abbottabad","houses for sale in Abbottabad","property dealer Mansehra","real estate Abbottabad","property for sale KPK","property agent Abbottabad"] },
  { title: "Buy / sell intent searches", items: ["buy plot in Abbottabad","sell plot in Abbottabad","buy house in Mansehra","sell house in Mansehra","5 marla plot for sale Abbottabad","10 marla plot for sale Abbottabad","1 kanal plot for sale Abbottabad","commercial plot for sale Abbottabad","shop for sale in Abbottabad","house for rent or sale Abbottabad","buy villa in Abbottabad","sell commercial property Abbottabad","agricultural land Mansehra","plot for sale near Mandian Abbottabad","house for sale in Qalandarabad","buy residential plot Mansehra","sell inherited property Abbottabad","property investment Abbottabad","office or shop for sale Abbottabad","buy land in Abbottabad Tehsil"] },
  { title: "Specific buyer & seller needs", items: ["sell my house in Abbottabad","buy 5 marla house Abbottabad","sell plot in Qalandarabad","buy commercial building Mansehra","plot for sale near Ayub Medical College","house for sale in Jhangi Syedan","plot for sale in Kaghan Colony","buy home in Abbottabad Tehsil","sell shop in Abbottabad","property valuation in Abbottabad","property documents check Abbottabad","site visit for property Abbottabad","overseas Pakistani buy property Abbottabad","buy plot on installments Abbottabad area","sell land near Havelian","family house for sale Mansehra","new house for sale Abbottabad","plot dealer near Mirpur Abbottabad","commercial plaza investment Abbottabad","list my property in Mansehra"] },
  { title: "Local area searches", items: ["property in Mirpur Abbottabad","property in Jinnahabad Abbottabad","property in Jadoon Colony Abbottabad","property in Havelian","property in Nathia Gali","property in Murree","property in Naran Kaghan","plot in Jhangi Syedan Abbottabad","house in Kaghan Colony Abbottabad","property near Abbottabad Tehsil"] },
];

const faqs = [
  { q: "Can RA Estate Agent help with these property searches?", a: "Yes. If you want to buy, sell, or ask about a plot, house, villa, shop, or commercial property in Abbottabad, Mansehra, Qalandarabad or nearby areas, send your requirement on WhatsApp and we will guide you on the next practical step." },
  { q: "What should I send on WhatsApp?", a: "Send your name, area, property type (plot/house/commercial), size, budget or expected price, and whether you want to buy or sell." },
  { q: "Do you guarantee a deal or ranking?", a: "No. We do not guarantee deals, prices, or legal outcomes. We provide honest property guidance, site visits by appointment, and document support. Buyers and sellers should independently verify documents before any transaction." },
];

export default function PropertySearchesPage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ name: "Property Searches in Abbottabad, Mansehra & Qalandarabad", description: "Common property searches for buying and selling plots, houses and commercial property across our service areas.", path: "/property-searches" }), breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Property searches", href: "/property-searches" }]), faqSchema(faqs)]} />
      <section className="border-b border-line bg-cream-100">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <Breadcrumbs items={[{ name: "Property searches", href: "/property-searches" }]} />
          <p className="eyebrow">Property searches</p>
          <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight text-brand-900 sm:text-5xl">Find the right property search ? then message us</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-500">Buyers and sellers across Abbottabad, Mansehra, Qalandarabad and nearby areas use searches like these. If your need matches any of them, RA Estate Agent can help you with the next step.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800"><WhatsAppIcon className="h-5 w-5" /> WhatsApp your requirement</a>
            <a href={telLink()} className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3.5 text-sm font-bold text-brand-800 transition hover:border-brand-300"><PhoneIcon className="h-4 w-4" /> Call {SITE.phoneDisplay}</a>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-6 rounded-3xl border border-gold-400/40 bg-gold-300/10 p-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-700">Featured opportunity</p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-900">Empty plot for sale near Ayub Medical Complex, Mirpur Abbottabad</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-700">Around 1 kanal or above (confirm exact size). About 5 minute walk from Mirpur Road, normal car access. Asking around PKR 3.5 crore (negotiable). Contact for photos and site visit.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/properties/plot-near-ayub-medical-complex-mirpur-abbottabad" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-bold text-cream-50 transition hover:bg-brand-800">View details <ArrowRightIcon className="h-4 w-4" /></Link>
            <a href={waLink("Assalam o Alaikum RA Estate Agent, I am interested in the plot near Ayub Medical Complex Mirpur Abbottabad (PKR 3.5 crore). Please share details.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-brand-800 transition hover:border-brand-300"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title} className="surface-card p-6">
              <h2 className="font-serif text-2xl font-semibold text-brand-900">{group.title}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-line bg-cream-50 px-3 py-1.5 text-xs font-semibold text-ink-700">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="surface-card p-6">
            <p className="eyebrow">Popular areas</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {AREAS.map((area) => <Link key={area.slug} href={'/areas/' + area.slug} className="rounded-full border border-line bg-cream-50 px-3.5 py-2 text-xs font-bold text-brand-800 transition hover:border-gold-400/60">{area.name}</Link>)}
            </div>
          </div>
          <div className="surface-card p-6">
            <p className="eyebrow">Popular services</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SERVICES.map((service) => <Link key={service.slug} href={'/services/' + service.slug} className="rounded-full border border-line bg-cream-50 px-3.5 py-2 text-xs font-bold text-brand-800 transition hover:border-gold-400/60">{service.name}</Link>)}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
          <p className="eyebrow">???? ??? ????? ????</p>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-900">????? ??? ?? ????? ??????? ??????</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-600">???? ??? ?? ?????: ???? ?????? ??????/?????? ??????? ?? ???? ????? ??? ???/????? ?? ???? ????? ???????? ????????? ??? ????? ?????? ??? ??? ???? ????</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-ink-700">
            {["???? ????? ?????","??? ????? ?????","????/????? ???????","???? ??? ?????????","????????? ?? ???????"].map(x => <span key={x} className="inline-flex items-center gap-2 rounded-xl border border-line bg-cream-50 px-3 py-2"><CheckIcon className="h-4 w-4 text-brand-600" />{x}</span>)}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-brand-900 sm:text-3xl">Quick answers</h2>
        <div className="mt-5 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="surface-card group p-5">
              <summary className="cursor-pointer list-none text-base font-bold text-brand-900">{faq.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand title="Found the search that matches your need?" text="Send the area, property type, size and budget on WhatsApp. We?ll reply with the next practical step." />
    </>
  );
}
