import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { store } from "@/lib/store";
import { SiteShell } from "@/components/site/site-shell";
import { ContactForm } from "@/components/site/contact-form";
import { SectionHeading } from "@/components/site/section-heading";
import { telHref, whatsappHref } from "@/components/site/utils";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact AM Safe & Works in Gujranwala for quotes, repairs and custom bank security equipment. Call, email, WhatsApp or send an inquiry.",
  path: "/contact",
});

export default async function ContactPage() {
  const db = await store.read();
  const { settings } = db;

  return (
    <SiteShell settings={settings}>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute left-[-8rem] top-[-8rem] h-[30rem] w-[30rem] rounded-full bg-ember-500/10 blur-[110px]" aria-hidden="true" />
        <div className="container-x relative">
          <p className="eyebrow !text-ember-400">
            Contact &amp; Enquiries
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] text-white text-balance sm:text-5xl">
            Let&apos;s discuss your{" "}
            <span className="text-ember-400 underline decoration-ember-500 decoration-4 underline-offset-8">
              security requirements.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-200/80 sm:text-lg">
            Call our workshop directly, message us on WhatsApp, or send your specifications below
            for a detailed quotation.
          </p>
        </div>
      </section>

      <section className="section-y bg-steel-50 dark:bg-obsidian-950">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Direct Lines"
              title="Gujranwala Workshop & Sales"
              description="Reach our workshop office directly via phone, WhatsApp, or email."
            />

            <div className="mt-8 card-surface rounded-2xl p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-navy-950 dark:text-white">
                <Phone className="h-4 w-4 text-ember-600 dark:text-ember-400" aria-hidden="true" /> Phone Numbers
              </h3>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {settings.phones.map((phone) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-navy-950/10 dark:border-white/10 card-surface px-4 py-3 text-sm font-bold tabular-nums text-navy-950 dark:text-white transition-colors hover:border-ember-500"
                  >
                    {phone}
                    <ArrowUpRight className="h-4 w-4 text-ember-600 dark:text-ember-400" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <a
                href={`mailto:${settings.email}`}
                className="card-surface rounded-2xl p-5 shadow-sm transition-colors hover:border-ember-500"
              >
                <Mail className="h-5 w-5 text-ember-600 dark:text-ember-400" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-950/50 dark:text-white/50">Email</p>
                <p className="mt-1 break-all text-sm font-bold text-navy-950 dark:text-white">{settings.email}</p>
              </a>
              <a
                href={whatsappHref(settings.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface rounded-2xl p-5 shadow-sm transition-colors hover:border-ember-500"
              >
                <MessageCircle className="h-5 w-5 text-ember-600 dark:text-ember-400" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-950/50 dark:text-white/50">WhatsApp</p>
                <p className="mt-1 text-sm font-bold text-navy-950 dark:text-white">Chat directly with sales</p>
              </a>
            </div>

            <div className="mt-4 flex gap-3 card-surface rounded-2xl p-5 shadow-sm">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ember-600 dark:text-ember-400" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy-950/50 dark:text-white/50">Workshop Address</p>
                <p className="mt-1 text-sm leading-relaxed text-navy-950/85 dark:text-navy-200/90">{settings.address}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 card-surface rounded-2xl p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-ember-600 dark:text-ember-400" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-navy-950/70 dark:text-navy-200/80">
                  For workshop visits, repairs, and site surveys, please call ahead to confirm availability.
                </p>
              </div>
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-navy-950 dark:text-white hover:text-ember-600 dark:hover:text-ember-400"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" /> Facebook
              </a>
            </div>
          </div>

          <ContactForm
            heading="Send an Inquiry"
            subheading="Tell us the product models, dimensions, quantities, and delivery city."
          />
        </div>
      </section>

      <section className="bg-steel-50 dark:bg-obsidian-950 pb-16 sm:pb-20">
        <div className="container-x">
          <div className="rounded-3xl border border-white/10 bg-navy-950 px-6 py-12 text-center text-white sm:py-14">
            <MapPin className="mx-auto h-8 w-8 text-ember-400" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">Visit Our Gujranwala Workshop</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-navy-200/75 sm:text-base">
              {settings.address}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={telHref(settings.phones[0] ?? "03071724246")} className="btn-primary">
                <Navigation className="h-4 w-4" aria-hidden="true" /> Call for Directions
              </a>
              <Link href="/shop" className="btn-secondary !text-white !border-white/20 hover:!bg-white/10">
                Browse Catalogue
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
