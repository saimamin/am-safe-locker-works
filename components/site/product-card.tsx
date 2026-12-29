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
  const cleanBadge =
    product.badge && product.badge.trim().toLowerCase() !== "reference"
      ? product.badge.trim()
      : null;

  return (
    <Link
      href={`/products/${product.slug}`}
      className={`gsap-tilt-card group relative flex h-full flex-row items-stretch overflow-hidden rounded-3xl border border-border/80 bg-surface p-3 shadow-[0_14px_38px_-26px_rgba(15,35,71,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-[0_24px_52px_-24px_rgba(15,35,71,0.32)] dark:bg-[#0d0e12] dark:shadow-[0_18px_46px_-22px_rgba(0,0,0,0.9)] sm:p-4 ${className}`}
    >
      {/* Left side: clean unboxed product picture */}
      <div className="relative flex w-[38%] min-w-[122px] max-w-[200px] shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-transparent sm:w-[40%] sm:min-w-[164px] sm:max-w-[220px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image || "/products/studio-fireproof-safe.jpg"}
          alt={product.name}
          loading="eager"
          width={800}
          height={800}
          draggable={false}
          className="aspect-square h-full w-full rounded-2xl object-cover shadow-[0_12px_28px_-14px_rgba(15,35,71,0.28)] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {cleanBadge ? (
          <span className="absolute left-2 top-2 rounded-full bg-navy-900/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm dark:bg-black/85 dark:text-gold-300 sm:left-2.5 sm:top-2.5 sm:px-2.5 sm:py-1 sm:text-[10px]">
            {cleanBadge}
          </span>
        ) : null}
      </div>

      {/* Right side: crisp product details */}
      <div className="flex min-w-0 flex-1 flex-col justify-between py-1 pl-3.5 pr-1 sm:py-1.5 sm:pl-5 sm:pr-2">
        <div className="min-w-0">
          <div className="flex items-start justify-between gap-2">
            {categoryName ? (
              <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-accent-text sm:text-[11px] sm:tracking-[0.16em]">
                {categoryName}
              </p>
            ) : (
              <span />
            )}
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border bg-background text-navy-900 transition-all duration-300 group-hover:rotate-45 group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-[#071124] dark:text-white sm:h-8 sm:w-8">
              <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </span>
          </div>

          {product.modelNumber ? (
            <p className="mt-1 font-mono text-[10.5px] font-semibold text-muted sm:text-[11px]">
              Model {product.modelNumber}
            </p>
          ) : null}

          <h2 className="mt-1.5 line-clamp-2 font-display text-[14.5px] font-bold leading-snug text-foreground transition-colors group-hover:text-accent-text sm:text-[17px]">
            {product.name}
          </h2>

          <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-muted sm:mt-2 sm:line-clamp-3 sm:text-[13px]">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5 sm:mt-4 sm:pt-3">
          <span className="font-display text-[12.5px] font-bold text-foreground sm:text-sm">
            {product.price ? `PKR ${product.price.toLocaleString()}` : "Custom Build"}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-accent-text transition-transform group-hover:translate-x-0.5 sm:text-xs">
            View details
          </span>
        </div>
      </div>
    </Link>
  );
}
