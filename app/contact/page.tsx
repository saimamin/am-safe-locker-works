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
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-ember-500/15 blur-[110px]" aria-hidden="true" />
        <div className="container-x relative py-20 sm:py-24 lg:py-28">
          <Reveal>
            <span className="eyebrow !text-ember-400">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              Contact us
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] text-balance sm:text-5xl lg:text-6xl">
              Let&apos;s talk about <span className="text-ember-400">your security.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-200/75 sm:text-lg">
              Call us, send a message, or fill in the form. We will discuss your requirements and
              share a quote — no obligation.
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
                  We&apos;re easy to <span className="text-ember-600">find.</span>
                </>
              }
              description="Our workshop and office are in Gujranwala. Use any of the lines below."
            />

            <Reveal delay={0.06}>
              <div className="mt-9 rounded-3xl border border-navy-100 bg-white p-6 sm:p-8">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-navy-950">
                  <Phone className="h-4 w-4 text-ember-600" aria-hidden="true" /> Phone
                </h3>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {settings.phones.map((phone) => (
                    <a
                      key={phone}
                      href={telHref(phone)}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-navy-100 bg-paper/60 px-4 py-3 text-sm font-bold text-navy-950 transition-all hover:border-ember-500 hover:bg-white"
                    >
                      {phone}
                      <ArrowUpRight className="h-4 w-4 text-ember-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <a
                  href={`mailto:${settings.email}`}
                  className="card-surface flex flex-col gap-3 p-6 transition-all hover:-translate-y-1 hover:shadow-lift"
                >
                  <Mail className="h-5 w-5 text-ember-600" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy-950/45">Email</p>
                    <p className="mt-1 break-all text-sm font-bold text-navy-950">{settings.email}</p>
                  </div>
                </a>
                <a
                  href={whatsappHref(settings.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface flex flex-col gap-3 p-6 transition-all hover:-translate-y-1 hover:shadow-lift"
                >
                  <MessageCircle className="h-5 w-5 text-ember-600" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy-950/45">WhatsApp</p>
                    <p className="mt-1 text-sm font-bold text-navy-950">Chat with us</p>
                  </div>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="card-surface mt-4 flex gap-3 p-6">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ember-600" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy-950/45">Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-navy-950/75">{settings.address}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-navy-100 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-ember-600" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-navy-950/65">
                    For site visits, repairs and quotations, please call ahead to confirm availability.
                  </p>
                </div>
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-navy-950 hover:text-ember-600"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" /> Facebook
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
      <section className="bg-white/60 pb-20 sm:pb-24">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-navy-100 bg-navy-950">
              <div className="pointer-events-none absolute inset-0 grid-lines opacity-90" aria-hidden="true" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember-500/10 blur-[80px]" aria-hidden="true" />
              <div className="relative flex min-h-[300px] flex-col items-center justify-center px-6 py-16 text-center text-white">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ember-500 text-white shadow-glow">
                  <MapPin className="h-7 w-7" aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-bold sm:text-3xl">Visit our workshop</h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy-200/75 sm:text-base">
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
