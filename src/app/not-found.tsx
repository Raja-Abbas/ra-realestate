import Link from "next/link";
import { ArrowRightIcon, HomeIcon, PhoneIcon } from "@/components/icons";
import { SITE, telLink } from "@/lib/site";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-brand-900 sm:text-5xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-500">
        The link may be old or mistyped. Start from the homepage, browse our property services or call us on{" "}
        {SITE.phoneDisplay}.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-cream-50 transition hover:bg-brand-800"
        >
          <HomeIcon className="h-4 w-4" />
          Go to homepage
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold text-brand-800 transition hover:border-brand-300"
        >
          Browse services
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <a
          href={telLink()}
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold text-brand-800 transition hover:border-brand-300"
        >
          <PhoneIcon className="h-4 w-4" />
          Call now
        </a>
      </div>
    </section>
  );
}
