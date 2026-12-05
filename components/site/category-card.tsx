"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/lib/types";
import { ProductImage } from "./product-image";
import { TiltScrollCard3D } from "./motion-primitives";

export function CategoryCard({ category, count }: { category: Category; count?: number }) {
  return (
    <TiltScrollCard3D intensity={5}>
      <Link
        href={`/shop?category=${encodeURIComponent(category.slug)}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-steel-300 bg-steel-50 shadow-[0_6px_24px_-12px_rgba(8,19,41,0.14)] transition-colors duration-200 hover:border-brass-500/70 hover:bg-white hover:shadow-lift dark:border-navy-800 dark:bg-obsidian-900 dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.68)] dark:hover:border-brass-400/60 dark:hover:bg-navy-900"
      >
        <div
          style={{ transform: "translateZ(18px)" }}
          className="relative aspect-[4/3] w-full overflow-hidden border-b border-steel-200 bg-white p-4 dark:border-navy-800 dark:bg-steel-50"
        >
          <ProductImage
            src={category.image}
            alt={category.name}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.06]"
          />
        </div>

        <div style={{ transform: "translateZ(10px)" }} className="flex flex-1 flex-col p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-base font-bold leading-snug text-navy-950 transition-colors group-hover:text-brass-700 dark:text-steel-50 dark:group-hover:text-brass-300">
              {category.name}
            </h3>
            {typeof count === "number" ? (
              <span className="shrink-0 font-mono text-[11px] font-bold tabular-nums text-steel-600 dark:text-steel-300">
                {count} models
              </span>
            ) : null}
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-steel-700 dark:text-steel-300">
            {category.description}
          </p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold uppercase tracking-[0.12em] text-brass-700 transition-colors group-hover:text-navy-950 dark:text-brass-300 dark:group-hover:text-white">
            Browse range
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </TiltScrollCard3D>
  );
}
