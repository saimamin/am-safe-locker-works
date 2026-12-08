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
      className={`gsap-tilt-card group card-surface flex h-full flex-col overflow-hidden p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-lift ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/60 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image || "/products/30-FOR-WEB-01.jpg"}
          alt={product.name}
          loading="eager"
          width={1200}
          height={900}
          className="h-full w-full object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-navy-900 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white dark:bg-black dark:text-gold-300">
            {product.badge}
          </span>
        ) : null}
        <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-navy-900 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-gold-500 group-hover:text-[#071124]">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        {categoryName ? (
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent-text">
            {categoryName}
          </p>
        ) : null}
        {product.modelNumber ? (
          <p className="mt-1.5 font-mono text-[11px] font-semibold text-muted">
            Model {product.modelNumber}
          </p>
        ) : null}
        <h2 className="mt-1.5 line-clamp-2 font-display text-base font-bold leading-snug text-foreground transition-colors group-hover:text-accent-text sm:text-lg">
          {product.name}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {product.shortDescription}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="font-display text-sm font-bold text-foreground">
            {product.price ? `PKR ${product.price.toLocaleString()}` : "Custom Build"}
          </span>
          <span className="text-xs font-semibold text-accent-text">View specs</span>
        </div>
      </div>
    </Link>
  );
}
