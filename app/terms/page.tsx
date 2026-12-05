import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { store } from "@/lib/store";
import { SectionHeading } from "@/components/site/section-heading";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions of sale, manufacturing, and service for AM Safe & Works.",
  path: "/terms",
});

export default async function TermsPage() {
  const db = await store.read();
  const { settings } = db;

  return (
    <SiteShell settings={settings}>
      <section className="section-y container-x max-w-4xl py-20">
        <h1 className="font-display text-4xl font-bold text-navy-950 dark:text-white">Terms &amp; Conditions</h1>
        <p className="mt-2 text-sm text-navy-950/50 dark:text-white/50">Last updated: December 2026</p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-navy-950/70 dark:text-navy-200/80">
          <p>
            Welcome to AM Safe &amp; Works. By accessing our website, requesting quotations, or purchasing security equipment from our Gujranwala workshop, you agree to comply with the following terms and conditions.
          </p>

          <h2 className="font-display text-2xl font-bold text-navy-950 dark:text-white pt-4">1. Product Specifications &amp; Custom Orders</h2>
          <p>
            Due to our in-house manufacturing capabilities, dimensions, weights, and locking configurations for custom strong room doors, bank lockers, and heavy cash safes may vary slightly based on exact customer specifications and engineering requirements.
          </p>

          <h2 className="font-display text-2xl font-bold text-navy-950 dark:text-white pt-4">2. Quotations &amp; Pricing</h2>
          <p>
            All quotations issued are valid for 15 days unless otherwise specified. Pricing includes factory dispatch from Gujranwala; heavy transport, crane rigging, and floor installation fees are quoted based on site access.
          </p>

          <h2 className="font-display text-2xl font-bold text-navy-950 dark:text-white pt-4">3. Warranty &amp; Service</h2>
          <p>
            Our safes and locking mechanisms come with a standard manufacturer warranty against structural and mechanical defects. Unauthorized tampering or third-party modifications void the warranty.
          </p>

          <h2 className="font-display text-2xl font-bold text-navy-950 dark:text-white pt-4">4. Governing Law</h2>
          <p>
            These terms are governed by the laws of the Islamic Republic of Pakistan and the jurisdiction of Gujranwala courts.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
