"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductImage } from "./product-image";
import { ParallaxStage3D, TiltScrollCard3D } from "./motion-primitives";

const showcaseItems = [
  {
    title: "Safe Deposit Bank Lockers",
    category: "Heavy Duty Bank Lockers",
    href: "/products/safe-deposit-bank-lockers",
    image: "/products/10-FOR-WEB-02.jpg",
  },
  {
    title: "Strong Room Door with Folding Grill",
    category: "Strong Room & Fire Doors",
    href: "/products/heavy-duty-strong-room-door-with-folding-grill",
    image: "/products/am-safe-heavy-duty-strong-room-door-with-folding-grill-1.jpg",
  },
  {
    title: "Heavy Duty Cash Vault (Biometric)",
    category: "Electronic & Biometric Safes",
    href: "/products/heavy-duty-cash-vault-with-smart-fingerprint-lock",
    image: "/products/22-FOR-WEB-03.jpg",
  },
];

export function HeroVisual() {
  const [primary, ...secondary] = showcaseItems;

  return (
    <ParallaxStage3D>
      <div className="rounded-2xl border border-navy-800/80 bg-navy-950 p-3 shadow-lift dark:border-navy-700 dark:bg-obsidian-900 dark:shadow-lift-dark">
        <div className="grid gap-3 sm:grid-cols-[1.22fr_0.98fr] lg:items-stretch">
          <TiltScrollCard3D intensity={5} scrollTilt={false}>
            <Link
              href={primary.href}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-steel-300/30 bg-white transition-colors duration-200 hover:border-brass-400"
            >
              <div
                style={{ transform: "translateZ(20px)" }}
                className="relative flex flex-1 items-center justify-center bg-white p-5 sm:min-h-[340px]"
              >
                <ProductImage
                  src={primary.image}
                  alt={primary.title}
                  loading="eager"
                  className="max-h-[290px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.05]"
                />
              </div>
              <div
                style={{ transform: "translateZ(10px)" }}
                className="flex items-center justify-between gap-3 border-t border-steel-200 bg-steel-100 px-4 py-3 dark:border-navy-800 dark:bg-navy-950"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-steel-600 dark:text-steel-300">
                    {primary.category}
                  </p>
                  <p className="truncate font-display text-sm font-bold text-navy-950 dark:text-steel-50">
                    {primary.title}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-brass-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-brass-400"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </TiltScrollCard3D>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
            {secondary.map((item) => (
              <TiltScrollCard3D key={item.href} intensity={5} scrollTilt={false}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-steel-300/30 bg-white transition-colors duration-200 hover:border-brass-400"
                >
                  <div
                    style={{ transform: "translateZ(16px)" }}
                    className="flex flex-1 items-center justify-center bg-white p-3.5 sm:min-h-[136px]"
                  >
                    <ProductImage
                      src={item.image}
                      alt={item.title}
                      loading="eager"
                      className="max-h-[118px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div
                    style={{ transform: "translateZ(10px)" }}
                    className="flex items-center justify-between gap-2 border-t border-steel-200 bg-steel-100 px-3.5 py-2.5 dark:border-navy-800 dark:bg-navy-950"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-bold uppercase tracking-[0.12em] text-steel-600 dark:text-steel-300">
                        {item.category}
                      </p>
                      <p className="truncate font-display text-xs font-bold text-navy-950 dark:text-steel-50">
                        {item.title}
                      </p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-brass-600 dark:text-brass-400" aria-hidden="true" />
                  </div>
                </Link>
              </TiltScrollCard3D>
            ))}
          </div>
        </div>
      </div>
    </ParallaxStage3D>
  );
}
