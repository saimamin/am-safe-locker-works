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
import { Marquee } from "@/components/site/marquee";
import { TrustBar } from "@/components/site/trust-bar";
import { SectionHeading } from "@/components/site/section-heading";
import { CategoryCard } from "@/components/site/category-card";
import { FeaturedProducts } from "@/components/site/featured-products";
import { ParallaxCollage } from "@/components/site/parallax-collage";
import { Counter } from "@/components/site/counter";
import { Faq, type FaqItem } from "@/components/site/faq";
import Reveal from "@/components/site/reveal";

export const dynamic = "force-dynamic";

const features: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: "In-house lock shop",
    body: "Precision locking components are fabricated and serviced under our own roof.",
    Icon: Wrench,
  },
  {
    title: "Custom manufacturing",
    body: "Products built to customer specifications — size, layout and finish.",
    Icon: Ruler,
  },
  {
    title: "Quality workmanship",
    body: "Careful fabrication and finishing on our own machinery in Gujranwala.",
    Icon: BadgeCheck,
  },
  {
    title: "Competitive pricing",
    body: "Direct manufacturing means practical, cost-effective security solutions.",
    Icon: CircleDollarSign,
  },
  {
    title: "Professional service",
    body: "From consultation and design through to installation and aftercare.",
    Icon: Handshake,
  },
  {
    title: "Total protection",
    body: "Repairing, shifting and upgrading existing safes and security equipment.",
    Icon: ShieldCheck,
  },
];

const process = [
  { step: "01", title: "Consultation", body: "We understand your site, risks and storage requirements." },
  { step: "02", title: "Custom Design", body: "Layout, capacity and locking options are planned around you." },
  { step: "03", title: "Manufacturing", body: "Fabricated in our own workshop using our own machinery." },
  { step: "04", title: "Quality Check", body: "Locks, doors and finishes are checked before dispatch." },
  { step: "05", title: "Delivery", body: "Supply, shifting and professional installation support." },
];

const faqs: FaqItem[] = [
  {
    question: "What does AM Safe & Locker Works manufacture?",
    answer:
      "We manufacture bank locker cabinets, locker boxes, cash safes, strong room doors, fireproof safes and office steel furniture. We also repair and shift security equipment.",
  },
  {
    question: "Can products be made to our specifications?",
    answer:
      "Yes. We manufacture to customer specifications, including size, capacity, locking arrangement and finish. Share your requirements through the quote form and we will discuss the options with you.",
  },
  {
    question: "Are your locks made in-house?",
    answer:
      "Yes. We operate our own lock shop, which lets us fabricate, fit and service precision locking components as part of the products we build.",
  },
  {
    question: "Are you a certified manufacturer?",
    answer:
      "The company is ISO 9001:2008 certified, a GCCI member (A-63887) and holds NTN J858258-0. These details are also listed in our company profile.",
  },
  {
    question: "Where are you located?",
    answer:
      "Our workshop and office are at 45 N/A Township, Hafizabad Road, Opposite Rose Garden Marriage Hall, Near Alam Chowk Bypass, Gujranwala, Pakistan.",
  },
  {
    question: "How do I get a price quote?",
    answer:
      "Call any of our contact numbers, message us on WhatsApp, or send an inquiry with your requirements. We will confirm the specification and pricing directly with you.",
  },
];

