import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { store } from "@/lib/store";
import { SiteShell } from "@/components/site/site-shell";
import { ShopBrowser } from "@/components/site/shop-browser";
import Reveal from "@/components/site/reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop Security Equipment",
  description:
    "Browse bank locker cabinets, cash safes, strong room doors, fireproof safes and office steel furniture manufactured by AM Safe & Locker Works in Gujranwala.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const db = await store.read();
  const params = await searchParams;
  const initialProducts = db.products
    .filter((product) => product.active)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <SiteShell settings={db.settings}>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-ember-500/15 blur-[100px]" aria-hidden="true" />
        <div className="container-x relative py-16 sm:py-20 lg:py-24">
          <Reveal>
            <span className="eyebrow !text-ember-400">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              The collection
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] text-balance sm:text-5xl lg:text-6xl">
              Security equipment, <span className="text-ember-400">built for purpose.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-200/75 sm:text-lg">
              Explore our manufacturing range. Every product is made in our own workshop and can
              be adapted to your specifications.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2 text-sm text-navy-200/60">
              <span>Made in Gujranwala</span>
              <ArrowRight className="h-3.5 w-3.5 text-ember-400" aria-hidden="true" />
              <span>Custom options available</span>
              <ArrowRight className="h-3.5 w-3.5 text-ember-400" aria-hidden="true" />
              <span>Quote on request</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <ShopBrowser
            initialProducts={initialProducts}
            categories={db.categories}
            initialCategory={params.category ?? "all"}
            initialQuery={params.q ?? ""}
          />
        </div>
      </section>
    </SiteShell>
  );
}
