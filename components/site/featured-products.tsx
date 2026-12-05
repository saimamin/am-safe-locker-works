"use client";

import { useMemo, useState } from "react";
import type { Category, Product } from "@/lib/types";
import { ProductCard } from "./product-card";

export function FeaturedProducts({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const [active, setActive] = useState("all");

  const availableCategories = useMemo(
    () => categories.filter((category) => products.some((product) => product.categoryId === category.id)),
    [categories, products],
  );
  const categoryMap = useMemo(
    () => new Map(categories.map((category) => [category.id, category.name])),
    [categories],
  );
  const visible = useMemo(
    () => (active === "all" ? products : products.filter((product) => product.categoryId === active)),
    [active, products],
  );

  return (
    <div>
      {availableCategories.length > 1 ? (
        <div className="mt-8 flex w-fit max-w-full flex-wrap gap-1.5 rounded-xl border border-steel-300 bg-steel-100 p-1.5 dark:border-navy-800 dark:bg-obsidian-900">
          <button
            type="button"
            onClick={() => setActive("all")}
            className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              active === "all"
                ? "bg-navy-950 text-steel-50 dark:bg-brass-400 dark:text-navy-950 dark:font-bold"
                : "text-navy-950/75 hover:bg-steel-200 hover:text-navy-950 dark:text-steel-300 dark:hover:bg-navy-800 dark:hover:text-white"
            }`}
          >
            All Featured
          </button>
          {availableCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActive(category.id)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                active === category.id
                  ? "bg-brass-400 font-bold text-navy-950"
                  : "text-navy-950/75 hover:bg-steel-200 hover:text-navy-950 dark:text-steel-300 dark:hover:bg-navy-800 dark:hover:text-white"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      ) : null}

      {visible.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={categoryMap.get(product.categoryId)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-steel-400 bg-steel-50 p-12 text-center text-sm text-steel-700 dark:border-navy-700 dark:bg-obsidian-900 dark:text-steel-300">
          No featured products in this category. Browse the full catalogue or contact us for custom builds.
        </div>
      )}
    </div>
  );
}
