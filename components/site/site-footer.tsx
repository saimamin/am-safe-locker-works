"use client";

import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Clock3,
  FileCheck2,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
  Truck,
  Wrench,
} from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { telHref, whatsappHref } from "./utils";
import { BrandLogo } from "./brand-logo";
import { useTheme } from "./theme-provider";

const equipmentLinks = [
  { href: "/shop?category=bank-range", label: "Heavy Duty Bank Lockers" },
  { href: "/shop?category=steel-locker-fire-proof", label: "Fireproof Steel Lockers" },
  { href: "/shop?category=electronic-lockers", label: "Electronic & Biometric Safes" },
  { href: "/shop?category=doors", label: "Strong Room & Fire Doors" },
  { href: "/shop?category=jewellery-lockers", label: "Jewellery Safes & Counters" },
  { href: "/shop?category=office-range", label: "Office Cabinets & Lockers" },
  { href: "/shop?category=industrial-racks", label: "Industrial Storage Racks" },
];

const solutionLinks = [
  { href: "/solutions#banking", label: "Commercial Bank Vaults" },
  { href: "/solutions#jewellery", label: "Jewellery & Bullion Protection" },
  { href: "/solutions#corporate", label: "Corporate & Hospital Security" },
  { href: "/services#fabrication", label: "Custom Fabrication Specs" },
  { href: "/services#lock-shop", label: "In-House Lock Shop" },
  { href: "/services#shifting", label: "Safe Repair & Vault Shifting" },
];

const companyLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Full Catalogue" },
  { href: "/solutions", label: "Industry Solutions" },
  { href: "/services", label: "Workshop Services" },
  { href: "/quality", label: "Quality & Certifications" },
  { href: "/about", label: "About AM Safe & Works" },
  { href: "/contact", label: "Request a Quote" },
];

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const { theme, mounted, toggleTheme } = useTheme();

  return (
    <footer className="border-t border-steel-300 bg-navy-950 pb-24 text-steel-100 dark:border-navy-800 dark:bg-obsidian-950 sm:pb-28">
      {/* Top Institutional Banner */}
      <div className="border-b border-white/10 bg-navy-900/70 dark:bg-obsidian-900/90">
        <div className="container-x flex flex-col justify-between gap-6 py-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-400">
              Enterprise &amp; Bank Turnkey Supply
            </p>
            <h2 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
              Planning a bank branch vault, commercial locker room, or custom steel safe order?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/contact" className="btn-primary">
              Request Factory Quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappHref(settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <MessageCircle className="h-4 w-4 text-brass-400" aria-hidden="true" />
              WhatsApp Sales
            </a>
          </div>
        </div>
      </div>

      {/* Main Enterprise Directory Grid */}
      <div className="container-x py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.9fr_1.3fr]">
          {/* Brand & Certifications Column */}
          <div>
            <Link href="/" className="inline-block" aria-label={settings.brandName}>
              <BrandLogo invert className="h-10 w-auto" />
            </Link>
            <p className="mt-4 font-display text-base font-bold text-white">
              {settings.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-steel-300">
              Gujranwala-based manufacturer of bank locker cabinets, cash safes, strong room doors,
              fireproof cabinets, and custom steel security equipment with in-house lock assembly.
            </p>

            <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-steel-300">
              <div className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                <span>ISO 9001:2008 Certified Manufacturing</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                <span>GCCI Member A-63887 · NTN J858258-0</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                <span>Proprietor: Mr. Ahmad Raza Mehmood</span>
              </div>
            </div>
          </div>

          {/* Equipment Ranges */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brass-400">
              Equipment Ranges
            </h3>
            <ul className="mt-4 space-y-2.5">
              {equipmentLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-steel-200 transition-colors hover:text-brass-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions & Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brass-400">
              Solutions &amp; Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {solutionLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-steel-200 transition-colors hover:text-brass-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Portal */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brass-400">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-steel-200 transition-colors hover:text-brass-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Workshop Sales */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brass-400">
              Gujranwala Headquarters
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5 text-steel-200">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                <span className="leading-relaxed">{settings.address}</span>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-start gap-2.5 text-steel-200 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                  <span className="break-all">{settings.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                <div className="grid grid-cols-1 gap-1">
                  {settings.phones.map((phone) => (
                    <a
                      key={phone}
                      href={telHref(phone)}
                      className="tabular-nums text-steel-200 transition-colors hover:text-brass-300"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-steel-300">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                <span className="text-xs leading-relaxed">
                  Workshop &amp; Sales Desk: Mon–Sat, 9:00 AM – 7:00 PM PKT
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Standards Strip */}
        <div className="mt-12 grid gap-3 rounded-2xl border border-white/10 bg-navy-900/60 p-4 sm:grid-cols-2 lg:grid-cols-4 dark:bg-obsidian-900">
          {[
            { Icon: ShieldCheck, title: "Heavy-Gauge Steel", sub: "Reinforced double-wall construction" },
            { Icon: Wrench, title: "In-House Lock Shop", sub: "Dual-control, key & biometric systems" },
            { Icon: Truck, title: "Nationwide Delivery", sub: "Transport & vault placement across Pakistan" },
            { Icon: FileCheck2, title: "Custom Specification", sub: "Dimensions & finishes built to order" },
          ].map(({ Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3 px-2 py-1">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/5 text-brass-400">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-xs font-bold text-white">{title}</p>
                <p className="truncate text-[11px] text-steel-300">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Utility Row */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-steel-400 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
            <span aria-hidden="true">·</span>
            <span>Manufactured in Gujranwala, Pakistan</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms &amp; Warranty
            </Link>
            <a
              href={settings.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Facebook
            </a>
            <Link href="/admin" className="transition-colors hover:text-white">
              Admin Portal
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] font-bold text-steel-200 transition-colors hover:border-brass-400 hover:text-white"
            >
              {mounted && theme === "dark" ? (
                <>
                  <Sun className="h-3 w-3 text-brass-400" aria-hidden="true" />
                  Light Mode
                </>
              ) : (
                <>
                  <Moon className="h-3 w-3 text-brass-400" aria-hidden="true" />
                  Dark Mode
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="inline-flex items-center gap-1 font-bold text-brass-300 transition-colors hover:text-white"
            >
              Top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
