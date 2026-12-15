import Link from "next/link";
import { SITE, telLink, waLink } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export default function CtaBand({
  title = "Ready to talk about your property?",
  text = "Send your requirement on WhatsApp for clear communication, market-based guidance, and negotiable property options ? whether you are buying, selling, or comparing plots, houses, villas, or buildings.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
      <div className="hero-canvas relative overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-12">
        <div className="hero-lines pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow !text-brand-200">No walk-in office · Site visits by appointment</p>
            <h2 className="mt-3 max-w-xl font-serif text-3xl font-semibold text-cream-50 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream-200/85">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-400 px-5 py-3.5 text-sm font-bold text-brand-950 transition hover:bg-gold-300"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp {SITE.phoneDisplay}
            </a>
            <a
              href={telLink()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3.5 text-sm font-bold text-cream-50 transition hover:bg-white/10"
            >
              <PhoneIcon className="h-4 w-4" />
              Call now
            </a>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-1 py-1 text-sm font-semibold text-cream-200/80 transition hover:text-gold-300"
            >
              See all services
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
