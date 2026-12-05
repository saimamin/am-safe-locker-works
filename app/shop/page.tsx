import type { Metadata } from "next";
import { store } from "@/lib/store";
import { SiteShell } from "@/components/site/site-shell";
import { ShopBrowser } from "@/components/site/shop-browser";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Product Catalogue",
  description:
    "Browse bank locker cabinets, cash safes, biometric safes, strong room doors, fireproof safes, jewellery safes, and steel racks manufactured by AM Safe & Works.",
  path: "/shop",
});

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

  const categoryCounts: Record<string, number> = {};
  for (const p of initialProducts) {
    categoryCounts[p.categoryId] = (categoryCounts[p.categoryId] ?? 0) + 1;
  }

  const matchedCat =
    params.category && params.category !== "all"
      ? db.categories.find(
          (c) =>
            c.slug.toLowerCase() === params.category!.toLowerCase() ||
            c.id.toLowerCase() === params.category!.toLowerCase(),
        )
      : undefined;

  const filteredInitial = initialProducts
    .filter((p) => (!matchedCat ? true : p.categoryId === matchedCat.id))
    .filter((p) =>
      !params.q
        ? true
        : `${p.name} ${p.shortDescription} ${p.description}`
            .toLowerCase()
            .includes(params.q.toLowerCase().trim()),
    );

  return (
    <SiteShell settings={db.settings}>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute right-[-10rem] top-[-10rem] h-[30rem] w-[30rem] rounded-full bg-ember-500/10 blur-[110px]" aria-hidden="true" />
        <div className="container-x relative">
          <p className="eyebrow !text-ember-400">
            Product Catalogue
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-[1.08] text-white text-balance sm:text-4xl lg:text-5xl">
            Security equipment, built for purpose.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-200/80">
            Explore {initialProducts.length} safes, bank lockers, strong room doors, and steel storage
            solutions across {db.categories.length} ranges. Custom dimensions and locking configurations available.
          </p>
        </div>
      </section>

      <section className="section-y bg-steel-50 dark:bg-obsidian-950">
        <div className="container-x">
          <ShopBrowser
            initialProducts={filteredInitial}
            categories={db.categories}
            categoryCounts={categoryCounts}
            initialCategory={params.category ?? "all"}
            initialQuery={params.q ?? ""}
          />
        </div>
      </section>
    </SiteShell>
  );
}
