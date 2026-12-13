import { SITE, telLink, waLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export default function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream-50/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2 px-3 py-2.5">
        <a
          href={telLink()}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-3 py-3 text-sm font-bold text-brand-800"
        >
          <PhoneIcon className="h-4 w-4" />
          Call now
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-3 py-3 text-sm font-bold text-cream-50"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
      <span className="sr-only">Call {SITE.phoneDisplay} or message on WhatsApp</span>
    </div>
  );
}
