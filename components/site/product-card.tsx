"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductImage } from "./product-image";
import { AddToCartButton } from "./add-to-cart-button";
import { TiltScrollCard3D } from "./motion-primitives";

export function ProductCard({
  product,
  categoryName,
  className = "",
}: {
  product: Product;
  categoryName?: string;
  className?: string;
}) {
  return (
    <TiltScrollCard3D className={className} intensity={6}>
      <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-steel-300 bg-steel-50 shadow-[0_6px_24px_-12px_rgba(8,19,41,0.14)] transition-colors duration-200 hover:border-brass-500/70 hover:bg-white hover:shadow-lift dark:border-navy-800 dark:bg-obsidian-900 dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.68)] dark:hover:border-brass-400/60 dark:hover:bg-navy-900">
        <Link
          href={`/products/${product.slug}`}
          style={{ transform: "translateZ(18px)" }}
          className="relative aspect-[4/3] w-full overflow-hidden border-b border-steel-200 bg-white p-4 dark:border-navy-800 dark:bg-steel-50"
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            width={800}
            height={600}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.06]"
          />
        </Link>

        <div
          style={{ transform: "translateZ(10px)" }}
          className="flex flex-1 flex-col p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-steel-600 dark:text-steel-300">
            <span className="truncate">{categoryName || "Security Equipment"}</span>
            {product.badge ? (
              <span className="shrink-0 text-brass-700 dark:text-brass-300">{product.badge}</span>
            ) : null}
          </div>

          <Link href={`/products/${product.slug}`} className="mt-2 block">
            <h3 className="line-clamp-2 font-display text-[15px] font-bold leading-snug text-navy-950 transition-colors group-hover:text-brass-700 dark:text-steel-50 dark:group-hover:text-brass-300">
              {product.name}
            </h3>
          </Link>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-steel-700 dark:text-steel-300">
            {product.shortDescription}
          </p>

          <div className="mt-auto flex items-center justify-between gap-2 border-t border-steel-200 pt-3.5 text-xs dark:border-navy-800">
            <span className="font-display font-bold tabular-nums text-navy-950 dark:text-steel-50">
              {product.price ? `PKR ${product.price.toLocaleString()}` : "Quote on Request"}
            </span>
            <div className="flex items-center gap-2">
              <AddToCartButton
                product={{
                  slug: product.slug,
                  name: product.name,
                  categoryName,
                  image: product.image,
                  shortDescription: product.shortDescription,
                  price: product.price,
                  specifications: product.specifications,
                }}
              />
              <Link
                href={`/products/${product.slug}`}
                aria-label={`View specs for ${product.name}`}
                className="inline-flex items-center gap-0.5 font-bold text-brass-700 transition-colors hover:text-navy-950 dark:text-brass-300 dark:hover:text-white"
              >
                Specs
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </TiltScrollCard3D>
  );
}
