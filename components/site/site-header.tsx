"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SupportCompanion } from "./support-companion";
import { ThemeToggle } from "./theme-toggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ brandName }: { brandName: string }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="pointer-events-none sticky top-0 z-50 bg-gradient-to-b from-background/90 via-background/45 to-transparent px-3 pb-2 pt-2.5 sm:px-6 sm:pb-3 sm:pt-3.5 lg:px-8">
      <div className="mx-auto w-full max-w-[1260px]">
        <div
          data-testid="site-header-bar"
          className={`pointer-events-auto relative flex h-[58px] items-center justify-between gap-2 rounded-full border px-2.5 backdrop-blur-2xl transition-all duration-300 sm:h-[72px] sm:gap-3 sm:px-4 lg:h-[76px] lg:px-5 ${
            scrolled
              ? "border-border/90 bg-surface/95 shadow-[0_20px_48px_-18px_rgba(15,35,71,0.28),0_4px_12px_rgba(15,35,71,0.06)] ring-1 ring-inset ring-white/80 dark:border-gold-500/35 dark:bg-[#090a0d]/95 dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.95)] dark:ring-white/[0.08]"
              : "border-border/75 bg-surface/85 shadow-[0_12px_34px_-16px_rgba(15,35,71,0.18),0_2px_6px_rgba(15,35,71,0.04)] ring-1 ring-inset ring-white/70 dark:border-steel-700/75 dark:bg-[#0b0c10]/85 dark:shadow-[0_18px_42px_-16px_rgba(0,0,0,0.88)] dark:ring-white/[0.06]"
          }`}
        >
          {/* Subtle top machined-brass specular highlight along pill rim */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-gold-400/75 to-transparent sm:inset-x-14"
          />

          <Link
            href="/"
            className="group flex min-w-0 shrink items-center gap-2.5 pl-1.5 pr-1 sm:gap-3 sm:pl-2"
            aria-label={`${brandName} — home`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logo.png"
              alt={brandName}
              className="block h-8 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:-translate-y-0.5 dark:hidden sm:h-9 lg:h-10"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logo-light.png"
              alt={brandName}
              className="hidden h-8 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:-translate-y-0.5 dark:block sm:h-9 lg:h-10"
            />
            <span className="truncate font-display text-[13px] font-bold tracking-tight text-foreground sm:text-sm lg:text-base">
              {brandName}
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-full border border-border/70 bg-background/70 p-1 shadow-[inset_0_1px_2px_rgba(15,35,71,0.06)] dark:border-white/[0.08] dark:bg-white/[0.03] md:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all duration-200 lg:px-4 ${
                    active
                      ? "bg-surface text-foreground shadow-[0_2px_8px_-2px_rgba(15,35,71,0.16)] dark:bg-navy-900 dark:text-white"
                      : "text-muted hover:bg-surface/60 hover:text-foreground dark:hover:bg-white/[0.05]"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 bottom-0.5 h-[2px] rounded-full bg-gold-500"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <SupportCompanion variant="header" />
            <ThemeToggle />
            <Link
              href="/shop"
              className="btn-navy hidden !px-5 !py-2.5 !text-sm shadow-sm lg:inline-flex"
            >
              Browse Range
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/80 text-foreground transition-colors hover:border-accent md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id="mobile-navigation"
            className="pointer-events-auto mt-2.5 overflow-hidden rounded-[26px] border border-border/90 bg-surface/95 p-3 shadow-[0_24px_54px_-16px_rgba(15,35,71,0.34)] ring-1 ring-inset ring-white/70 backdrop-blur-2xl dark:border-steel-700/80 dark:bg-[#0b0c10]/95 dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.95)] dark:ring-white/[0.07] md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-full px-5 py-3 font-display text-base font-semibold transition-colors ${
                    isActive(link.href)
                      ? "bg-background text-accent-text dark:bg-navy-900/70"
                      : "text-foreground hover:bg-background/70"
                  }`}
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                </Link>
              ))}
              <Link
                href="/shop"
                onClick={() => setMenuOpen(false)}
                className="btn-navy mt-1.5 w-full justify-center !rounded-full !py-3"
              >
                Browse Full Range
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        ) : null}
      </div>

      {mounted && menuOpen
        ? createPortal(
            <div
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-navy-950/40 backdrop-blur-md transition-opacity duration-200 dark:bg-black/65 md:hidden"
            />,
            document.body,
          )
        : null}
    </header>
  );
}
