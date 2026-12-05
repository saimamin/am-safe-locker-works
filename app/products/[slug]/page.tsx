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
import { AddToCartButton } from "@/components/site/add-to-cart-button";
import { telHref, whatsappHref } from "@/components/site/utils";
import { buildProductJsonLd } from "@/lib/seo";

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
  const paragraphs = product.description
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const productJson = buildProductJsonLd({
    product,
    categoryName: category?.name,
    settings: db.settings,
  });

  return (
    <SiteShell settings={db.settings}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJson) }}
      />

      <div className="container-x py-8 sm:py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-navy-950/60 dark:text-white/60">
          <Link href="/" className="hover:text-ember-600 dark:hover:text-ember-400">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/shop" className="hover:text-ember-600 dark:hover:text-ember-400">Catalogue</Link>
          {category ? (
            <>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href={`/shop?category=${encodeURIComponent(category.slug)}`} className="hover:text-ember-600 dark:hover:text-ember-400">
                {category.name}
              </Link>
            </>
          ) : null}
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-navy-950 dark:text-white">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <ProductGallery images={images} name={product.name} />

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-navy-950/60 dark:text-white/60">
              {category ? <span>{category.name}</span> : null}
              {category && product.badge ? <span aria-hidden="true">·</span> : null}
              {product.badge ? <span className="text-ember-600 dark:text-ember-400">{product.badge}</span> : null}
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold leading-[1.12] text-navy-950 dark:text-white text-balance sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-navy-950/70 dark:text-navy-200/80">
              {product.shortDescription}
            </p>

            <div className="mt-6 card-surface rounded-2xl p-6 shadow-sm">
              <div className="flex items-baseline justify-between gap-4 border-b border-navy-950/10 dark:border-white/10 pb-4">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy-950/50 dark:text-white/50">
                  Pricing &amp; Availability
                </span>
                <span className="font-display text-lg font-bold tabular-nums text-navy-950 dark:text-white">
                  {product.price ? `PKR ${product.price.toLocaleString()}` : "Custom Quote on Request"}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <AddToCartButton
                  variant="detail"
                  openDrawerOnAdd
                  product={{
                    slug: product.slug,
                    name: product.name,
                    categoryName: category?.name,
                    image: product.image,
                    shortDescription: product.shortDescription,
                    price: product.price,
                    specifications: product.specifications,
                  }}
                />
                <a href="#quote" className="btn-primary flex-1 sm:flex-none">
                  Request a Quote
                  <ArrowUpRight className="h-4 w-4 text-ember-400" aria-hidden="true" />
                </a>
                <a
                  href={telHref(db.settings.phones[0] ?? "03071724246")}
                  className="btn-secondary"
                >
                  <Phone className="h-4 w-4 text-ember-600 dark:text-ember-400" aria-hidden="true" />
                  Call Workshop
                </a>
                <a
                  href={whatsappHref(db.settings.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle className="h-4 w-4 text-ember-600 dark:text-ember-400" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>

            {product.features.length ? (
              <div className="mt-8">
                <h2 className="font-display text-base font-bold text-navy-950 dark:text-white">Key Features</h2>
                <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-snug text-navy-950/75 dark:text-navy-200/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember-500" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {specifications.length ? (
              <div className="mt-8 overflow-hidden card-surface rounded-2xl shadow-sm">
                <h2 className="border-b border-navy-950/10 dark:border-white/10 bg-navy-950/5 dark:bg-white/5 px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-navy-950 dark:text-white">
                  Specifications
                </h2>
                <dl className="divide-y divide-navy-950/10 dark:divide-white/10">
                  {specifications.map(([key, value]) => (
                    <div key={key} className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-sm font-medium text-navy-950/60 dark:text-white/60">{key}</dt>
                      <dd className="text-sm font-semibold tabular-nums text-navy-950 dark:text-white sm:text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-12 card-surface rounded-3xl p-6 shadow-sm sm:p-10">
          <p className="eyebrow !text-ember-600 dark:!text-ember-400">
            Product Overview
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy-950 dark:text-white">Description</h2>
          <div className="mt-4 max-w-4xl space-y-4 text-base leading-relaxed text-navy-950/70 dark:text-navy-200/80">
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-navy-950/10 dark:border-white/10 bg-navy-950/5 dark:bg-white/5 p-5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-ember-600 dark:text-ember-400" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-navy-950/80 dark:text-navy-200/90">
              Built and supplied by AM Safe &amp; Works, Gujranwala. Custom dimensions, steel
              gauges, and locking configurations can be tailored to your requirements.
            </p>
          </div>
        </div>
      </div>

      {/* Quote form */}
      <section id="quote" className="section-y bg-steel-50 dark:bg-obsidian-950">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="Request a Quote"
            title={`Enquire about ${product.name}`}
            description="Share quantity, dimensions, or delivery city and our team will confirm options and pricing."
          />
          <ContactForm
            productId={product.id}
            productName={product.name}
            heading="Direct Factory Enquiry"
            subheading="Name, phone number, and your requirement are all we need."
          />
        </div>
      </section>

      {/* Related products */}
      {related.length ? (
        <section className="section-y border-t border-navy-950/10 dark:border-white/10">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <SectionHeading
                eyebrow="Related Equipment"
                title="More in this range."
              />
              <Link href="/shop" className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-950 dark:text-white hover:text-ember-600 dark:hover:text-ember-400">
                View full catalogue <ArrowUpRight className="h-4 w-4 text-ember-500" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  categoryName={db.categories.find((cat) => cat.id === item.categoryId)?.name}
                />
              ))}
            </div>
            <Link href="/shop" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-navy-950/70 dark:text-navy-200/70 hover:text-navy-950 dark:hover:text-white">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to catalogue
            </Link>
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}
