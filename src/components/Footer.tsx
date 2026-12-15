import Link from "next/link";
import { AREAS } from "@/lib/areas";
import { SERVICES } from "@/lib/services";
import { SITE, telLink, waLink } from "@/lib/site";
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="mt-20 bg-brand-950 text-cream-200">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="" width={44} height={44} className="h-11 w-11" />
              <div>
                <p className="font-serif text-xl font-semibold text-cream-50">RA Estate Agent</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-300">
                  Property consultancy
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-200/80">
              Helping buyers and sellers with plots, houses, villas and commercial property in Abbottabad,
              Mansehra and Qalandarabad. Site visits by appointment.
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <a href={telLink()} className="flex items-center gap-2.5 text-cream-100 hover:text-gold-300">
                <PhoneIcon className="h-4 w-4 text-gold-400" />
                {SITE.phoneDisplay}
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-cream-100 hover:text-gold-300"
              >
                <WhatsAppIcon className="h-4 w-4 text-gold-400" />
                WhatsApp enquiries
              </a>
              <p className="flex items-center gap-2.5 text-cream-200/80">
                <ClockIcon className="h-4 w-4 text-gold-400" />
                {SITE.hours}
              </p>
              <p className="flex items-center gap-2.5 text-cream-200/80">
                <MapPinIcon className="h-4 w-4 text-gold-400" />
                Appointment and site-visit based
              </p>
              <a
                href={SITE.googleBusinessProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-cream-100 hover:text-gold-300"
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-gold-400 text-[10px] font-bold text-brand-950">G</span>
                Google profile & reviews
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-300">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/services", label: "All services" },
                { href: "/areas", label: "Service areas" },
                { href: "/guides", label: "Guides" },
                { href: "/about", label: "About us" },
                { href: "/faq", label: "FAQs" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-cream-200/80 hover:text-gold-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-300">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-cream-200/80 hover:text-gold-300">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-300">Areas</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {AREAS.map((area) => (
                <li key={area.slug}>
                  <Link href={`/areas/${area.slug}`} className="text-cream-200/80 hover:text-gold-300">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-cream-200/70">
          {SITE.disclaimer} RA Estate Agent is not a government registration office and does not provide legal
          certification or official valuation reports.
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-cream-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RA Estate Agent. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={SITE.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
              Google reviews
            </a>
            <Link href="/privacy" className="hover:text-gold-300">
              Privacy
            </Link>
            <Link href="/list-your-property" className="hover:text-gold-300">
              List your property
            </Link>
            <Link href="/buyer-requirements" className="hover:text-gold-300">
              Buyer requirements
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
