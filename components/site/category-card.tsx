import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/lib/types";

export function CategoryCard({ category, index }: { category: Category; index: number }) {
  return (
    <Link
      href={`/shop?category=${encodeURIComponent(category.slug)}`}
      className="group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-3xl bg-navy-900 p-6 text-white transition-all duration-500 hover:-translate-y-2 hover:bg-navy-950 hover:shadow-lift sm:p-7"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-ember-500/15 blur-2xl transition-opacity duration-500 group-hover:bg-ember-500/30" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-950/80 via-navy-900/40 to-navy-950/10" aria-hidden="true" />
      <div className="relative flex items-start justify-between">
        <span className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15 transition-colors duration-300 group-hover:bg-ember-500">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={category.image || "/assets/collage.jpg"} alt="" aria-hidden="true" width={48} height={48} className="h-full w-full object-contain p-2" />
        </span>
        <span className="font-display text-3xl font-bold text-white/15">
          0{index + 1}
        </span>
      </div>
      <div className="relative mt-10">
        <h3 className="font-display text-xl font-bold leading-tight text-balance">{category.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy-200/70">
          {category.description}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-ember-400">
          Explore range
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
