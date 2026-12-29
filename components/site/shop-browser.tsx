"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import {
  consolidateHomepageCategories,
  matchesCategoryFilter,
} from "@/lib/homepage-catalog";
import { ProductCard } from "./product-card";

type SortKey = "featured" | "name-asc" | "name-desc";

export function ShopBrowser({
  initialProducts,
  categories,
  initialCategory = "all",
  initialQuery = "",
}: {
  initialProducts: Product[];
  categories: Category[];
  initialCategory?: string;
  initialQuery?: string;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [sort, setSort] = useState<SortKey>("featured");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const firstFetch = useRef(true);

  const canonicalCategories = useMemo(
    () => consolidateHomepageCategories(categories, initialProducts).map((item) => item.category),
    [categories, initialProducts],
  );

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setQuery(initialQuery);
    setDebouncedQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (firstFetch.current) {
      firstFetch.current = false;
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (debouncedQuery) params.set("q", debouncedQuery);

    fetch(`/api/products?${params.toString()}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.resolve({ products: [] })))
      .then((data: { products?: Product[] }) => {
        if (!controller.signal.aborted && Array.isArray(data.products)) setProducts(data.products);
      })
      .catch(() => {
        /* Keep last successful result if network fails. */
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [category, debouncedQuery]);

  const categoryMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const c of canonicalCategories) m.set(c.id, c.name);
    for (const c of categories) if (!m.has(c.id)) m.set(c.id, c.name);
    return m;
  }, [canonicalCategories, categories]);

  const visible = useMemo(() => {
    const normalizedQ = debouncedQuery.toLowerCase();
    const filtered = products.filter((p) => {
      if (!matchesCategoryFilter(p.categoryId, category)) return false;
      if (normalizedQ) {
        const hay = `${p.name} ${p.shortDescription} ${p.description} ${p.modelNumber ?? ""}`.toLowerCase();
        if (!hay.includes(normalizedQ)) return false;
      }
      return true;
    });
    const sorted = [...filtered];
    if (sort === "name-asc") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "name-desc") sorted.sort((a, b) => b.name.localeCompare(a.name));
    else sorted.sort((a, b) => a.sortOrder - b.sortOrder);
    return sorted;
  }, [products, category, debouncedQuery, sort]);

  const clearFilters = () => {
    setCategory("all");
    setQuery("");
    setDebouncedQuery("");
    setSort("featured");
  };

  return (
    <div>
      <div className="flex flex-col gap-5 rounded-3xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search safes, lockers, doors..."
              aria-label="Search products"
              className="w-full rounded-full border border-border bg-background/60 py-3.5 pl-11 pr-11 text-sm text-foreground outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
            <label
              htmlFor="shop-sort"
              className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.14em] text-muted"
            >
              Sort by
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground outline-none focus:border-gold-500"
            >
              <option value="featured">Featured</option>
              <option value="name-asc">Name (A–Z)</option>
              <option value="name-desc">Name (Z–A)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-border pt-5">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-all ${
              category === "all"
                ? "bg-navy-900 text-white dark:bg-accent dark:text-[#071124]"
                : "border border-border text-muted hover:border-accent hover:text-foreground"
            }`}
          >
            All
          </button>
          {canonicalCategories.map((item) => {
            const selected =
              category !== "all" && matchesCategoryFilter(item.id, category);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.slug)}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-all ${
                  selected
                    ? "bg-gold-500 text-[#071124] shadow-glow"
                    : "border border-border text-muted hover:border-accent hover:text-foreground"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-sm text-muted" aria-live="polite">
          {loading ? "Updating results..." : `${visible.length} product${visible.length === 1 ? "" : "s"}`}
        </p>
        {category !== "all" || query || sort !== "featured" ? (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-accent-text hover:opacity-80"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
          </button>
        ) : null}
      </div>

      {loading ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex animate-pulse gap-4 rounded-3xl border border-border bg-surface p-4">
              <div className="aspect-square w-[140px] shrink-0 rounded-2xl bg-background sm:w-[170px]" />
              <div className="flex-1 space-y-3 py-2">
                <div className="h-3 w-1/3 rounded bg-background" />
                <div className="h-4 w-4/5 rounded bg-background" />
                <div className="h-3 w-full rounded bg-background" />
                <div className="h-3 w-2/3 rounded bg-background" />
              </div>
            </div>
          ))}
        </div>
      ) : visible.length ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
          {visible.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={categoryMap.get(product.categoryId) ?? categoryMap.get(product.categoryId.replace(/^ref-/, ""))}
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed border-border bg-surface/60 px-6 py-20 text-center">
          <h2 className="font-display text-xl font-bold text-foreground">No products found</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            Try a different search or category. We also manufacture custom security equipment to
            your specifications.
          </p>
          <button type="button" onClick={clearFilters} className="btn-primary mt-6">
            Show all products
          </button>
        </div>
      )}
    </div>
  );
}
