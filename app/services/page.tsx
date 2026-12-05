import type { Metadata } from "next";
import Link from "next/link";
import { Wrench, KeyRound, Truck, ShieldAlert, Hammer, Clock, PhoneCall, CheckCircle2 } from "lucide-react";
import { store } from "@/lib/store";
import { SiteShell } from "@/components/site/site-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Marquee } from "@/components/site/marquee";
import Reveal from "@/components/site/reveal";
import { TiltScrollCard3D } from "@/components/site/motion-primitives";
import { buildPageMetadata, buildFaqJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services & Maintenance",
  description:
    "Expert security equipment maintenance, in-house lock servicing, safe relocation, strong room shifting, and emergency opening in Gujranwala and across Pakistan.",
  path: "/services",
});

const servicesList = [
  {
    title: "In-House Lock Shop & Key Replacement",
    description: "Precision locking mechanisms made, fitted, and serviced by our master locksmiths. Specializing in dual key-lock banker systems, digital keypad resets, and mechanical combination dial tuning.",
    Icon: KeyRound,
  },
  {
    title: "Safe Shifting & Heavy Vault Relocation",
    description: "Safely relocating multi-ton cash safes, strong room doors, and bank deposit boxes with specialized hydraulic lifting equipment, experienced riggers, and complete transit insurance.",
    Icon: Truck,
  },
  {
    title: "Maintenance & Mechanism Retrofitting",
    description: "Upgrading legacy mechanical safes with modern biometric fingerprint scanners and touch digital locking panels while preserving structural fireproof integrity.",
    Icon: Wrench,
  },
  {
    title: "Emergency Opening & Combination Reset",
    description: "Professional non-destructive or secure drilling and opening services for jammed safe locks, lost combinations, or power failures in electronic override systems.",
    Icon: ShieldAlert,
  },
  {
    title: "Custom Workshop Fabrication",
    description: "Building custom-dimension strong room doors, fire-resistant almirahs, and reinforced bank locker blocks tailored to exact architectural requirements.",
    Icon: Hammer,
  },
  {
    title: "Annual Maintenance Contracts (AMC)",
    description: "Scheduled preventive maintenance for commercial bank branches, jewelry stores, and corporate offices to guarantee zero mechanical failure.",
    Icon: Clock,
  },
];

const faqs = [
  {
    question: "Do you provide safe shifting services outside Gujranwala?",
    answer: "Yes, our specialized safe shifting and installation teams operate nationwide across Lahore, Islamabad, Karachi, Faisalabad, and all major commercial centers in Pakistan.",
  },
  {
    question: "Can you upgrade an old mechanical dial safe to digital or biometric?",
    answer: "Yes, our in-house lock shop can retrofit modern digital keypads and biometric fingerprint modules onto most heavy-duty cash safes and strong room doors.",
  },
  {
    question: "What is your turnaround time for custom strong room doors?",
    answer: "Standard custom fabrication takes 1 to 3 weeks depending on thickness rating, grill requirements, and locking configurations.",
  },
];

export default async function ServicesPage() {
  const db = await store.read();
  const { settings } = db;
  const faqJson = buildFaqJsonLd(faqs);

  return (
    <SiteShell settings={settings}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute left-[-8rem] bottom-[-8rem] h-[30rem] w-[30rem] rounded-full bg-ember-500/10 blur-[110px]" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal>
            <span className="eyebrow !text-ember-400">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              After-Sales & Technical Services
            </span>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.06] text-balance sm:text-5xl lg:text-6xl">
              Expert care for <span className="text-ember-400">every locking system.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-200/75 sm:text-lg">
              Beyond manufacturing, we provide master locksmithing, professional safe shifting, mechanism upgrades, and emergency vault support across Pakistan.
            </p>
          </Reveal>
        </div>
      </section>

      <Marquee items={["MASTER LOCKSMITH", "VAULT SHIFTING", "DIGITAL UPGRADES", "EMERGENCY SUPPORT"]} />

      {/* Services Grid */}
      <section className="section-y bg-steel-50 dark:bg-obsidian-950">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our expertise"
            title="Comprehensive security services"
            description="Our technicians bring decades of hands-on experience in manufacturing, maintenance, and secure transport."
          />

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {servicesList.map((srv) => {
              const IconComp = srv.Icon;
              return (
                <TiltScrollCard3D key={srv.title} className="card-surface rounded-3xl p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ember-500/10 text-ember-600 dark:bg-ember-500/20 dark:text-ember-400">
                      <IconComp className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-navy-950 dark:text-white">{srv.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-navy-950/65 dark:text-navy-200/70">{srv.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-navy-950/10 dark:border-white/10 flex items-center justify-between">
                    <span className="text-xs font-semibold text-ember-600 dark:text-ember-400">Professional Service</span>
                    <Link href="/contact" className="text-xs font-semibold underline hover:text-ember-600 dark:hover:text-ember-400">
                      Book Service
                    </Link>
                  </div>
                </TiltScrollCard3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-y">
        <div className="container-x max-w-4xl">
          <SectionHeading
            eyebrow="Common questions"
            title="Frequently asked questions about our services"
            description="Everything you need to know about safe maintenance, shifting, and lock repair."
          />

          <div className="mt-12 space-y-6">
            {faqs.map((faq, idx) => (
              <Reveal key={faq.question} delay={idx * 0.05}>
                <div className="card-surface rounded-2xl p-6 sm:p-8">
                  <h3 className="font-display text-lg font-bold text-navy-950 dark:text-white">{faq.question}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-950/65 dark:text-navy-200/70">{faq.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="section-y bg-navy-950 text-white">
        <div className="container-x text-center max-w-3xl">
          <PhoneCall className="mx-auto h-12 w-12 text-ember-400" />
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Need immediate lock servicing or safe shifting?</h2>
          <p className="mt-4 text-navy-200/75 text-base leading-relaxed">
            Contact our service desk directly or message us for prompt dispatch.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Book a Service Appointment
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
