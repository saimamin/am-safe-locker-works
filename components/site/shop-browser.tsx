"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Category, Product } from "@/lib/types";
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
        /* Keep the last successful result if the network fails. */
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [category, debouncedQuery]);

  const categoryMap = useMemo(
    () => new Map(categories.map((item) => [item.id, item.name])),
    [categories],
  );

  const visible = useMemo(() => {
    const sorted = [...products];
    if (sort === "name-asc") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "name-desc") sorted.sort((a, b) => b.name.localeCompare(a.name));
    else sorted.sort((a, b) => a.sortOrder - b.sortOrder);
    return sorted;
  }, [products, sort]);

  const clearFilters = () => {
    setCategory("all");
    setQuery("");
    setDebouncedQuery("");
    setSort("featured");
  };

  return (
    <div>
      <div className="flex flex-col gap-5 rounded-3xl border border-navy-100 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-950/40" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search safes, lockers, doors..."
              aria-label="Search products"
              className="w-full rounded-full border border-navy-200 bg-paper/60 py-3.5 pl-11 pr-11 text-sm text-navy-950 outline-none transition focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-950/40 hover:text-navy-950"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-navy-950/45" aria-hidden="true" />
            <label htmlFor="shop-sort" className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.14em] text-navy-950/60">
              Sort by
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="rounded-full border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-950 outline-none focus:border-ember-500"
            >
              <option value="featured">Featured</option>
              <option value="name-asc">Name (A–Z)</option>
              <option value="name-desc">Name (Z–A)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-navy-100 pt-5">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-all ${
              category === "all"
                ? "bg-navy-950 text-white"
                : "border border-navy-200 text-navy-950/60 hover:border-navy-950 hover:text-navy-950"
            }`}
          >
            All
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.slug)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-all ${
                category === item.id || category === item.slug
                  ? "bg-ember-500 text-white shadow-glow"
                  : "border border-navy-200 text-navy-950/60 hover:border-navy-950 hover:text-navy-950"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-sm text-navy-950/55" aria-live="polite">
          {loading ? "Updating results..." : `${visible.length} product${visible.length === 1 ? "" : "s"}`}
        </p>
        {category !== "all" || query || sort !== "featured" ? (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-ember-600 hover:text-ember-700"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
          </button>
        ) : null}
      </div>

      {loading ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="card-surface animate-pulse p-3">
              <div className="aspect-[4/3] rounded-2xl bg-navy-100" />
              <div className="space-y-3 px-2 py-5">
                <div className="h-3 w-1/3 rounded bg-navy-100" />
                <div className="h-4 w-4/5 rounded bg-navy-100" />
                <div className="h-3 w-full rounded bg-navy-100" />
              </div>
            </div>
          ))}
        </div>
      ) : visible.length ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={categoryMap.get(product.categoryId)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed border-navy-200 bg-white/60 px-6 py-20 text-center">
          <h3 className="font-display text-xl font-bold text-navy-950">No products found</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-950/55">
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
