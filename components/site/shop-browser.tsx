"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import { ProductCard } from "./product-card";

type SortKey = "featured" | "name-asc" | "name-desc";

export function ShopBrowser({
  initialProducts,
  categories,
  categoryCounts = {},
  initialCategory = "all",
  initialQuery = "",
}: {
  initialProducts: Product[];
  categories: Category[];
  categoryCounts?: Record<string, number>;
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
    const timer = window.setTimeout(() => setDebouncedQuery(query.trim()), 200);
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
        /* Keep last successful result on transient failure. */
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

  const totalCount = useMemo(
    () => Object.values(categoryCounts).reduce((sum, n) => sum + n, 0),
    [categoryCounts],
  );

  const clearFilters = () => {
    setCategory("all");
    setQuery("");
    setDebouncedQuery("");
    setSort("featured");
  };

  return (
    <div>
      <div className="rounded-xl border border-steel-300 bg-steel-50 p-5 shadow-sm dark:border-navy-800 dark:bg-obsidian-900 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-500 dark:text-steel-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search safes, lockers, doors, model numbers..."
              aria-label="Search products"
              className="w-full rounded-xl border border-steel-300 bg-white py-3 pl-10 pr-10 text-sm text-navy-950 outline-none transition placeholder:text-steel-500 focus:border-brass-500 focus:ring-2 focus:ring-brass-400/25 dark:border-navy-700 dark:bg-navy-950 dark:text-steel-100 dark:placeholder:text-steel-400"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-steel-500 hover:text-navy-950 dark:text-steel-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-steel-600 dark:text-steel-300" aria-hidden="true" />
            <label
              htmlFor="shop-sort"
              className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.12em] text-steel-700 dark:text-steel-300"
            >
              Sort
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="rounded-xl border border-steel-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy-950 outline-none focus:border-brass-500 dark:border-navy-700 dark:bg-navy-950 dark:text-steel-100"
            >
              <option value="featured">Default Order</option>
              <option value="name-asc">Name (A–Z)</option>
              <option value="name-desc">Name (Z–A)</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-steel-200 pt-5 dark:border-navy-800">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              category === "all"
                ? "bg-navy-950 text-steel-50 dark:bg-brass-400 dark:font-bold dark:text-navy-950"
                : "border border-steel-300 bg-white text-navy-950/75 hover:border-navy-700 hover:text-navy-950 dark:border-navy-700 dark:bg-navy-950 dark:text-steel-200 dark:hover:border-brass-400 dark:hover:text-white"
            }`}
          >
            All Equipment{totalCount ? ` (${totalCount})` : ""}
          </button>
          {categories.map((item) => {
            const active = category === item.id || category === item.slug;
            const count = categoryCounts[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.slug)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brass-400 font-bold text-navy-950"
                    : "border border-steel-300 bg-white text-navy-950/75 hover:border-navy-700 hover:text-navy-950 dark:border-navy-700 dark:bg-navy-950 dark:text-steel-200 dark:hover:border-brass-400 dark:hover:text-white"
                }`}
              >
                {item.name}{typeof count === "number" ? ` (${count})` : ""}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm font-medium tabular-nums text-steel-700 dark:text-steel-300" aria-live="polite">
          {loading ? "Updating results..." : `Showing ${visible.length} product${visible.length === 1 ? "" : "s"}`}
        </p>
        {category !== "all" || query || sort !== "featured" ? (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-brass-700 hover:text-navy-950 dark:text-brass-300 dark:hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
          </button>
        ) : null}
      </div>

      {loading ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-steel-300 bg-steel-50 p-4 dark:border-navy-800 dark:bg-obsidian-900"
            >
              <div className="aspect-[4/3] rounded-lg bg-steel-200 dark:bg-navy-800" />
              <div className="mt-4 space-y-2.5">
                <div className="h-3 w-1/3 rounded bg-steel-200 dark:bg-navy-800" />
                <div className="h-4 w-4/5 rounded bg-steel-200 dark:bg-navy-800" />
                <div className="h-3 w-full rounded bg-steel-200 dark:bg-navy-800" />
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
        <div className="mt-6 rounded-xl border border-dashed border-steel-400 bg-steel-50 px-6 py-16 text-center dark:border-navy-700 dark:bg-obsidian-900">
          <h3 className="font-display text-lg font-bold text-navy-950 dark:text-steel-50">
            No matching products
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-steel-700 dark:text-steel-300">
            Try a different search or category filter. We also manufacture custom security equipment to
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
