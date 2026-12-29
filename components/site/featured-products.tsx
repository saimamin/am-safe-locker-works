"use client";

import { useMemo, useState } from "react";
import type { Category, Product } from "@/lib/types";
import { matchesCategoryFilter } from "@/lib/homepage-catalog";
import { ProductCard } from "./product-card";
import Reveal from "./reveal";

export function FeaturedProducts({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const [active, setActive] = useState("all");

  const availableCategories = useMemo(
    () =>
      categories.filter((category) =>
        products.some((product) => matchesCategoryFilter(product.categoryId, category.id)),
      ),
    [categories, products],
  );
  const categoryMap = useMemo(
    () => new Map(categories.map((category) => [category.id, category.name])),
    [categories],
  );
  const visible = useMemo(
    () =>
      active === "all"
        ? products
        : products.filter((product) => matchesCategoryFilter(product.categoryId, active)),
    [active, products],
  );

  return (
    <div>
      {availableCategories.length > 1 ? (
        <Reveal
          className="mt-8 flex flex-nowrap gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible"
          delay={0.05}
        >
          <button
            type="button"
            onClick={() => setActive("all")}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-all ${
              active === "all"
                ? "bg-navy-900 text-white dark:bg-accent dark:text-[#071124]"
                : "border border-border bg-surface text-muted hover:text-foreground"
            }`}
          >
            All Equipment
          </button>
          {availableCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActive(category.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-all ${
                active === category.id
                  ? "bg-gold-500 text-[#071124] shadow-glow"
                  : "border border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              {category.name}
            </button>
          ))}
        </Reveal>
      ) : null}

      {visible.length ? (
        <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
          {visible.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={categoryMap.get(product.categoryId)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-dashed border-border bg-surface/60 p-12 text-center text-sm text-muted">
          No products in this category yet. Contact our workshop for a custom specification.
        </div>
      )}
    </div>
  );
}
