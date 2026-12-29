import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  CircleDollarSign,
  Handshake,
  Ruler,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { store } from "@/lib/store";
import {
  consolidateHomepageCategories,
  selectHomepageFeaturedProducts,
  WHAT_WE_PROVIDE_PILLARS,
} from "@/lib/homepage-catalog";
import { SiteShell } from "@/components/site/site-shell";
import { Marquee } from "@/components/site/marquee";
import { TrustBar } from "@/components/site/trust-bar";
import { SectionHeading } from "@/components/site/section-heading";
import { CategoryCard } from "@/components/site/category-card";
import { FeaturedProducts } from "@/components/site/featured-products";
import { ParallaxCollage } from "@/components/site/parallax-collage";
import { Counter } from "@/components/site/counter";
import { Faq, type FaqItem } from "@/components/site/faq";
import { GsapHomeChoreography } from "@/components/site/gsap-motion";
import Reveal from "@/components/site/reveal";

export const dynamic = "force-dynamic";

const features: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: "In-house lock shop",
    body: "Precision dual-key, combination, and biometric locking assemblies fabricated and serviced under our own roof.",
    Icon: Wrench,
  },
  {
    title: "Custom manufacturing",
    body: "Bank lockers, safes, and vault doors engineered to your exact dimensions, steel gauge, and interior layout.",
    Icon: Ruler,
  },
  {
    title: "Quality workmanship",
    body: "Heavy-plate bending, reinforced hinge welds, and anti-corrosion powder coating on our own Gujranwala machinery.",
    Icon: BadgeCheck,
  },
  {
    title: "Factory-direct pricing",
    body: "Direct workshop production without middlemen ensures dependable commercial and bank security equipment.",
    Icon: CircleDollarSign,
  },
  {
    title: "End-to-end service",
    body: "Technical site consultation, specification planning, dispatch, and on-site installation support.",
    Icon: Handshake,
  },
  {
    title: "Repair & vault shifting",
    body: "Heavy safe relocation, lock retrofitting, servicing, and emergency opening across Pakistan.",
    Icon: ShieldCheck,
  },
];

const process = [
  { step: "01", title: "Consultation", body: "We assess your vault room dimensions, risk profile, and capacity targets." },
  { step: "02", title: "Custom Design", body: "Steel gauge, compartments, and locking mechanisms tailored to specification." },
  { step: "03", title: "Manufacturing", body: "Built in our Gujranwala workshop with in-house machinery and lock smithing." },
  { step: "04", title: "Quality Check", body: "Bolt throw, fire seals, key control, and powder-coat finish tested before dispatch." },
  { step: "05", title: "Delivery & Setup", body: "Heavy transport, vault rigging, placement, and operator handover." },
];

const leadership: {
  name: string;
  role: string;
  initials: string;
  image?: string;
  imagePosition?: string;
  summary: string;
}[] = [
  {
    name: "Ahmad Raza",
    role: "Chief Executive Officer (CEO)",
    initials: "AR",
    image: "/assets/aistudio/540406486_1798402202418070_4acd5a2c.jpg",
    imagePosition: "object-[50%_14%]",
    summary:
      "Leads manufacturing strategy, banking sector partnerships, and ISO quality standards across all safe and locker production lines.",
  },
  {
    name: "M. Mehmood Ahmed",
    role: "Managing Director",
    initials: "MA",
    image: "/assets/aistudio/376993962_1798288325999877_71eb56a8.jpg",
    imagePosition: "object-[50%_12%]",
    summary:
      "Directs workshop operations, custom engineering specifications, in-house lock smithing, and nationwide vault installation teams.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "What does AM Safe & Locker Works manufacture and provide?",
    answer:
      "We manufacture Safe Deposit Bank Locker Cabinets, Strong Room Vault Doors, Cash Safes, Biometric & Digital Safes, Fireproof Document Cabinets, Jewellery Vaults, Office Steel Furniture, and Industrial Racking — alongside lock servicing and heavy vault shifting.",
  },
  {
    question: "Can equipment be built to custom bank or showroom specifications?",
    answer:
      "Yes. Dimensions, steel plate thickness, locker compartment layouts, dual-custodian key locks, and powder-coated finishes can all be customized inside our Gujranwala workshop.",
  },
  {
    question: "Are your locks engineered and serviced in-house?",
    answer:
      "Yes. Our dedicated lock shop fabricates, fits, and services precision mechanical, dual-control, combination, and electronic locking assemblies.",
  },
  {
    question: "What certifications and credentials does AM Safe & Locker Works hold?",
    answer:
      "We operate as an ISO 9001:2008 Certified manufacturer, GCCI Member (A-63887), and registered taxpayer (NTN J858258-0) in Gujranwala, Pakistan.",
  },
  {
    question: "Do you supply and shift heavy vaults outside Gujranwala?",
    answer:
      "Yes. We supply and install equipment for banks, jewellers, factories, and offices nationwide, including safe relocation and servicing.",
  },
];

