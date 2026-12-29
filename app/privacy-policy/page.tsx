import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AM Safe & Locker Works handles inquiry details, WhatsApp orders, and support chat messages.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you submit an inquiry form, use our support chat, or place an order via WhatsApp, you may share your name, phone number, city, email address, and product specifications. We only collect details needed to respond accurately and prepare custom quotes.",
  },
  {
    title: "2. How We Use Your Details",
    body: "We use your contact details solely to provide pricing estimates, confirm manufacturing dimensions and locking preferences, coordinate delivery or vault installation, and offer after-sales support. We never sell or rent customer information to third parties.",
  },
  {
    title: "3. Support Chat & Third-Party Services",
    body: "Our website support assistant helps answer product and workshop questions using our published catalog. When you click Add to Cart or WhatsApp, you are redirected to WhatsApp (0307-1724246), where WhatsApp's own privacy practices apply to your messages.",
  },
  {
    title: "4. Local Storage & Preferences",
    body: "We use minimal browser local storage to remember your light/dark display theme and your acceptance of our support chat privacy and terms notice.",
  },
  {
    title: "5. Data Security & Retention",
    body: "Inquiry records are kept only for active quotation, order fulfillment, warranty, and legal recordkeeping purposes. If you would like us to update or remove your inquiry details, contact our Gujranwala office directly.",
  },
];

export default async function PrivacyPolicyPage() {
  const db = await store.read();

  return (
    <SiteShell settings={db.settings}>
      <section className="container-x max-w-4xl py-12 sm:py-16">
        <span className="eyebrow">Legal</span>
        <h1 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Effective for {db.settings.brandName}, Gujranwala, Pakistan. We respect your privacy and
          handle all business, banking, and personal inquiry details with strict confidentiality.
        </p>

        <div className="mt-10 space-y-6">
          {sections.map((section) => (
            <div key={section.title} className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-foreground">{section.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-background p-5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-muted">
            Questions about this policy? Email{" "}
            <a
              href={`mailto:${db.settings.email}`}
              className="font-semibold text-foreground underline underline-offset-2 hover:text-accent-text"
            >
              {db.settings.email}
            </a>{" "}
            or call{" "}
            <a
              href="tel:03071724246"
              className="font-semibold text-foreground underline underline-offset-2 hover:text-accent-text"
            >
              0307-1724246
            </a>
            .
          </p>
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-muted hover:text-accent-text"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Home
        </Link>
      </section>
    </SiteShell>
  );
}
