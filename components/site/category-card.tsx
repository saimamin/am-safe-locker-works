import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/lib/types";

export function CategoryCard({
  category,
  count,
  index,
}: {
  category: Category;
  count?: number;
  index: number;
}) {
  return (
    <Link
      href={`/shop?category=${encodeURIComponent(category.slug)}`}
      data-testid="catalog-category-card"
      className="gsap-depth-card group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lift sm:rounded-3xl"
    >
      {/* Row 1: Full-bleed unified studio photograph */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#dfe4ea] sm:aspect-[4/3]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={category.image || "/products/studio-fireproof-safe.jpg"}
          alt={category.name}
          width={640}
          height={480}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-md bg-navy-900/80 px-1.5 py-0.5 font-display text-[9px] font-bold leading-none text-white backdrop-blur-sm sm:left-3.5 sm:top-3.5 sm:rounded-lg sm:px-2 sm:py-1 sm:text-[11px]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Row 2: Main Category Name */}
      <div className="flex flex-1 flex-col justify-center px-2 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-4">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-center font-display text-[11px] font-bold leading-tight text-foreground sm:text-left sm:text-lg sm:leading-snug">
            {category.name}
          </h3>
          {typeof count === "number" && count > 0 ? (
            <p className="mt-0.5 hidden text-[11px] font-bold uppercase tracking-[0.14em] text-accent-text sm:block">
              {count} Models
            </p>
          ) : null}
        </div>
        <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-background text-accent-text transition-all duration-300 group-hover:border-accent group-hover:bg-gold-500 group-hover:text-[#071124] sm:grid">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
