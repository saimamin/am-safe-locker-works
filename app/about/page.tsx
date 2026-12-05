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
import { ProductImage } from "@/components/site/product-image";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "AM Safe & Works is a Gujranwala-based manufacturer of bank security equipment with its own workshop, machinery and in-house lock shop.",
};

const strengths: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: "Own Manufacturing Workshop",
    body: "Fabrication, welding, and finishing are carried out on our own machinery for consistent structural strength.",
    Icon: Hammer,
  },
  {
    title: "In-House Lock Shop",
    body: "Precision mechanical, dual-key, and biometric locking mechanisms are assembled, fitted, and serviced by our technicians.",
    Icon: KeyRound,
  },
  {
    title: "Built to Specification",
    body: "We manufacture safes, strong room doors, and bank locker blocks to match exact site dimensions and security ratings.",
    Icon: BadgeCheck,
  },
];

const values: { title: string; body: string; Icon: LucideIcon }[] = [
  { title: "Security", body: "Practical, tested protection for banks, jewellers, offices, and homes.", Icon: ShieldCheck },
  { title: "Reliability", body: "Heavy-gauge steel construction and dependable locking bolts in daily use.", Icon: Wrench },
  { title: "Cost-Effectiveness", body: "Direct factory supply without distributor markups.", Icon: CircleDollarSign },
  { title: "Accountability", body: "Clear specifications and responsive service before and after installation.", Icon: BadgeCheck },
];

