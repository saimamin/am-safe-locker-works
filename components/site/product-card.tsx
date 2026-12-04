import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/types";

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
    <Link
      href={`/products/${product.slug}`}
      className={`group card-surface flex h-full flex-col overflow-hidden p-3 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-navy-50 to-navy-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image || "/assets/product-safe.svg"}
          alt={product.name}
          loading="lazy"
          width={1200}
          height={900}
          className="h-full w-full object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-navy-950 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
            {product.badge}
          </span>
        ) : null}
        <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-navy-950 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-ember-500">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        {categoryName ? (
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ember-600">{categoryName}</p>
        ) : null}
        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-navy-950 transition-colors group-hover:text-ember-600">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy-950/55">
          {product.shortDescription}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="font-display text-sm font-bold text-navy-950">
            {product.price ? `PKR ${product.price.toLocaleString()}` : "Get Quote"}
          </span>
          <span className="text-xs font-semibold text-navy-950/50">View details</span>
        </div>
      </div>
    </Link>
  );
}
