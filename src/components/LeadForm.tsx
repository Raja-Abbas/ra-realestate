"use client";

import { useId, useState } from "react";
import { AREA_OPTIONS, PROPERTY_TYPES, waLink } from "@/lib/site";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/icons";

export type LeadFormProps = {
  heading?: string;
  intro?: string;
  defaultIntent?: "Buy" | "Sell" | "Investment guidance" | "General question";
  context?: string;
  submitLabel?: string;
  className?: string;
};

export default function LeadForm({
  heading = "Tell us what you need",
  intro = "Share a few details and we will open WhatsApp with a prepared message. Nothing is stored on this website.",
  defaultIntent = "Buy",
  context,
  submitLabel = "Send on WhatsApp",
  className = "",
}: LeadFormProps) {
  const id = useId();
  const [done, setDone] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const lines = [
      "Assalam o Alaikum RA Estate Agent!",
      "",
      `I would like help with: ${value("intent")}`,
      `Name: ${value("name")}`,
      `Phone: ${value("phone")}`,
      `Property type: ${value("propertyType")}`,
      `Area: ${value("area")}`,
    ];

    if (value("budget")) lines.push(`Budget / expected price: ${value("budget")}`);
    if (value("notes")) lines.push("", `Details: ${value("notes")}`);
    if (context) lines.push("", `Page: ${context}`);

    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setDone(true);
  }

  const fieldClass =
    "mt-1.5 w-full rounded-xl border border-line bg-cream-50 px-3.5 py-2.5 text-sm text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-200";
  const labelClass = "text-xs font-bold uppercase tracking-[0.12em] text-ink-500";

  return (
    <div className={`surface-card p-5 sm:p-7 ${className}`}>
      <h3 className="font-serif text-2xl font-semibold text-brand-900">{heading}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-500">{intro}</p>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className={labelClass}>
              Your name
            </label>
            <input
              id={`${id}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Full name"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className={labelClass}>
              Phone or WhatsApp
            </label>
            <input
              id={`${id}-phone`}
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              placeholder="03xx xxxxxxx"
              className={fieldClass}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-intent`} className={labelClass}>
              I want to
            </label>
            <select id={`${id}-intent`} name="intent" defaultValue={defaultIntent} className={fieldClass}>
              <option>Buy</option>
              <option>Sell</option>
              <option>Investment guidance</option>
              <option>General question</option>
            </select>
          </div>
          <div>
            <label htmlFor={`${id}-type`} className={labelClass}>
              Property type
            </label>
            <select id={`${id}-type`} name="propertyType" defaultValue="Residential plot" className={fieldClass}>
              {PROPERTY_TYPES.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-area`} className={labelClass}>
              Preferred area
            </label>
            <select id={`${id}-area`} name="area" defaultValue="Abbottabad City" className={fieldClass}>
              {AREA_OPTIONS.map((area) => (
                <option key={area}>{area}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${id}-budget`} className={labelClass}>
              Budget or expected price <span className="font-medium normal-case tracking-normal">(optional)</span>
            </label>
            <input
              id={`${id}-budget`}
              name="budget"
              type="text"
              placeholder="e.g. 1.5 crore"
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-notes`} className={labelClass}>
            Anything else? <span className="font-medium normal-case tracking-normal">(optional)</span>
          </label>
          <textarea
            id={`${id}-notes`}
            name="notes"
            rows={3}
            placeholder="Plot size, timeline, location details, documents available…"
            className={fieldClass}
          />
        </div>

        <button
          type="submit"
          className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 text-sm font-bold text-cream-50 shadow-sm transition hover:bg-brand-800"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {submitLabel}
          <ArrowRightIcon className="h-4 w-4" />
        </button>

        <p className="text-xs leading-relaxed text-ink-400" aria-live="polite">
          {done
            ? "WhatsApp should have opened with your message. If it did not, message us directly on 0316 0539959."
            : "This opens WhatsApp on your device. The website itself does not save your details. Site visits are by appointment."}
        </p>
      </form>
    </div>
  );
}
