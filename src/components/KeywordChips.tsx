import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";

export default function KeywordChips({
  searches,
  place,
  title = "Popular searches we help with",
}: {
  searches: string[];
  place: string;
  title?: string;
}) {
  return (
    <section className="mx-auto mt-14 w-full max-w-6xl px-4 sm:px-6">
      <div className="rounded-2xl border border-line bg-cream-100 p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-semibold text-brand-900">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-500">
          These are the kinds of enquiries we receive for {place}. Availability changes, so message us with
          your requirement and we will tell you what is currently realistic — without invented listings or
          guaranteed-price promises.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {searches.map((search) => (
            <li
              key={search}
              className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink-700"
            >
              {search}
            </li>
          ))}
        </ul>
        <a
          href={waLink(`Assalam o Alaikum RA Estate Agent! I am looking for property in ${place}. Please guide me on current options.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-brand-800"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Ask about current options in {place}
        </a>
      </div>
    </section>
  );
}
