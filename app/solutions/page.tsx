import type { Metadata } from "next";
import Link from "next/link";
import { Building2, ShieldCheck, Landmark, Factory, Vault, Store, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { store } from "@/lib/store";
import { SiteShell } from "@/components/site/site-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Marquee } from "@/components/site/marquee";
import Reveal from "@/components/site/reveal";
import { TiltScrollCard3D } from "@/components/site/motion-primitives";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Industry Security Solutions",
  description:
    "Tailored security infrastructure for commercial banks, jewelry showrooms, corporate offices, and industrial warehousing manufactured in Gujranwala.",
  path: "/solutions",
});

const solutions = [
  {
    title: "Commercial Banking & Financial Institutions",
    slug: "banking",
    tagline: "Strong room doors, time-lock cash safes, and UL/EN certified modular safe deposit lockers.",
    description:
      "We supply high-security vault doors with dual time-delay combination locks, heavy multi-point relockers, and fire-resistant bank deposit systems designed for federal and commercial banking standards.",
    Icon: Landmark,
    features: ["Dual time-lock capability", "Multi-point dogging bolts", "Emergency grill gates", "Modular safe deposit lockers"],
  },
  {
    title: "Jewellery Showrooms & Retail Vaults",
    slug: "jewellery",
    tagline: "High-density display safes, biometric locking, and tamper-resistant display storage.",
    description:
      "Designed for high-value retail environments where rapid daytime security and multi-user biometric control are critical. Includes fire-resistant inner compartments and vibration sensors.",
    Icon: Store,
    features: ["Biometric & digital redundancy", "Anti-drill manganese plates", "Custom velvet-lined jewellery trays", "Floor anchoring systems"],
  },
  {
    title: "Corporate Offices & Archives",
    slug: "corporate",
    tagline: "Fireproof file cabinets, digital document safes, and automated push-lock filing.",
    description:
      "Protect confidential ledger files, corporate seals, and digital media from fire disasters up to 1000°C. Fully certified 2D, 3D, and 4D steel fire-resistance file cabinets.",
    Icon: Building2,
    features: ["UL 2-hour fire barrier", "Individual drawer locking", "Anti-tipping interlock system", "Keyless digital override"],
  },
  {
    title: "Industrial Warehousing & Logistics",
    slug: "warehousing",
    tagline: "Heavy-duty pallet racking, angle storage racks, and secure depot enclosures.",
    description:
      "Rugged structural steel storage systems engineered for maximum load capacity, tier efficiency, and heavy inventory control in manufacturing and distribution centers.",
    Icon: Factory,
    features: ["High-tensile structural steel", "Boltless modular assembly", "Adjustable tier heights", "Powder-coated rust resistance"],
  },
];

export default async function SolutionsPage() {
  const db = await store.read();
  const { settings } = db;

  return (
    <SiteShell settings={settings}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute right-[-10rem] top-[-10rem] h-[32rem] w-[32rem] rounded-full bg-ember-500/10 blur-[120px]" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal>
            <span className="eyebrow !text-ember-400">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              Enterprise Solutions
            </span>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.06] text-balance sm:text-5xl lg:text-6xl">
              Engineered security for <span className="text-ember-400">critical sectors.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-200/75 sm:text-lg">
              From commercial bank strong rooms to retail jewellery display vaults and industrial warehouses,
              AM Safe &amp; Works delivers direct-from-factory protection built to exact specifications.
            </p>
          </Reveal>
        </div>
      </section>

      <Marquee items={["BANK VAULTS", "JEWELLERY SAFES", "FIREPROOF ARCHIVES", "INDUSTRIAL RACKING"]} />

      {/* Solutions Grid */}
      <section className="section-y bg-steel-50 dark:bg-obsidian-950">
        <div className="container-x">
          <SectionHeading
            eyebrow="Sector applications"
            title="Tailored protection across industries"
            description="Every sector demands unique security thresholds. Our in-house workshop fabricates custom solutions to meet exact risk profiles."
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {solutions.map((sol, i) => {
              const IconComp = sol.Icon;
              return (
                <TiltScrollCard3D key={sol.slug} className="card-surface flex flex-col justify-between rounded-3xl p-8 sm:p-10">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ember-500/10 text-ember-600 dark:bg-ember-500/20 dark:text-ember-400">
                        <IconComp className="h-7 w-7" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-navy-950/40 dark:text-white/40">
                        Sector 0{i + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold text-navy-950 dark:text-white">
                      {sol.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-ember-600 dark:text-ember-400">{sol.tagline}</p>
                    <p className="mt-4 text-sm leading-relaxed text-navy-950/65 dark:text-navy-200/70">{sol.description}</p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {sol.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs font-medium text-navy-950/75 dark:text-navy-200/80">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-ember-500" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-navy-950/10 dark:border-white/10 flex items-center justify-between">
                    <Link
                      href="/shop"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-ember-600 dark:text-white dark:hover:text-ember-400 transition-colors"
                    >
                      <span>Explore catalogue</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/contact"
                      className="rounded-xl bg-navy-950 px-4 py-2 text-xs font-semibold text-white hover:bg-ember-600 dark:bg-white dark:text-navy-950 dark:hover:bg-ember-400 transition-colors"
                    >
                      Inquire Now
                    </Link>
                  </div>
                </TiltScrollCard3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation Banner */}
      <section className="section-y bg-navy-950 text-white">
        <div className="container-x text-center max-w-3xl">
          <span className="eyebrow !text-ember-400">Custom Engineering</span>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Need a custom vault or heavy-duty installation?</h2>
          <p className="mt-4 text-navy-200/75 text-base leading-relaxed">
            Our engineering team in Gujranwala reviews architectural blue prints, bank safe requirements, and custom dimensions directly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Speak with an Engineer
            </Link>
            <a href={`tel:${settings.phones[0]}`} className="btn-secondary !text-white !border-white/20 hover:!bg-white/10">
              Call {settings.phones[0]}
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
