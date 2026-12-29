import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileCheck2 } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing custom manufacturing quotes, WhatsApp orders, and support chat usage at AM Safe & Locker Works.",
};

const terms = [
  {
    title: "1. Quotations & Custom Builds",
    body: "Many safes, bank locker cabinets, strong room doors, and steel racks are fabricated to order. Online listings serve as product references; final pricing, steel gauge, lock options, dimensions, and lead times are confirmed directly via WhatsApp or official workshop quotation.",
  },
  {
    title: "2. Orders via WhatsApp",
    body: "Clicking Add to Cart on a product page opens a pre-filled WhatsApp message to our official number (0307-1724246). Sending a message constitutes an inquiry and order request—orders are finalized only after written confirmation from AM Safe & Locker Works.",
  },
  {
    title: "3. Delivery & Installation",
    body: "Heavy vault doors, bank locker cabinets, and fireproof safes require specialized handling. Delivery schedules, rigging, floor access, and nationwide installation terms are agreed prior to dispatch.",
  },
  {
    title: "4. Support Chat Guidance",
    body: "Our website support assistant provides general catalog and workshop information for convenience. For binding technical specifications, banking compliance documentation, or urgent lock service, please confirm directly with our Gujranwala engineering team.",
  },
  {
    title: "5. Intellectual Property & Acceptable Use",
    body: "All product descriptions, branding, logos, and original studio photographs on this website belong to AM Safe & Locker Works and may not be copied or reused without written permission.",
  },
];

export default async function TermsPage() {
  const db = await store.read();

  return (
    <SiteShell settings={db.settings}>
      <section className="container-x max-w-4xl py-12 sm:py-16">
        <span className="eyebrow">Legal</span>
        <h1 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          By browsing this catalog, using our support chat, or placing an inquiry via WhatsApp, you
          agree to the following terms with {db.settings.brandName}.
        </p>

        <div className="mt-10 space-y-6">
          {terms.map((item) => (
            <div key={item.title} className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-foreground">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-background p-5">
          <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-muted">
            Also review our{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-foreground underline underline-offset-2 hover:text-accent-text"
            >
              Privacy Policy
            </Link>{" "}
            to see how inquiry details are handled.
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
