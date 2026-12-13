import { SITE, waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp ${SITE.phoneDisplay}`}
      className="fixed bottom-20 right-4 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:shadow-xl md:inline-flex"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="sr-only">WhatsApp RA Estate Agent</span>
    </a>
  );
}
