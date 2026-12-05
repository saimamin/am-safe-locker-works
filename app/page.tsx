import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CircleDollarSign,
  Handshake,
  Ruler,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { store } from "@/lib/store";
import { SiteShell } from "@/components/site/site-shell";
import { TrustBar } from "@/components/site/trust-bar";
import { SectionHeading } from "@/components/site/section-heading";
import { CategoryCard } from "@/components/site/category-card";
import { FeaturedProducts } from "@/components/site/featured-products";
import { Faq, type FaqItem } from "@/components/site/faq";
import { HeroVisual } from "@/components/site/hero-visual";
import { ProductImage } from "@/components/site/product-image";
import { TiltScrollCard3D } from "@/components/site/motion-primitives";
import Reveal from "@/components/site/reveal";
import { buildPageMetadata, buildOrganizationJsonLd, buildWebsiteJsonLd, buildFaqJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "AM Safe & Works — Bank Vaults, Cash Safes & Security Equipment Manufacturer",
  description:
    "Gujranwala-based manufacturer of bank security equipment, cash safes, strong room doors, safe deposit lockers, fireproof cabinets, and industrial steel racking.",
  path: "/",
});

const features: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: "In-house lock shop",
    body: "Precision dual-control, biometric, and mechanical locking components are fitted and serviced under our own roof.",
    Icon: Wrench,
  },
  {
    title: "Custom fabrication",
    body: "Safes, strong room doors, and locker banks built to exact customer dimensions, gauge thickness, and layout.",
    Icon: Ruler,
  },
  {
    title: "Workshop quality control",
    body: "Heavy-gauge steel forming, welding, and industrial powder coating completed on our own machinery in Gujranwala.",
    Icon: BadgeCheck,
  },
  {
    title: "Direct factory pricing",
    body: "Buying directly from the manufacturer eliminates intermediary markups on institutional and commercial orders.",
    Icon: CircleDollarSign,
  },
  {
    title: "Site survey & advisory",
    body: "Guidance on vault door clearances, locker room capacity planning, and appropriate fire-rating selection.",
    Icon: Handshake,
  },
  {
    title: "Repair & vault shifting",
    body: "Dedicated technical support for servicing existing locks, relocating heavy safes, and upgrading door assemblies.",
    Icon: ShieldCheck,
  },
];

const process = [
  { step: "01", title: "Consultation", body: "Review site security requirements, capacity, and dimensions." },
  { step: "02", title: "Specification", body: "Select locking system, fire resistance, and compartment layout." },
  { step: "03", title: "Manufacturing", body: "Fabricated in our Gujranwala workshop with heavy-gauge steel." },
  { step: "04", title: "Inspection", body: "Bolts, hinges, locks, and powder-coated finish tested prior to dispatch." },
  { step: "05", title: "Delivery & Setup", body: "Nationwide transport, vault placement, and installation support." },
];

const faqs: FaqItem[] = [
  {
    question: "What equipment does AM Safe & Works manufacture and supply?",
    answer:
      "We supply heavy-duty bank locker cabinets, cash safes, biometric and digital electronic safes, fireproof document safes, strong room doors with folding grills, emergency fire exit doors, jewellery safes, office steel cabinets, and industrial storage racks.",
  },
  {
    question: "Can safes and bank lockers be customized to our dimensions?",
    answer:
      "Yes. We manufacture to customer specifications including overall dimensions, locker compartment counts, steel gauge, dual-key or biometric locking options, and powder-coated finishes.",
  },
  {
    question: "Do you service and supply safe locks independently?",
    answer:
      "Yes. We operate our own in-house lock shop and stock biometric fingerprint lock modules, electronic combination keypads, and mechanical dial combination locks.",
  },
  {
    question: "What certifications and credentials does the company hold?",
    answer:
      "AM Safe & Works is ISO 9001:2008 certified, a Gujranwala Chamber of Commerce & Industry (GCCI) member (A-63887), and registered under NTN J858258-0.",
  },
  {
    question: "Where is your workshop located?",
    answer:
      "Our manufacturing workshop and office are at 45 N/A Township, Hafizabad Road, Opposite Rose Garden Marriage Hall, Near Alam Chowk Bypass, Gujranwala, Pakistan.",
  },
  {
    question: "How do I request a price quotation?",
    answer:
      "Open any product page and click Request a Quote, message us directly on WhatsApp, call any of our four workshop lines, or ask our AI assistant bar below.",
  },
];

const workshopPhotos = [
  {
    src: "/products/10-FOR-WEB-02.jpg",
    alt: "Safe Deposit Bank Lockers cabinet",
    label: "Bank Locker Cabinets",
  },
  {
    src: "/products/am-safe-heavy-duty-strong-room-door-with-folding-grill-1.jpg",
    alt: "Heavy Duty Strong Room Door with Folding Grill",
    label: "Strong Room Doors",
  },
  {
    src: "/products/30-FOR-WEB-01.jpg",
    alt: "Double Door Fireproof Safe Model AM-122",
    label: "Fireproof Double Door Safes",
  },
  {
    src: "/products/am-safe-biometric-fingerprint-lock-system.jpg",
    alt: "Biometric Fingerprint Safe Lock System",
    label: "In-House Lock Systems",
  },
];

