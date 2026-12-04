"use client";

import { useMemo, useState } from "react";
import type { Category, Product } from "@/lib/types";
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
        <Reveal className="mt-10 flex flex-wrap gap-2" delay={0.05}>
          <button
            type="button"
            onClick={() => setActive("all")}
            className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] transition-all ${
              active === "all"
                ? "bg-navy-950 text-white shadow-lg"
                : "border border-navy-200 text-navy-950/60 hover:border-navy-950 hover:text-navy-950"
            }`}
          >
            All products
          </button>
          {availableCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActive(category.id)}
              className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] transition-all ${
                active === category.id
                  ? "bg-ember-500 text-white shadow-glow"
                  : "border border-navy-200 text-navy-950/60 hover:border-navy-950 hover:text-navy-950"
              }`}
            >
              {category.name}
            </button>
          ))}
        </Reveal>
      ) : null}

      {visible.length ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 0.07}>
              <ProductCard product={product} categoryName={categoryMap.get(product.categoryId)} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-dashed border-navy-200 bg-white/60 p-12 text-center text-sm text-navy-950/60">
          No products in this category yet. Please contact us for a custom build.
        </div>
      )}
    </div>
  );
}
