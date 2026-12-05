import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { store } from "@/lib/store";
import { SectionHeading } from "@/components/site/section-heading";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy and data handling practices for AM Safe & Works.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  const db = await store.read();
  const { settings } = db;

  return (
    <SiteShell settings={settings}>
      <section className="section-y container-x max-w-4xl py-20">
        <h1 className="font-display text-4xl font-bold text-navy-950 dark:text-white">Privacy Policy</h1>
        <p className="mt-2 text-sm text-navy-950/50 dark:text-white/50">Last updated: December 2026</p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-navy-950/70 dark:text-navy-200/80">
          <p>
            At AM Safe &amp; Works (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), operating from Gujranwala, Pakistan, we respect your privacy and are committed to protecting any personal information you share with us through our website and inquiry channels.
          </p>

          <h2 className="font-display text-2xl font-bold text-navy-950 dark:text-white pt-4">1. Information We Collect</h2>
          <p>
            When you request a quote, submit an inquiry, or use our AI assistant, we collect contact information such as your name, email address, phone number, and delivery location to fulfill your security equipment requirements.
          </p>

          <h2 className="font-display text-2xl font-bold text-navy-950 dark:text-white pt-4">2. Use of Information</h2>
          <p>
            We use the information collected solely to respond to your inquiries, process product orders, provide customer service, and coordinate secure delivery and installation.
          </p>

          <h2 className="font-display text-2xl font-bold text-navy-950 dark:text-white pt-4">3. Data Security</h2>
          <p>
            We maintain strict administrative, technical, and physical safeguards to protect your personal information against unauthorized access, disclosure, or misuse.
          </p>

          <h2 className="font-display text-2xl font-bold text-navy-950 dark:text-white pt-4">4. Contact Us</h2>
          <p>
            If you have any questions about our privacy practices, please contact us at {settings.email} or call {settings.phones[0]}.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