export default async function HomePage() {
  const db = await store.read();
  const { settings, categories } = db;
  const activeProducts = db.products.filter((product) => product.active);
  const consolidatedCategories = consolidateHomepageCategories(categories, activeProducts);
  const featuredSelection = selectHomepageFeaturedProducts(activeProducts, categories);

  return (
    <SiteShell settings={settings}>
      <GsapHomeChoreography>
        {/* Hero with Full-Bleed Vault Background Photography */}
        <section className="relative -mt-[78px] overflow-hidden bg-[#050912] pt-[96px] text-white sm:-mt-[96px] sm:pt-[118px] lg:-mt-[100px] lg:pt-[124px]">
          {/* Background vault photograph */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/hero-vault-bg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-[68%_center]"
          />
          {/* Directional contrast scrim for crisp typography & unobstructed vault door */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040812]/95 via-[#071124]/82 to-[#071124]/30 max-lg:bg-[#040812]/72"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040812]/88 via-transparent to-[#040812]/48"
            aria-hidden="true"
          />

          <div className="container-x relative flex min-h-[540px] flex-col justify-between gap-10 pb-12 pt-8 sm:min-h-[600px] sm:pb-14 sm:pt-12 lg:min-h-[650px] lg:pb-16 lg:pt-16">
            <div className="max-w-2xl">
              <div className="gsap-hero-item">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                  Gujranwala · Direct Factory · ISO 9001:2008
                </p>
              </div>

              <h1 className="gsap-hero-item mt-5 font-display text-[2.15rem] font-bold leading-[1.08] tracking-[-0.025em] text-white text-balance sm:text-5xl lg:text-[3.75rem]">
                Bank Vaults, Safes &amp;{" "}
                <span className="text-gold-400">Steel Security</span> Built to Order.
              </h1>

              <p className="gsap-hero-item mt-5 max-w-xl text-base leading-relaxed text-steel-200 sm:text-lg">
                Direct Gujranwala factory manufacturing for commercial banks, jewellers, offices, and
                warehouses — bank locker cabinets, strong room doors, fireproof safes, steel furniture,
                and heavy racking under one roof.
              </p>

              <div className="gsap-hero-item mt-8 flex flex-wrap gap-3">
                <Link href="/shop" className="btn-primary">
                  Explore Products
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400 hover:bg-white/15"
                >
                  Contact Workshop
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Quiet bottom equipment line strip — leaves vault door completely unobstructed */}
            <div className="gsap-hero-item border-t border-white/15 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold tracking-[0.08em] text-steel-200">
                  {[
                    { label: "Bank Lockers", href: "/shop?category=bank-range" },
                    { label: "Strong Room Doors", href: "/shop?category=doors" },
                    { label: "Biometric & Fire Safes", href: "/shop?category=electronic-lockers" },
                    { label: "Jewellery Vaults", href: "/shop?category=jewellery-lockers" },
                    { label: "In-House Lock Shop", href: "/about" },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="whitespace-nowrap text-white/85 transition-colors hover:text-gold-400"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-400/95">
                  <span>{settings.tagline}</span>
                  <span aria-hidden="true" className="text-white/35">·</span>
                  <span>{activeProducts.length}+ Models In-House</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/75 to-transparent"
            aria-hidden="true"
          />
        </section>

        <Marquee items={["BANK LOCKERS", "STRONG ROOM DOORS", "CASH SAFES", "FIREPROOF VAULTS", "JEWELLERY SAFES", "STEEL RACKS"]} />

        <TrustBar credentials={settings.credentials} />

        {/* What We Actually Provide — 4 Core Pillars */}
        <section className="section-y gsap-depth-group bg-surface/50">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="What we provide"
                title={
                  <>
                    Four divisions under <span className="text-accent-text">one roof.</span>
                  </>
                }
                description="Every physical security asset we fabricate, service, and install across Pakistan."
              />
              <Link
                href="/shop"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-foreground transition-colors hover:text-accent-text"
              >
                Explore full catalog <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {WHAT_WE_PROVIDE_PILLARS.map((pillar) => (
                <article
                  key={pillar.id}
                  className="gsap-depth-card gsap-tilt-card card-surface group flex flex-col justify-between overflow-hidden p-6 transition-all duration-300 hover:border-accent/60 hover:shadow-lift sm:p-7"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <div className="h-36 w-full shrink-0 overflow-hidden rounded-2xl bg-[#dfe4ea] sm:h-32 sm:w-36">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent-text">
                        {pillar.code}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold leading-snug text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.subtitle}</p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-border/80 pt-4">
                    {pillar.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-2">
                    <Link
                      href={pillar.href}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-text transition-colors hover:opacity-80"
                    >
                      {pillar.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Main Catalog Categories */}
        <section className="section-y gsap-depth-group">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Product Catalog"
                title={
                  <>
                    Main categories across <span className="text-accent-text">our factory.</span>
                  </>
                }
                description="Select any main equipment category manufactured in our Gujranwala workshop."
              />
              <Link
                href="/shop"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-foreground transition-colors hover:text-accent-text"
              >
                View all {activeProducts.length} models <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-2.5 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {consolidatedCategories.map(({ category, count }, index) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  count={count}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Real-Photo Products */}
        <section className="section-y gsap-depth-group bg-surface/60">
          <div className="container-x">
            <SectionHeading
              eyebrow="Selected equipment"
              title={
                <>
                  Built to protect. <span className="text-accent-text">Made to last.</span>
                </>
              }
              description="Filter key models across our manufacturing lines. Every unit can be tailored to site requirements."
            />
            <FeaturedProducts
              products={featuredSelection.products}
              categories={featuredSelection.categories}
            />
          </div>
        </section>

        {/* Parallax Workshop Collage */}
        <ParallaxCollage />

        {/* Why AM Safe */}
        <section className="section-y gsap-depth-group">
          <div className="container-x">
            <SectionHeading
              eyebrow="Why AM Safe & Locker Works"
              title={
                <>
                  The difference is in <span className="text-accent-text">how we build.</span>
                </>
              }
              description="Direct factory steel fabrication paired with our own in-house lock shop in Gujranwala."
              align="center"
              className="!max-w-3xl"
            />
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ title, body, Icon }) => (
                <div
                  key={title}
                  className="gsap-depth-card gsap-tilt-card group card-surface h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-lift"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-border bg-background text-accent-text transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-[#071124]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold text-foreground">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Showcase (CEO & Managing Director) */}
        <section className="section-y gsap-depth-group bg-surface/60">
          <div className="container-x">
            <SectionHeading
              eyebrow="Leadership"
              title={
                <>
                  Guided by <span className="text-accent-text">hands-on expertise.</span>
                </>
              }
              description="Direct executive accountability from raw steel selection to bank vault installation."
              align="center"
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {leadership.map((leader) => (
                <div
                  key={leader.name}
                  className="gsap-depth-card card-surface flex flex-row items-center justify-between gap-4 p-5 sm:gap-6 sm:p-7"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-text sm:text-xs sm:tracking-[0.16em]">
                      {leader.role}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-foreground sm:text-2xl">
                      {leader.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted sm:mt-2.5 sm:text-sm">
                      {leader.summary}
                    </p>
                  </div>
                  {leader.image ? (
                    <div className="relative h-44 w-32 shrink-0 overflow-hidden rounded-2xl border border-accent/30 bg-[#f0f1f3] shadow-md ring-1 ring-black/5 dark:ring-white/10 sm:h-60 sm:w-44 lg:h-56 lg:w-44 xl:h-64 xl:w-48">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={leader.image}
                        alt={`${leader.name} — ${leader.role}`}
                        draggable={false}
                        className={`h-full w-full object-cover ${leader.imagePosition ?? "object-top"}`}
                      />
                    </div>
                  ) : (
                    <div
                      className="relative flex h-44 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-accent/40 bg-gradient-to-br from-navy-900 via-steel-800 to-black text-white shadow-md sm:h-60 sm:w-44 lg:h-56 lg:w-44 xl:h-64 xl:w-48"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 80 80" className="h-20 w-20 opacity-90">
                        <circle cx="40" cy="28" r="13" fill="rgba(224,159,29,0.25)" stroke="#eeb93e" strokeWidth="2" />
                        <path
                          d="M16 70c2-14 12-22 24-22s22 8 24 22"
                          fill="rgba(224,159,29,0.18)"
                          stroke="#eeb93e"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute bottom-2 right-2 rounded-md bg-black/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-gold-300">
                        {leader.initials}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5-Step Process with GSAP Scrubbed Rail */}
        <section className="section-y gsap-workflow-section bg-background text-foreground">
          <div className="container-x">
            <SectionHeading
              light
              eyebrow="How we work"
              title={
                <>
                  From first call to <span className="text-accent-text">final handover.</span>
                </>
              }
              description="A structured factory workflow engineered around your site security needs."
              align="center"
            />
            <div className="relative mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              <div
                className="pointer-events-none absolute left-0 right-0 top-6 hidden h-0.5 bg-border lg:block"
                aria-hidden="true"
              >
                <div className="gsap-workflow-progress h-full w-full bg-gold-500" />
              </div>
              {process.map((item) => (
                <div key={item.step} className="relative">
                  <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-gold-500 bg-background font-display text-sm font-bold text-accent-text">
                    {item.step}
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Numbers */}
        <section className="border-y border-border bg-surface py-16 text-foreground sm:py-20">
          <div className="container-x grid gap-10 sm:grid-cols-3">
            <Counter value={consolidatedCategories.length} label="Equipment categories" />
            <Counter value={activeProducts.length} suffix="+" label="Products in our range" />
            <Counter value={settings.phones.length} label="Direct workshop lines" />
          </div>
        </section>

        {/* FAQ */}
        <section className="section-y bg-background">
          <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Questions? <span className="text-accent-text">Answered.</span>
                </>
              }
              description="Key information about our equipment, custom builds, and nationwide delivery."
            />
            <Faq items={faqs} />
          </div>
        </section>

        {/* Contact CTA */}
        <section className="relative overflow-hidden border-t border-border bg-surface py-20 text-foreground sm:py-24">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[90px]"
            aria-hidden="true"
          />
          <div className="container-x relative">
            <Reveal className="mx-auto max-w-3xl text-center">
              <span className="eyebrow !text-accent-text">Let&apos;s talk security</span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] text-balance sm:text-5xl">
                Tell us what you need to <span className="text-accent-text">protect.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Speak directly with our Gujranwala engineering team about custom specifications,
                bank vault installations, or shifting.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="btn-primary">
                  Contact Workshop
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/shop" className="btn-ghost">
                  Browse the Shop
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </GsapHomeChoreography>
    </SiteShell>
  );
}