export default async function HomePage() {
  const db = await store.read();
  const { settings, categories } = db;
  const activeProducts = db.products.filter((product) => product.active);
  const featuredProducts = activeProducts.filter((product) => product.featured);

  const countByCat: Record<string, number> = {};
  for (const p of activeProducts) {
    countByCat[p.categoryId] = (countByCat[p.categoryId] ?? 0) + 1;
  }

  const orgJson = buildOrganizationJsonLd(settings);
  const webJson = buildWebsiteJsonLd(settings);
  const faqJson = buildFaqJsonLd(faqs);

  return (
    <SiteShell settings={settings}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20 lg:py-28">
        <div className="pointer-events-none absolute -left-40 top-[-10rem] h-[36rem] w-[36rem] rounded-full bg-ember-500/12 blur-[120px]" aria-hidden="true" />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <Reveal>
            <p className="eyebrow !text-ember-400">
              <span className="h-2.5 w-1 bg-ember-500" aria-hidden="true" />
              {settings.heroEyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.5rem]">
              {settings.heroTitle}{" "}
              <span className="text-ember-400 underline decoration-ember-500 decoration-4 underline-offset-8">
                {settings.heroAccent}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-200/80 sm:text-lg">
              {settings.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary">
                Browse Catalogue ({activeProducts.length})
                <ArrowRight className="h-4 w-4 text-ember-400" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn-secondary !text-white !border-white/20 hover:!bg-white/10">
                Request a Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-xs font-semibold uppercase tracking-[0.08em] text-navy-200/60">
              <span>{settings.tagline}</span>
              <span className="text-ember-400" aria-hidden="true">·</span>
              <span>Own Manufacturing Workshop</span>
              <span className="text-ember-400" aria-hidden="true">·</span>
              <span>In-House Lock Shop</span>
            </div>
          </Reveal>

          <HeroVisual />
        </div>
      </section>

      <TrustBar credentials={settings.credentials} />

      {/* Product Ranges */}
      <section className="section-y bg-steel-50 dark:bg-obsidian-950">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Equipment Categories"
              title="Security hardware for banks, commerce & institutions."
              description={`Browse ${categories.length} specialized manufacturing ranges across ${activeProducts.length} models.`}
            />
            <Link
              href="/shop"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-navy-950 dark:text-white transition-colors hover:text-ember-600 dark:hover:text-ember-400"
            >
              View full catalogue <ArrowUpRight className="h-4 w-4 text-ember-500" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                count={countByCat[category.id] ?? 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-y border-y border-navy-950/10 bg-white/60 dark:border-white/10 dark:bg-obsidian-900/60">
        <div className="container-x">
          <SectionHeading
            eyebrow="Featured Models"
            title="Flagship safes, lockers & vault doors."
            description="Selected models from our current range. Every unit can be built or configured to your site specifications."
          />
          <FeaturedProducts products={featuredProducts} categories={categories} />
        </div>
      </section>

      {/* Capabilities & Workshop */}
      <section className="section-y bg-steel-50 dark:bg-obsidian-950">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="grid grid-cols-2 gap-4">
            {workshopPhotos.map((item) => (
              <TiltScrollCard3D
                key={item.label}
                className="overflow-hidden rounded-2xl border border-navy-950/10 card-surface shadow-sm"
              >
                <div className="aspect-square bg-white dark:bg-navy-900 p-4">
                  <ProductImage
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="border-t border-navy-950/10 dark:border-white/10 bg-steel-100 dark:bg-navy-950 px-3 py-2.5 text-center text-xs font-bold text-navy-950 dark:text-white">
                  {item.label}
                </p>
              </TiltScrollCard3D>
            ))}
          </div>

          <div>
            <SectionHeading
              eyebrow="Workshop & Craftsmanship"
              title={settings.aboutTitle}
              description={settings.aboutBody}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map(({ title, body, Icon }) => (
                <div key={title} className="card-surface rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ember-500/10 text-ember-600 dark:bg-ember-500/20 dark:text-ember-400">
                      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-sm font-bold text-navy-950 dark:text-white">{title}</h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-navy-950/65 dark:text-navy-200/70">{body}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">
                Company Profile
                <ArrowUpRight className="h-4 w-4 text-ember-400" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Contact Workshop
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Production Workflow */}
      <section className="section-y bg-navy-950 text-white">
        <div className="container-x">
          <SectionHeading
            light
            eyebrow="Production Workflow"
            title="From specification to installation."
            description="Every order follows a structured fabrication and inspection process at our Gujranwala facility."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((item) => (
              <div key={item.step} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <span className="font-mono text-xs font-bold tabular-nums text-ember-400">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-200/70">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y bg-steel-50 dark:bg-obsidian-950">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions."
            description="Practical answers about custom sizing, locking options, and ordering directly from our workshop."
          />
          <Faq items={faqs} />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow !text-ember-400">
              Direct Factory Enquiries
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white text-balance sm:text-4xl">
              Need custom dimensions or bulk bank locker pricing?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-navy-200/75">
              Share your requirements with our team for technical guidance and a direct quotation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/contact" className="btn-primary">
              Request a Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/shop" className="btn-secondary !text-white !border-white/20 hover:!bg-white/10">
              Browse All Products
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
