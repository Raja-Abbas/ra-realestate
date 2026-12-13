import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE, telLink, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How RA Estate Agent handles information on this website. Forms prepare a WhatsApp message on your device and do not store your details in a site database.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Privacy", href: "/privacy" },
        ])}
      />

      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <Breadcrumbs items={[{ name: "Privacy", href: "/privacy" }]} />
        <p className="eyebrow">Privacy</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">Privacy policy</h1>
        <p className="mt-2 text-sm text-ink-500">Last updated: 13 December 2026</p>

        <div className="prose-custom mt-8">
          <h2>Who we are</h2>
          <p>
            This website is operated by {SITE.name}, a property consultancy serving Abbottabad, Mansehra and
            Qalandarabad. You can contact us on {SITE.phoneDisplay} or via{" "}
            <a href={waLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            .
          </p>

          <h2>What this website does with your information</h2>
          <p>
            The enquiry forms on this website run in your browser. When you submit a form, the site builds a
            prepared message and opens WhatsApp on your device. The website itself does not save your name,
            phone number or property details in a database, and it does not create an account for you.
          </p>
          <p>
            Once WhatsApp opens, the message is handled by WhatsApp (Meta) under its own privacy terms. Nothing is
            sent to us until you choose to press send in WhatsApp.
          </p>

          <h2>Analytics and cookies</h2>
          <p>
            This website does not currently use advertising cookies or third-party analytics scripts. If that
            changes, this page will be updated before or when the change takes effect.
          </p>
          <p>
            The site is hosted on Netlify. Like most hosting providers, Netlify may process standard server log
            information (such as IP address, browser type and requested page) to deliver and secure the site.
            See Netlify&apos;s privacy documentation for details.
          </p>

          <h2>Information you send us directly</h2>
          <p>
            If you call or message us, we receive the details you choose to share — for example your name, phone
            number, property location and requirements. We use that information to respond to your enquiry,
            arrange viewings and coordinate a possible transaction.
          </p>
          <p>
            We do not sell your contact details. We may share relevant property details with a seller, buyer or
            legal advisor where that is necessary to progress your enquiry, and we aim to share only what is
            needed for that purpose.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to stop contacting you, or ask what information we hold about your enquiry, by
            messaging the same number. We will respond within a reasonable time and correct or delete information
            where appropriate.
          </p>

          <h2>Children</h2>
          <p>
            This website is intended for adults involved in property decisions. It is not directed at children,
            and we do not knowingly collect information from children.
          </p>

          <h2>Changes</h2>
          <p>
            We may update this policy if the website or our process changes. The date at the top of the page shows
            the latest revision.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy questions, call or message{" "}
            <a href={telLink()}>{SITE.phoneDisplay}</a>. For property enquiries, the{" "}
            <Link href="/contact">contact page</Link> has the full details.
          </p>
        </div>
      </div>
    </>
  );
}
