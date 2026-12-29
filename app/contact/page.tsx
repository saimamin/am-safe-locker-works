import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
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
import Reveal from "@/components/site/reveal";
import { telHref, whatsappHref } from "@/components/site/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact AM Safe & Locker Works in Gujranwala for quotes, repairs and custom bank security equipment. Call, email, WhatsApp or send an inquiry.",
};

export default async function ContactPage() {
  const db = await store.read();
  const { settings } = db;

  return (
    <SiteShell settings={settings}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background text-foreground">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold-500/15 blur-[110px]" aria-hidden="true" />
        <div className="container-x relative py-20 sm:py-24 lg:py-28">
          <Reveal>
            <span className="eyebrow !text-accent-text">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              Contact us
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] text-balance sm:text-5xl lg:text-6xl">
              Let&apos;s talk about <span className="text-accent-text">your security.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Call us, send a message on WhatsApp, or submit your equipment requirements below.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form + details */}
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Reach us directly"
              title={
                <>
                  We&apos;re easy to <span className="text-accent-text">find.</span>
                </>
              }
              description="Our workshop and office are in Gujranwala. Use any of the lines below."
            />

            <Reveal delay={0.06}>
              <div className="mt-9 rounded-3xl border border-border bg-surface p-6 sm:p-8">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
                  <Phone className="h-4 w-4 text-accent-text" aria-hidden="true" /> Phone
                </h3>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {settings.phones.map((phone) => (
                    <a
                      key={phone}
                      href={telHref(phone)}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background/60 px-4 py-3 text-sm font-bold text-foreground transition-all hover:border-gold-500 hover:bg-surface"
                    >
                      {phone}
                      <ArrowUpRight className="h-4 w-4 text-accent-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-4 grid gap-4">
                <a
                  href={`mailto:${settings.email}`}
                  className="card-surface group flex items-center justify-between gap-3 p-5 transition-all hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-lift sm:p-6"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-background text-accent-text">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Email</p>
                      <p className="mt-0.5 truncate text-sm font-bold text-foreground">{settings.email}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-accent-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
                <a
                  href={whatsappHref(settings.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface group flex items-center justify-between gap-3 p-5 transition-all hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-lift sm:p-6"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-background text-accent-text">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">WhatsApp</p>
                      <p className="mt-0.5 text-sm font-bold text-foreground">Chat directly (0307-1724246)</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-accent-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="card-surface mt-4 flex gap-3 p-6">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{settings.address}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-muted">
                    For site visits, repairs and quotations, please call ahead to confirm availability.
                  </p>
                </div>
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-bold text-foreground transition-colors hover:border-accent hover:bg-navy-900 hover:text-white dark:hover:bg-gold-500 dark:hover:text-[#071124]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.7V21h3.3Z" />
                  </svg>
                  Facebook
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm
              heading="Send an inquiry"
              subheading="Tell us what you need — products, sizes, quantities and delivery location."
            />
          </Reveal>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-surface/60 pb-20 sm:pb-24">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-background">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[80px]" aria-hidden="true" />
              <div className="relative flex min-h-[300px] flex-col items-center justify-center px-6 py-16 text-center text-foreground">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-500 text-navy-950 shadow-glow">
                  <MapPin className="h-7 w-7" aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-bold sm:text-3xl">Visit our workshop</h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  {settings.address}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a
                    href={telHref(settings.phones[0] ?? "03071724246")}
                    className="btn-primary !px-5 !py-3 !text-xs"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" /> Call for directions
                  </a>
                  <Link href="/shop" className="btn-ghost !px-5 !py-3 !text-xs">
                    Browse products
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
