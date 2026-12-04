import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { store } from "@/lib/store";
import { SiteShell } from "@/components/site/site-shell";
import { ProductGallery } from "@/components/site/product-gallery";
import { ProductCard } from "@/components/site/product-card";
import { ContactForm } from "@/components/site/contact-form";
import { SectionHeading } from "@/components/site/section-heading";
import Reveal from "@/components/site/reveal";
import { telHref, whatsappHref } from "@/components/site/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await store.getProduct(slug);
  if (!product || !product.active) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const db = await store.read();
  const product = db.products.find(
    (item) => (item.id === slug || item.slug === slug) && item.active,
  );
  if (!product) notFound();

  const category = db.categories.find((item) => item.id === product.categoryId);
  const related = db.products
    .filter((item) => item.active && item.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.categoryId === product.categoryId ? 1 : 0;
      const bMatch = b.categoryId === product.categoryId ? 1 : 0;
      return bMatch - aMatch || a.sortOrder - b.sortOrder;
    })
    .slice(0, 4);

  const images = [product.image, ...product.gallery].filter(Boolean);
  const specifications = Object.entries(product.specifications ?? {});

  return (
    <SiteShell settings={db.settings}>
      <div className="container-x py-8 sm:py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-foreground/50">
          <Link href="/" className="hover:text-accent-text">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/shop" className="hover:text-accent-text">Shop</Link>
          {category ? (
            <>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href={`/shop?category=${encodeURIComponent(category.slug)}`} className="hover:text-accent-text">
                {category.name}
              </Link>
            </>
          ) : null}
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <ProductGallery images={images} name={product.name} />
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              {product.badge ? (
                <span className="inline-flex rounded-full bg-gold-500/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent-text">
                  {product.badge}
                </span>
              ) : null}
              {category ? (
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-foreground/45">
                  {category.name}
                </p>
              ) : null}
              <h1 className="mt-2 font-display text-3xl font-bold leading-[1.1] text-balance text-foreground sm:text-4xl lg:text-5xl">
                {product.name}
              </h1>
              {product.modelNumber ? (
                <p className="mt-3 inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-muted">
                  Model {product.modelNumber}
                </p>
              ) : null}
              {product.referenceNumber ? (
                <p className="mt-2 inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-muted">
                  Reference {product.referenceNumber}
                </p>
              ) : null}
              <p className="mt-5 text-base leading-relaxed text-foreground/60">{product.shortDescription}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#quote" className="btn-primary">
                  Request a Quote
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href={telHref(db.settings.phones[0] ?? "03071724246")} className="btn-ghost !border-border !text-foreground hover:!border-border">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call us
                </a>
                <a
                  href={whatsappHref(db.settings.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-bold text-foreground transition-all hover:border-border hover:bg-surface"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>

              {product.features.length ? (
                <div className="mt-10">
                  <h2 className="font-display text-lg font-bold text-foreground">Key features</h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground/65">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-500/10 text-accent-text">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {specifications.length ? (
                <div className="mt-10 overflow-hidden rounded-2xl border border-border">
                  <h2 className="border-b border-border bg-surface/60 px-5 py-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-foreground">
                    Specifications
                  </h2>
                  <dl className="divide-y divide-border">
                    {specifications.map(([key, value]) => (
                      <div key={key} className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:justify-between">
                        <dt className="text-sm font-semibold text-foreground/55">{key}</dt>
                        <dd className="text-sm font-bold text-foreground">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-14 max-w-4xl rounded-3xl border border-border bg-surface p-7 sm:p-10">
            <span className="eyebrow">Product overview</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-foreground">Description</h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/60">{product.description}</p>
            <div className="mt-7 flex items-start gap-3 rounded-2xl bg-surface p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-foreground/65">
                Manufactured in our own workshop in Gujranwala to customer specifications.
                Contact us for sizing, locking options and current pricing.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Quote form */}
      <section id="quote" className="section-y bg-surface/60">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="Get a quote"
            title={
              <>
                Interested in the <span className="text-accent-text">{product.name}?</span>
              </>
            }
            description="Tell us your requirements and we will get back to you with options and pricing."
          />
          <ContactForm
            productId={product.id}
            productName={product.name}
            heading="Request a Quote"
            subheading="Name, phone and a short message are all we need to start."
          />
        </div>
      </section>

      {/* Related products */}
      {related.length ? (
        <section className="section-y">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <SectionHeading
                eyebrow="More from the range"
                title={
                  <>
                    You may also <span className="text-accent-text">need.</span>
                  </>
                }
              />
              <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-accent-text">
                View all <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  categoryName={db.categories.find((cat) => cat.id === item.categoryId)?.name}
                />
              ))}
            </div>
            <Link href="/shop" className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-foreground/65 hover:text-accent-text">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to the shop
            </Link>
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}
