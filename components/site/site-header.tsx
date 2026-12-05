"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import { useCart } from "./cart-provider";
import { useTheme } from "./theme-provider";
import { BrandLogo } from "./brand-logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Catalogue" },
  { href: "/solutions", label: "Solutions" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ brandName }: { brandName: string }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, setIsOpen } = useCart();
  const { theme, mounted, toggleTheme } = useTheme();
  const reduce = useReducedMotion();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 pt-3 pb-2 pointer-events-none">
      <div className="container-x">
        <div
          className={`pointer-events-auto mx-auto flex h-14 items-center justify-between gap-4 rounded-full border px-3.5 transition-all duration-300 sm:h-16 sm:px-5 lg:gap-8 ${
            scrolled
              ? "border-steel-300/90 bg-white/90 shadow-[0_14px_40px_-14px_rgba(8,19,41,0.22)] backdrop-blur-xl dark:border-navy-700/80 dark:bg-obsidian-900/90 dark:shadow-[0_18px_48px_-14px_rgba(0,0,0,0.75)]"
              : "border-steel-300/80 bg-steel-50/88 shadow-[0_10px_28px_-14px_rgba(8,19,41,0.14)] backdrop-blur-lg dark:border-navy-800 dark:bg-obsidian-900/85"
          }`}
        >
          {/* Zone 1: Brand Wordmark */}
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap pl-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-500"
            aria-label={`${brandName} — home`}
          >
            <BrandLogo className="h-8 w-auto sm:h-9" />
          </Link>

          {/* Zone 2: Single-line Nav Links with animated pill indicator */}
          <nav
            className="hidden items-center gap-1 rounded-full bg-steel-200/60 p-1 dark:bg-navy-950/70 lg:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors xl:text-sm ${
                    active
                      ? "text-navy-950 dark:text-navy-950"
                      : "text-steel-700 hover:text-navy-950 dark:text-steel-300 dark:hover:text-white"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId={reduce ? undefined : "header-nav-pill"}
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brass-400 shadow-sm"
                    />
                  ) : null}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle, Cart Trigger, Primary CTA */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={mounted && theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              title={mounted && theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-steel-300 bg-steel-100 text-navy-950 transition-colors hover:border-brass-500 hover:bg-white dark:border-navy-700 dark:bg-navy-950 dark:text-brass-300 dark:hover:border-brass-400 dark:hover:bg-navy-900"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={`Open cart (${totalItems} items)`}
              className="relative inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-steel-300 bg-steel-100 px-3 text-xs font-bold text-navy-950 transition-colors hover:border-brass-500 hover:bg-white dark:border-navy-700 dark:bg-navy-950 dark:text-steel-100 dark:hover:border-brass-400 dark:hover:bg-navy-900"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-brass-600 dark:text-brass-400" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              <span
                className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                  totalItems > 0
                    ? "bg-brass-400 text-navy-950"
                    : "bg-steel-200 text-steel-700 dark:bg-navy-800 dark:text-steel-300"
                }`}
              >
                {totalItems}
              </span>
            </button>

            {/* Desktop Care AI Chatbot Button inside header */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("am-safe-toggle-ai"))}
              aria-label="Toggle AI Customer Care Agent"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-brass-400/50 bg-navy-950 px-3 py-1.5 text-xs font-bold text-steel-100 shadow-sm transition hover:border-brass-400 hover:bg-navy-900"
            >
              <div className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 shadow-sm">
                <div className="absolute -top-1 left-0.5 h-2 w-1.5 rotate-[-15deg] rounded-tl-sm bg-inherit" />
                <div className="absolute -top-1 right-0.5 h-2 w-1.5 rotate-[15deg] rounded-tr-sm bg-inherit" />
                <div className="flex items-center gap-0.5 z-10">
                  <div className="h-1.5 w-1.5 rounded-full bg-navy-950 flex items-center justify-center">
                    <div className="h-0.5 w-0.5 rounded-full bg-white" />
                  </div>
                  <div className="h-1.5 w-1.5 rounded-full bg-navy-950 flex items-center justify-center">
                    <div className="h-0.5 w-0.5 rounded-full bg-white" />
                  </div>
                </div>
                <div className="absolute bottom-1 h-0.5 w-0.5 rounded-full bg-navy-950 z-10" />
              </div>
              <span className="text-[11px] font-bold text-brass-300">Care AI</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-steel-300 bg-steel-100 text-navy-950 transition-colors hover:border-brass-500 dark:border-navy-700 dark:bg-navy-950 dark:text-steel-100 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Pill Dropdown */}
        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
              className="pointer-events-auto mt-2 overflow-hidden rounded-3xl border border-steel-300 bg-white/95 p-3 shadow-lift backdrop-blur-xl dark:border-navy-700 dark:bg-obsidian-900/95 lg:hidden"
            >
              <div className="grid gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 font-display text-sm font-bold transition-colors ${
                      isActive(link.href)
                        ? "bg-brass-400 text-navy-950"
                        : "text-navy-950 hover:bg-steel-100 dark:text-steel-100 dark:hover:bg-navy-900"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
