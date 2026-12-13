import type { Faq } from "@/lib/faqs";
import { ChevronDownIcon } from "@/components/icons";

export default function FaqAccordion({ faqs, className = "" }: { faqs: Faq[]; className?: string }) {
  return (
    <div className={`divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white ${className}`}>
      {faqs.map((faq) => (
        <details key={faq.q} className="group">
          <summary className="flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-brand-900 transition hover:bg-cream-100 sm:text-base">
            {faq.q}
            <ChevronDownIcon className="h-5 w-5 shrink-0 text-brand-500 transition group-open:rotate-180" />
          </summary>
          <div className="px-5 pb-5 text-sm leading-relaxed text-ink-500">{faq.a}</div>
        </details>
      ))}
    </div>
  );
}
