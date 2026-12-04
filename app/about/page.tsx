import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CircleDollarSign,
  FileCheck2,
  Hammer,
  KeyRound,
  ShieldCheck,
  UserRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { store } from "@/lib/store";
import { SiteShell } from "@/components/site/site-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Marquee } from "@/components/site/marquee";
import Reveal from "@/components/site/reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "AM Safe & Locker Works is a Gujranwala-based manufacturer of bank security equipment with its own workshop, machinery and in-house lock shop.",
};

const strengths: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: "Our own workshop",
    body: "Manufacturing and machinery are in-house, giving us direct control over fabrication and finishing.",
    Icon: Hammer,
  },
  {
    title: "In-house lock shop",
    body: "Precision locking mechanisms are made, fitted and serviced by our own team.",
    Icon: KeyRound,
  },
  {
    title: "Built to specification",
    body: "We manufacture products to customer requirements rather than a one-size-fits-all catalogue.",
    Icon: BadgeCheck,
  },
];

const values: { title: string; body: string; Icon: LucideIcon }[] = [
  { title: "Security", body: "Practical protection for banks, businesses and valuables.", Icon: ShieldCheck },
  { title: "Reliability", body: "Durable construction and dependable locking in daily use.", Icon: Wrench },
  { title: "Cost-effectiveness", body: "Direct manufacturing keeps solutions competitive.", Icon: CircleDollarSign },
  { title: "Trust", body: "Straightforward dealing and service before and after supply.", Icon: BadgeCheck },
];

const process = ["Consultation", "Custom Design", "Manufacturing", "Quality Check", "Delivery"];

export default async function AboutPage() {
  const db = await store.read();
  const { settings } = db;

  return (
    <SiteShell settings={settings}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 bottom-[-12rem] h-[36rem] w-[36rem] rounded-full bg-ember-500/12 blur-[110px]" aria-hidden="true" />
        <div className="container-x relative py-20 sm:py-24 lg:py-28">
          <Reveal>
            <span className="eyebrow !text-ember-400">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              About the company
            </span>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.06] text-balance sm:text-5xl lg:text-6xl">
              Security made with <span className="text-ember-400">our own hands.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-200/75 sm:text-lg">
              {settings.tagline} — from our manufacturing workshop in Gujranwala, Pakistan.
            </p>
          </Reveal>
        </div>
      </section>

      <Marquee items={["SECURE", "RELIABLE", "TRUSTED", "BANK LOCKERS", "CASH SAFES"]} />

      {/* Story */}
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/collage.jpg" alt="AM Safe & Locker Works security products" className="h-full max-h-[520px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" aria-hidden="true" />
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Our story" title={settings.aboutTitle} />
            <Reveal delay={0.08}>
              <p className="mt-6 text-base leading-relaxed text-navy-950/65">{settings.aboutBody}</p>
              <p className="mt-4 text-base leading-relaxed text-navy-950/65">
                Our range covers cash safes, strong room doors, locker cabinets, fireproof safes
                and office steel furniture. Alongside manufacturing, we repair and shift security
                equipment and provide total protection solutions for our customers.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-navy-950/55">
                AM Safe &amp; Locker Works is a sole proprietorship owned by Mr. Ahmad Raza Mehmood,
                operating from Gujranwala and serving banks, businesses and commercial customers.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quality */}
      <section className="section-y bg-white/60">
        <div className="container-x">
          <SectionHeading
            eyebrow="Quality & capability"
            title={
              <>
                Controlled from <span className="text-ember-600">start to finish.</span>
              </>
            }
            description="Owning our workshop, machinery and lock shop lets us stand behind the work we deliver."
            align="center"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {strengths.map(({ title, body, Icon }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <div className="card-surface h-full p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-950 text-ember-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold text-navy-950">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-950/55">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Security and cost effectiveness */}
      <section className="section-y relative overflow-hidden bg-navy-950 text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              light
              eyebrow="Security, cost-effectively"
              title={
                <>
                  Real protection, <span className="text-ember-400">without the markup.</span>
                </>
              }
              description="We manufacture directly and service our own locking components, so customers get dependable security equipment at competitive cost."
            />
            <Reveal delay={0.08}>
              <ul className="mt-9 space-y-4">
                {[
                  "Own lock shop for precision locking and servicing",
                  "Custom sizes and specifications to suit each site",
                  "Repairing, shifting and upgrading existing equipment",
                  "Professional guidance from consultation to delivery",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-navy-200/80">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ember-500/15 text-ember-400">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur sm:p-10">
              <KeyRound className="h-10 w-10 text-ember-400" aria-hidden="true" />
              <p className="mt-7 font-display text-2xl font-bold leading-snug">
                Precision locks, made and maintained in-house.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-navy-200/70">
                Our in-house lock shop is central to how we build and service bank lockers,
                cash safes and strong room doors. It keeps components matched to the equipment
                they protect.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Credentials */}
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Credentials & ownership"
              title={
                <>
                  The details <span className="text-ember-600">behind the name.</span>
                </>
              }
              description="Published company information, stated accurately."
            />
            <Reveal delay={0.08}>
              <div className="mt-8 overflow-hidden rounded-2xl border border-navy-100">
                <dl className="divide-y divide-navy-100">
                  {settings.credentials.map((credential, index) => {
                    const Icon = index === 0 ? BadgeCheck : index === 1 ? Building2 : index === 2 ? FileCheck2 : Wrench;
                    return (
                      <div key={credential} className="flex items-center gap-4 px-5 py-4">
                        <Icon className="h-5 w-5 shrink-0 text-ember-600" aria-hidden="true" />
                        <dd className="text-sm font-bold text-navy-950">{credential}</dd>
                      </div>
                    );
                  })}
                  <div className="flex items-center gap-4 px-5 py-4">
                    <UserRound className="h-5 w-5 shrink-0 text-ember-600" aria-hidden="true" />
                    <dd className="text-sm font-bold text-navy-950">Owner: Mr. Ahmad Raza Mehmood (sole proprietor)</dd>
                  </div>
                  <div className="flex items-center gap-4 px-5 py-4">
                    <Building2 className="h-5 w-5 shrink-0 text-ember-600" aria-hidden="true" />
                    <dd className="text-sm font-bold text-navy-950">Gujranwala, Pakistan</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              eyebrow="Our values"
              title={
                <>
                  What we <span className="text-ember-600">stand for.</span>
                </>
              }
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map(({ title, body, Icon }, index) => (
                <Reveal key={title} delay={index * 0.06}>
                  <div className="card-surface h-full p-6">
                    <Icon className="h-5 w-5 text-ember-600" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-base font-bold text-navy-950">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-950/55">{body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-y bg-white/60">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                A clear path to <span className="text-ember-600">protection.</span>
              </>
            }
            align="center"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((step, index) => (
              <Reveal key={step} delay={index * 0.07}>
                <div className="card-surface h-full p-6">
                  <span className="font-display text-3xl font-bold text-ember-500/30">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-base font-bold text-navy-950">{step}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="eyebrow !text-ember-400">Work with us</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-balance sm:text-5xl">
              Let&apos;s build something <span className="text-ember-400">secure.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-200/75">
              Tell us what you need and we will take it from consultation to delivery.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-primary">
                Get a Quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/shop" className="btn-ghost">View products</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