export default async function HomePage() {
  const db = await store.read();
  const { settings, categories } = db;
  const activeProducts = db.products.filter((product) => product.active);
  const featuredProducts = activeProducts.filter((product) => product.featured);

  return (
    <SiteShell settings={settings}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-48 -top-52 h-[34rem] w-[34rem] rounded-full bg-ember-500/15 blur-[110px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-64 -right-40 h-[40rem] w-[40rem] rounded-full bg-navy-600/30 blur-[110px]" aria-hidden="true" />

        <div className="container-x relative grid gap-14 py-20 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14 lg:py-28">
          <div>
            <Reveal>
              <span className="eyebrow !text-ember-400">
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                {settings.heroEyebrow}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.03] tracking-tight text-balance sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem]">
                {settings.heroTitle} <span className="text-ember-500">{settings.heroAccent}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-navy-200/80 sm:text-lg">
                {settings.heroDescription}
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">
                  Get a Quote
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/shop" className="btn-ghost">
                  Explore Products
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember-500" aria-hidden="true" />
                  {settings.tagline}
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember-500" aria-hidden="true" />
                  Own manufacturing workshop
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="relative">
            <div className="relative mx-auto max-w-md animate-float">
              <div className="absolute inset-6 rounded-[2.5rem] bg-ember-500/25 blur-3xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/product-safe.svg" alt="Steel cash safe manufactured by AM Safe & Locker Works" className="w-full" />
              </div>
            </div>
            <div className="absolute -left-2 bottom-6 rounded-2xl border border-white/10 bg-navy-900/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ember-400">Certification</p>
              <p className="mt-1 text-sm font-bold text-white">{settings.credentials[0] ?? "ISO 9001:2008 Certified"}</p>
            </div>
            <div className="absolute -right-1 top-8 rounded-2xl border border-white/10 bg-navy-900/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ember-400">Workshop</p>
              <p className="mt-1 text-sm font-bold text-white">Gujranwala, Pakistan</p>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ember-500/70 to-transparent" aria-hidden="true" />
      </section>

      <Marquee items={["SECURE", "RELIABLE", "TRUSTED", "BANK LOCKERS", "CASH SAFES"]} />

      <TrustBar credentials={settings.credentials} />

      {/* Featured categories */}
      <section className="section-y">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="What we make"
              title={
                <>
                  Security equipment for <span className="text-ember-600">every need.</span>
                </>
              }
              description="From bank-grade locker systems to everyday steel storage — five ranges, manufactured under one roof."
            />
            <Link
              href="/shop"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-navy-950 transition-colors hover:text-ember-600"
            >
              View all products <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {categories.map((category, index) => (
              <Reveal key={category.id} delay={(index % 5) * 0.06}>
                <CategoryCard category={category} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="section-y bg-white/60">
        <div className="container-x">
          <SectionHeading
            eyebrow="Selected products"
            title={
              <>
                Built to protect. <span className="text-ember-600">Made to last.</span>
              </>
            }
            description="A selection from our manufacturing range. Every product can be adapted to your specifications."
          />
          <FeaturedProducts products={featuredProducts} categories={categories} />
        </div>
      </section>

      {/* Manufacturing range parallax */}
      <ParallaxCollage />

      {/* Why AM Safe */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why AM Safe"
            title={
              <>
                The difference is in <span className="text-ember-600">how we build.</span>
              </>
            }
            description="A Gujranwala manufacturer with its own workshop, machinery and lock shop — working directly with customers since the beginning."
            align="center"
            className="!max-w-3xl"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ title, body, Icon }, index) => (
              <Reveal key={title} delay={(index % 3) * 0.07}>
                <div className="group card-surface h-full p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-ember-500/30 hover:shadow-lift">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-950 text-ember-400 transition-colors duration-300 group-hover:bg-ember-500 group-hover:text-white">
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

      {/* Process */}
      <section className="section-y bg-navy-950 text-white">
        <div className="container-x">
          <SectionHeading
            light
            eyebrow="How we work"
            title={
              <>
                From first call to <span className="text-ember-400">final handover.</span>
              </>
            }
            description="A straightforward process built around your requirements."
            align="center"
          />
          <div className="relative mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-white/15 lg:block" aria-hidden="true" />
            {process.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.08}>
                <div className="relative">
                  <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-ember-500/60 bg-navy-950 font-display text-sm font-bold text-ember-400">
                    {item.step}
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-200/65">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="border-b border-white/10 bg-navy-900 py-16 text-white sm:py-20">
        <div className="container-x grid gap-10 sm:grid-cols-3">
          <Counter value={categories.length} label="Product categories" />
          <Counter value={activeProducts.length} suffix="+" label="Products in our range" />
          <Counter value={settings.phones.length} label="Contact lines" />
        </div>
      </section>

      {/* About teaser */}
      <section className="section-y">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-navy-50" aria-hidden="true" />
              <div className="relative grid grid-cols-2 gap-3 overflow-hidden rounded-[2rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/product-locker.svg" alt="Bank locker cabinet" className="aspect-square w-full rounded-2xl bg-navy-50 object-contain p-4" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/product-door.svg" alt="Strong room door" className="aspect-square w-full rounded-2xl bg-navy-50 object-contain p-4" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/product-fireproof.svg" alt="Fireproof safe" className="aspect-square w-full rounded-2xl bg-navy-50 object-contain p-4" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/product-furniture.svg" alt="Office steel furniture" className="aspect-square w-full rounded-2xl bg-navy-50 object-contain p-4" />
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="About us" title={settings.aboutTitle} />
            <Reveal delay={0.08}>
              <p className="mt-6 text-base leading-relaxed text-navy-950/60">{settings.aboutBody}</p>
              <p className="mt-4 text-sm leading-relaxed text-navy-950/55">
                The business is a sole proprietorship led by owner Mr. Ahmad Raza Mehmood, serving
                banks, businesses and commercial customers from Gujranwala.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <Link href="/about" className="btn-primary mt-8">
                More about us
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y bg-white/60">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Questions? <span className="text-ember-600">Answered.</span>
              </>
            }
            description="A few things customers often ask us. Need something specific? Just get in touch."
          />
          <Faq items={faqs} />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember-500/10 blur-[90px]" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="eyebrow !text-ember-400">Let&apos;s talk security</span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] text-balance sm:text-5xl lg:text-6xl">
              Tell us what you need to <span className="text-ember-400">protect.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-navy-200/75 sm:text-lg">
              Share your requirements and we will come back with a practical solution and a quote.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-primary">
                Request a Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/shop" className="btn-ghost">
                Browse the shop
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
