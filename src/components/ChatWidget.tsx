"use client";

import { useState } from "react";
import { SITE, waLink } from "@/lib/site";

type QA = { q: string; a: string };

const QAS: QA[] = [
  {
    q: "Is this plot available?",
    a: "For current availability of the Mirpur/Ayub Medical Complex plot (or any other requirement), please contact us on WhatsApp or call. We’ll confirm the latest details.",
  },
  {
    q: "What is the plot price & size?",
    a: "The featured Mirpur plot is around 1 kanal or above with asking price around PKR 3.5 crore (negotiable). Exact size and final terms are confirmed on contact/site visit.",
  },
  {
    q: "Do you deal in Abbottabad/Mansehra?",
    a: "Yes. RA Estate Agent handles property enquiries in Abbottabad, Mansehra, Qalandarabad and nearby areas including Mirpur, Jhangi Syedan, and Havelian.",
  },
  {
    q: "How can I buy from overseas?",
    a: "Overseas Pakistanis (Saudi Arabia, UAE, Oman, UK, USA etc.) can contact us on WhatsApp. We can share photos, location details, and arrange a site visit through a local representative. Documents should be verified independently.",
  },
  {
    q: "Do you have an office visit?",
    a: "There is no walk-in office. We handle enquiries 24/7 by call/WhatsApp and arrange site visits/meetings by appointment.",
  },
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-36">
      {open && (
        <div className="mb-3 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
          <div className="flex items-start justify-between gap-3 bg-brand-900 px-4 py-3 text-cream-50">
            <div>
              <p className="text-sm font-bold">RA Estate Agent Help</p>
              <p className="mt-0.5 text-[11px] text-brand-100">Quick answers • Contact on WhatsApp for details</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-md px-2 py-1 text-brand-100 hover:bg-brand-800 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-3">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-400">Common questions</p>
            <div className="space-y-2">
              {QAS.map((item, i) => (
                <div key={item.q} className="rounded-xl border border-line bg-cream-50">
                  <button
                    type="button"
                    onClick={() => setActive(active === i ? null : i)}
                    className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-semibold text-brand-900"
                  >
                    <span>{item.q}</span>
                    <span className="text-ink-400">{active === i ? "−" : "+"}</span>
                  </button>
                  {active === i && (
                    <p className="border-t border-line px-3 py-2.5 text-xs leading-relaxed text-ink-600">{item.a}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-xl border border-gold-400/40 bg-gold-300/10 p-3">
              <p className="text-xs font-semibold text-brand-900">Need exact details / site visit?</p>
              <p className="mt-1 text-[11px] leading-relaxed text-ink-600">
                For price negotiation, exact plot size, documents, or site visit, contact us directly.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href={waLink("Assalam o Alaikum RA Estate Agent, I need details about a property. Please guide me.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-[#25D366] px-3 py-2 text-xs font-bold text-white transition hover:brightness-95"
                >
                  Continue on WhatsApp ({SITE.phoneDisplay})
                </a>
                <a
                  href={`tel:${SITE.phoneE164}`}
                  className="inline-flex items-center justify-center rounded-lg border border-line bg-white px-3 py-2 text-xs font-bold text-brand-800 transition hover:border-brand-300"
                >
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close help chat" : "Open help chat"}
        className="ml-auto flex h-12 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-bold text-brand-900 shadow-lg transition hover:border-brand-300 hover:bg-cream-50"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-700 text-[11px] text-white">?</span>
        <span>{open ? "Close" : "Help"}</span>
      </button>
    </div>
  );
}
