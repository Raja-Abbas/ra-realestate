import Link from "next/link";
import { SITE, waLink } from "@/lib/site";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/icons";

export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  primaryHref = waLink(),
  primaryLabel = "Chat on WhatsApp",
  secondaryHref,
  secondaryLabel,
  note,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string | string[];
  image?: string;
  imageAlt?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  note?: string;
  children?: React.ReactNode;
}) {
  const paragraphs = Array.isArray(intro) ? intro : [intro];

  return (
    <section className="relative overflow-hidden border-b border-line bg-cream-100">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight text-brand-900 sm:text-4xl lg:text-[2.9rem]">
            {title}
          </h1>
          <div className="mt-4 max-w-2xl space-y-3 text-sm leading-relaxed text-ink-500 sm:text-base">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={primaryHref}
              target={primaryHref.startsWith("http") ? "_blank" : undefined}
              rel={primaryHref.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-cream-50 shadow-sm transition hover:bg-brand-800"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {primaryLabel}
            </a>
            {secondaryHref && secondaryLabel && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold text-brand-800 transition hover:border-brand-300"
              >
                {secondaryLabel}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            )}
          </div>
          {note && <p className="mt-4 text-xs font-medium text-ink-400">{note}</p>}
          {children}
        </div>

        {image && (
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_60px_-40px_rgba(10,43,32,0.55)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={imageAlt ?? ""} className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="absolute -bottom-4 left-4 rounded-xl border border-line bg-white px-4 py-2.5 text-xs font-semibold text-brand-800 shadow-sm sm:left-6">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gold-500 align-middle" />
              {SITE.hoursShort} · Site visits by appointment
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
