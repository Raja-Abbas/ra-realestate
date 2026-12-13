import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { GUIDES, getGuide } from "@/lib/guides";
import { SITE } from "@/lib/site";
import { ArrowRightIcon, CheckIcon, ClockIcon, DocumentIcon } from "@/components/icons";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: `/guides/${guide.slug}`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${guide.title} - RA Estate Agent`,
        },
      ],
      publishedTime: guide.date,
      modifiedTime: guide.updated,
    },
  };
}

function formatDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = guide.related
    .map((relatedSlug) => GUIDES.find((item) => item.slug === relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <JsonLd
        data={[
          articleSchema(guide),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Guides", href: "/guides" },
            { name: guide.title, href: `/guides/${guide.slug}` },
          ]),
          faqSchema(guide.faqs),
        ]}
      />

      <section className="border-b border-line bg-cream-100">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <Breadcrumbs
            items={[
              { name: "Guides", href: "/guides" },
              { name: guide.category, href: "/guides" },
            ]}
          />
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="eyebrow">
                {guide.category} · {guide.readTime}
              </p>
              <h1 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight text-brand-900 sm:text-4xl">
                {guide.h1}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-500">{guide.excerpt}</p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-ink-500">
                <span className="inline-flex items-center gap-1.5">
                  <DocumentIcon className="h-4 w-4 text-brand-500" />
                  By {SITE.name}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ClockIcon className="h-4 w-4 text-brand-500" />
                  Updated {formatDate(guide.updated)}
                </span>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={guide.image}
              alt={guide.imageAlt}
              className="aspect-[4/3] w-full rounded-3xl border border-line bg-white object-cover shadow-[0_30px_60px_-40px_rgba(10,43,32,0.5)]"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <article className="prose-custom max-w-none">
          {guide.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-base">
              {paragraph}
            </p>
          ))}

          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="mt-10 rounded-2xl border border-gold-400/40 bg-gold-300/15 p-5">
            <h2 className="!mt-0 !text-xl">Key takeaways</h2>
            <ul className="!mb-0">
              {guide.takeaways.map((item) => (
                <li key={item} className="flex gap-2.5 !pl-0">
                  <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-gold-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-8 rounded-xl border border-line bg-white p-4 text-xs leading-relaxed text-ink-500">
            This guide is general information for property buyers and sellers in Abbottabad, Mansehra and
            Qalandarabad. It is not legal, tax or financial advice. Verify current requirements with the
            relevant office and a qualified professional.
          </p>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24">
          <div className="surface-card p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Need help with this?</p>
            <h2 className="mt-2 font-serif text-xl font-semibold text-brand-900">
              Ask about your specific property
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Send the location, property type and what you are unsure about. We will reply with the practical
              next step.
            </p>
            <a
              href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
                `Assalam o Alaikum RA Estate Agent! I read your guide "${guide.title}" and have a question about a property.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-cream-50 transition hover:bg-brand-800"
            >
              Ask on WhatsApp
            </a>
          </div>

          <div className="surface-card p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Related guides</p>
            <ul className="mt-3 space-y-2.5">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/guides/${item.slug}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-line bg-cream-50 px-3.5 py-2.5 text-sm font-semibold text-brand-800 transition hover:border-brand-300 hover:bg-white"
                  >
                    {item.title}
                    <ArrowRightIcon className="h-4 w-4 shrink-0 text-brand-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-brand-900">Questions about this topic</h2>
        <FaqAccordion faqs={guide.faqs} className="mt-5" />
      </section>

      <CtaBand
        title="Want a second opinion on a property?"
        text="We can review the location, access and the documents a seller has shared, and tell you which questions to ask before you commit."
      />
    </>
  );
}