export default async function AboutPage() {
  const db = await store.read();
  const { settings } = db;

  return (
    <SiteShell settings={settings}>
      <section className="steel-grid-bg border-b border-steel-300 bg-steel-200">
        <div className="container-x py-16 sm:py-20 lg:py-24">
          <p className="eyebrow">
            About the Company
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.08] text-navy-950 text-balance sm:text-5xl">
            Security equipment built in{" "}
            <span className="text-navy-800 underline decoration-brass-500 decoration-4 underline-offset-8">
              our own workshop.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-steel-700 sm:text-lg">
            {settings.tagline} — manufacturing bank lockers, cash safes, and vault doors in Gujranwala, Pakistan.
          </p>
        </div>
      </section>

      <section className="section-y bg-steel-100">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-xl border border-steel-300 bg-steel-50 p-4 shadow-sm">
              <div className="aspect-[3/4] rounded-lg bg-white p-2">
                <ProductImage
                  src="/products/10-FOR-WEB-02.jpg"
                  alt="Safe Deposit Bank Lockers manufactured by AM Safe & Works"
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="mt-3 border-t border-steel-200 pt-2.5 text-center text-xs font-bold text-navy-950">
                Bank Locker Cabinets
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-steel-300 bg-steel-50 p-4 shadow-sm">
              <div className="aspect-[3/4] rounded-lg bg-white p-2">
                <ProductImage
                  src="/products/am-safe-heavy-duty-strong-room-door-with-folding-grill-1.jpg"
                  alt="Heavy Duty Strong Room Door with Folding Grill"
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="mt-3 border-t border-steel-200 pt-2.5 text-center text-xs font-bold text-navy-950">
                Strong Room Vault Doors
              </p>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Our Story" title={settings.aboutTitle} />
            <p className="mt-5 text-base leading-relaxed text-steel-800">{settings.aboutBody}</p>
            <p className="mt-4 text-base leading-relaxed text-steel-800">
              Our range covers bank locker cabinets, cash safes, strong room doors, biometric and
              digital safes, fireproof document cabinets, jewellery safes, and industrial steel racks.
              Alongside manufacturing, we repair and shift heavy security equipment across Pakistan.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-steel-700">
              AM Safe &amp; Works is a sole proprietorship led by Mr. Ahmad Raza Mehmood,
              operating from Gujranwala and serving banks, commercial businesses, and institutions.
            </p>
          </div>
        </div>
      </section>

      {/* Executive Leadership Section */}
      <section className="section-y bg-steel-100 dark:bg-obsidian-900 border-t border-steel-300 dark:border-navy-800">
        <div className="container-x">
          <SectionHeading
            eyebrow="Executive Leadership"
            title="Guiding AM Safe & Works with Precision and Vision."
            description="Our leadership team brings decades of combined expertise in heavy-duty bank security engineering and manufacturing excellence."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {/* CEO Card */}
            <div className="group overflow-hidden rounded-2xl border border-steel-300 bg-white p-6 shadow-[0_10px_30px_-15px_rgba(8,19,41,0.15)] dark:border-navy-800 dark:bg-navy-950 transition-all duration-300 hover:border-brass-500 hover:shadow-lift">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-steel-100 dark:bg-navy-900 relative">
                <ProductImage
                  src="/products/am-safe-fireproof-cash-safe-1.jpg"
                  alt="Ahmad Raza - Chief Executive Officer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent flex items-end p-4">
                  <span className="rounded-md bg-brass-400 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-navy-950">
                    Chief Executive Officer
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="font-display text-2xl font-bold text-navy-950 dark:text-white">Ahmad Raza</h3>
                <p className="mt-1 text-sm font-semibold text-brass-600 dark:text-brass-400">Chief Executive Officer (CEO)</p>
                <p className="mt-3 text-sm leading-relaxed text-steel-700 dark:text-steel-300">
                  Directing overall company strategy, manufacturing standards, and vault engineering innovations at AM Safe &amp; Works in Gujranwala, Pakistan.
                </p>
              </div>
            </div>

            {/* Managing Director Card */}
            <div className="group overflow-hidden rounded-2xl border border-steel-300 bg-white p-6 shadow-[0_10px_30px_-15px_rgba(8,19,41,0.15)] dark:border-navy-800 dark:bg-navy-950 transition-all duration-300 hover:border-brass-500 hover:shadow-lift">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-steel-100 dark:bg-navy-900 relative">
                <ProductImage
                  src="/products/am-safe-fireproof-heavy-duty-strong-room-door-with-grill-1.jpg"
                  alt="Muhammad Mahmood - Managing Director"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent flex items-end p-4">
                  <span className="rounded-md bg-brass-400 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-navy-950">
                    Managing Director
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="font-display text-2xl font-bold text-navy-950 dark:text-white">Muhammad Mahmood</h3>
                <p className="mt-1 text-sm font-semibold text-brass-600 dark:text-brass-400">Managing Director (MD)</p>
                <p className="mt-3 text-sm leading-relaxed text-steel-700 dark:text-steel-300">
                  Overseeing operational execution, client institutional relations, and advanced mechanical lock shop development across Pakistan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y border-y border-steel-300 bg-steel-200/70">
        <div className="container-x">
          <SectionHeading
            eyebrow="Quality & Capability"
            title="Controlled from fabrication to final lock fitting."
            description="Owning our workshop, machinery, and lock shop lets us stand directly behind every unit we supply."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {strengths.map(({ title, body, Icon }) => (
              <div key={title} className="rounded-xl border border-steel-300 bg-steel-50 p-6 shadow-sm">
                <Icon className="h-6 w-6 text-brass-600" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-navy-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-700">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-950 text-steel-100">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              light
              eyebrow="Direct Manufacturing"
              title="Dependable protection without intermediary markups."
              description="We manufacture directly and service our own locking components, keeping quality verifiable and pricing competitive."
            />
            <ul className="mt-8 space-y-3.5">
              {[
                "In-house lock shop for dual-control, key, and biometric locking",
                "Custom dimensions, gauges, and compartment counts to suit your site",
                "Repairing, shifting, and upgrading existing bank vaults and safes",
                "Technical guidance from initial measurement to installation",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-steel-200">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-navy-800 bg-navy-900/75 p-8">
            <KeyRound className="h-9 w-9 text-brass-400" aria-hidden="true" />
            <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-steel-50">
              Precision locks, fitted and maintained in-house.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-steel-300">
              Our lock shop is central to how we build and service bank lockers, cash safes, and
              strong room doors—ensuring locking bolts and keyways are accurately matched to the
              steel body they secure.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-steel-100">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Credentials & Ownership"
              title="Registered company details."
              description="Published certifications and registration records."
            />
            <div className="mt-8 overflow-hidden rounded-xl border border-steel-300 bg-steel-50 shadow-sm">
              <dl className="divide-y divide-steel-200">
                {settings.credentials.map((credential, index) => {
                  const Icon = index === 0 ? BadgeCheck : index === 1 ? Building2 : index === 2 ? FileCheck2 : Wrench;
                  return (
                    <div key={credential} className="flex items-center gap-4 px-5 py-4">
                      <Icon className="h-5 w-5 shrink-0 text-brass-600" aria-hidden="true" />
                      <dd className="text-sm font-semibold text-navy-950">{credential}</dd>
                    </div>
                  );
                })}
                <div className="flex items-center gap-4 px-5 py-4">
                  <UserRound className="h-5 w-5 shrink-0 text-brass-600" aria-hidden="true" />
                  <dd className="text-sm font-semibold text-navy-950">Proprietor: Mr. Ahmad Raza Mehmood</dd>
                </div>
                <div className="flex items-center gap-4 px-5 py-4">
                  <Building2 className="h-5 w-5 shrink-0 text-brass-600" aria-hidden="true" />
                  <dd className="text-sm font-semibold text-navy-950">Gujranwala, Pakistan</dd>
                </div>
              </dl>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Core Principles" title="How we operate." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map(({ title, body, Icon }) => (
                <div key={title} className="rounded-xl border border-steel-300 bg-steel-50 p-6 shadow-sm">
                  <Icon className="h-5 w-5 text-brass-600" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-bold text-navy-950">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-700">{body}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-navy">
                Browse Catalogue <ArrowUpRight className="h-4 w-4 text-brass-400" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn-outline-dark">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
