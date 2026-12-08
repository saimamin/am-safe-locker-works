"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

const SHOWCASE_LINES = [
  {
    id: "bank-lockers",
    label: "Bank Lockers",
    title: "Safe Deposit Locker Banks",
    image: "/products/10-FOR-WEB-02.jpg",
    href: "/shop?category=bank-range",
  },
  {
    id: "vault-doors",
    label: "Strong Room Doors",
    title: "Strong Room Vault Doors",
    image: "/products/hussainsafe-product-heavy-duty-strong-room-door-with-folding-grill-1.jpg",
    href: "/shop?category=doors",
  },
  {
    id: "fireproof-safes",
    label: "Fireproof Safes",
    title: "Fireproof Cash Safes",
    image: "/products/30-FOR-WEB-01.jpg",
    href: "/shop?category=steel-locker-fire-proof",
  },
  {
    id: "biometric-safes",
    label: "Biometric Safes",
    title: "Biometric & Digital Safes",
    image: "/products/27-FOR-WEB-01.jpg",
    href: "/shop?category=electronic-lockers",
  },
] as const;

export function HeroVisual() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = SHOWCASE_LINES[selectedIdx];

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-md overflow-hidden rounded-[2rem] border border-border bg-surface p-3.5 shadow-[0_24px_64px_-30px_rgba(15,35,71,0.28)] dark:shadow-[0_28px_72px_-28px_rgba(0,0,0,0.9)] sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-text">
            Workshop Equipment
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-foreground">
            ISO 9001:2008 Certified Builds
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-border bg-background px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
          Gujranwala
        </span>
      </div>

      <div
        data-testid="hero-showcase-frame"
        className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-white p-4"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.image}
          alt={current.title}
          className="h-full w-full object-contain transition-opacity duration-300"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-surface/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-foreground shadow-sm">
          <ShieldCheck className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
          In-House Lock Shop
        </span>
      </div>

      <div className="mt-3.5 flex flex-wrap gap-1.5" role="group" aria-label="Featured equipment lines">
        {SHOWCASE_LINES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
              selectedIdx === idx
                ? "bg-navy-900 text-white dark:bg-accent dark:text-[#071124]"
                : "border border-border bg-background text-muted hover:border-accent hover:text-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-border/80 pt-3">
        <p className="truncate font-display text-sm font-bold text-foreground">
          {current.title}
        </p>
        <Link
          href={current.href}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-bold uppercase tracking-[0.12em] text-accent-text transition-opacity hover:opacity-80"
        >
          View Range
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
