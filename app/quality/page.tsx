import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Award, FileCheck2, Building2, Flame, Wrench, ArrowUpRight } from "lucide-react";
import { store } from "@/lib/store";
import { SiteShell } from "@/components/site/site-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Marquee } from "@/components/site/marquee";
import Reveal from "@/components/site/reveal";
import { TiltScrollCard3D } from "@/components/site/motion-primitives";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Quality & Certifications",
  description:
    "ISO 9001:2008 certified manufacturing standards, GCCI registration, NTN verification, and high-gauge steel fire-barrier engineering by AM Safe & Works.",
  path: "/quality",
});

const credentials = [
  { title: "ISO 9001:2008 Certified", desc: "Rigorous international quality management standards applied across all fabrication and lock assembly stages.", Icon: Award },
  { title: "Gujranwala Chamber (GCCI)", desc: "Registered member in good standing (A-63887) representing established manufacturing excellence.", Icon: Building2 },
  { title: "FBR NTN Verified", desc: "Tax registration (J858258-0) ensuring transparent corporate and commercial compliance.", Icon: FileCheck2 },
];

const standards = [
  { title: "High-Gauge Armor Steel", desc: "Constructed from thick structural manganese and mild steel plates resistant to thermal cutting, drilling, and pry attacks.", Icon: ShieldCheck },
  { title: "Advanced Fire-Barrier Insulation", desc: "Proprietary multi-layer composite fill designed to withstand internal temperatures below 150°C during prolonged fires.", Icon: Flame },
  { title: "Precision In-House Locksmithing", desc: "Every lock cylinder, dual-key banker system, and combination mechanism is manufactured and calibrated in-house.", Icon: Wrench },
];

export default async function QualityPage() {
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
              Quality &amp; Compliance
            </span>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.06] text-balance sm:text-5xl lg:text-6xl">
              Built to the <span className="text-ember-400">highest standards of trust.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-200/75 sm:text-lg">
              Every AM Safe product undergoes stringent material inspection, thermal testing, and precision lock calibration before leaving our Gujranwala workshop.
            </p>
          </Reveal>
        </div>
      </section>

      <Marquee items={["ISO 9001:2008", "GCCI A-63887", "NTN J858258-0", "STRICT QUALITY ASSURANCE"]} />

      {/* Credentials */}
      <section className="section-y bg-steel-50 dark:bg-obsidian-950">
        <div className="container-x">
          <SectionHeading
            eyebrow="Accreditations"
            title="Official registrations & certifications"
            description="Our manufacturing credentials reflect decades of reliable compliance with Pakistani industrial and commercial standards."
          />

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {credentials.map((cred) => {
              const IconComp = cred.Icon;
              return (
                <TiltScrollCard3D key={cred.title} className="card-surface rounded-3xl p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ember-500/10 text-ember-600 dark:bg-ember-500/20 dark:text-ember-400">
                      <IconComp className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-navy-950 dark:text-white">{cred.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-navy-950/65 dark:text-navy-200/70">{cred.desc}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-navy-950/10 dark:border-white/10">
                    <span className="text-xs font-semibold text-ember-600 dark:text-ember-400">Verified Industrial Standard</span>
                  </div>
                </TiltScrollCard3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Standards */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Engineering benchmarks"
            title="Material strength & fire insulation"
            description="We never compromise on plate thickness, concrete barrier density, or locking mechanism redundancy."
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {standards.map((std) => {
              const IconComp = std.Icon;
              return (
                <TiltScrollCard3D key={std.title} className="card-surface rounded-3xl p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ember-500/10 text-ember-600 dark:bg-ember-500/20 dark:text-ember-400">
                    <IconComp className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-navy-950 dark:text-white">{std.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-950/65 dark:text-navy-200/70">{std.desc}</p>
                </TiltScrollCard3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-y bg-navy-950 text-white">
        <div className="container-x text-center max-w-3xl">
          <span className="eyebrow !text-ember-400">Certified Protection</span>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Experience uncompromised security.</h2>
          <p className="mt-4 text-navy-200/75 text-base leading-relaxed">
            Browse our catalogue or request a consultation with our quality assurance engineers.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/shop" className="btn-primary">
              Browse Catalogue
            </Link>
            <Link href="/contact" className="btn-secondary !text-white !border-white/20 hover:!bg-white/10">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
