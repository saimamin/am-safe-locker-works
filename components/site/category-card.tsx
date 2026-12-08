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
      className="gsap-depth-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-6 text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lift sm:p-7"
    >
      <div className="relative flex items-start justify-between gap-3">
        <span className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-sm transition-transform duration-300 group-hover:scale-105">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={category.image || "/assets/collage.jpg"}
            alt={category.name}
            width={80}
            height={80}
            className="h-full w-full object-contain"
          />
        </span>
        <div className="text-right">
          <span className="font-display text-2xl font-bold text-muted/70">
            {String(index + 1).padStart(2, "0")}
          </span>
          {typeof count === "number" && count > 0 ? (
            <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent-text">
              {count} Models
            </p>
          ) : null}
        </div>
      </div>

      <div className="relative mt-6 flex items-end justify-between gap-3 border-t border-border/70 pt-4">
        <h3 className="font-display text-xl font-bold leading-snug text-balance text-foreground">
          {category.name}
        </h3>
        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold uppercase tracking-[0.14em] text-accent-text">
          View
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
