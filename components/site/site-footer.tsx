import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { telHref, whatsappHref } from "./utils";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop All Equipment" },
  { href: "/about", label: "About & Leadership" },
  { href: "/contact", label: "Contact Workshop" },
];

const categoryLinks = [
  { href: "/shop?category=bank-range", label: "Bank Lockers" },
  { href: "/shop?category=doors", label: "Strong Room Doors" },
  { href: "/shop?category=floor-drop-safe", label: "Cash Safes" },
  { href: "/shop?category=steel-locker-fire-proof", label: "Fireproof Safes" },
  { href: "/shop?category=electronic-lockers", label: "Biometric & Digital Safes" },
  { href: "/shop?category=jewellery-lockers", label: "Jewellery Safes" },
  { href: "/shop?category=office-range", label: "Office Steel Furniture" },
  { href: "/shop?category=steel-shelf-rack", label: "Steel Racks" },
];

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface text-foreground">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-gold-500/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative py-14 sm:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_1fr_1.15fr] lg:gap-12">
          <div>
            <div className="flex items-center gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/logo.png"
                alt={settings.brandName}
                className="block h-11 w-auto shrink-0 object-contain dark:hidden"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/logo-light.png"
                alt={settings.brandName}
                className="hidden h-11 w-auto shrink-0 object-contain dark:block"
              />
              <div>
                <p className="font-display text-sm font-bold text-foreground">
                  {settings.brandName}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-text">
                  {settings.tagline}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Manufacturer of bank security equipment, cash safes, strong room doors, and steel
              storage solutions — built with our own machinery and lock shop in Gujranwala, Pakistan.
            </p>
            <div className="mt-3 space-y-0.5 text-xs font-semibold text-foreground">
              <p>CEO: Ahmad Raza</p>
              <p>Managing Director: M. Mehmood Ahmed</p>
            </div>
            <a
              href={whatsappHref(settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent-text transition-opacity hover:opacity-80"
            >
              Chat on WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-text">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-text">
              Product Lines
            </h3>
            <ul className="mt-5 space-y-2.5">
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-text">
              Workshop Contact
            </h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-start gap-3 text-sm text-muted transition-colors hover:text-foreground"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                  <span className="break-all">{settings.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                <span>{settings.address}</span>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-1">
                    {settings.phones.map((phone) => (
                      <a
                        key={phone}
                        href={telHref(phone)}
                        className="text-sm text-muted transition-colors hover:text-foreground"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-border pt-6 text-xs text-muted lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <p>
              © {new Date().getFullYear()} {settings.brandName}. All rights reserved.
            </p>
            <span className="hidden text-border sm:inline" aria-hidden="true">·</span>
            <p>
              Powered by{" "}
              <a
                href="https://thesaimm.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-foreground transition-colors hover:text-accent-text"
              >
                Veyra AI
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex items-center gap-2">
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all hover:border-accent hover:bg-navy-900 hover:text-white dark:hover:bg-gold-500 dark:hover:text-[#071124]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.7V21h3.3Z" />
                </svg>
              </a>
              <a
                href={whatsappHref(settings.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp (0307-1724246)"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all hover:border-accent hover:bg-gold-500 hover:text-[#071124]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={telHref(settings.phones[0] ?? "03071724246")}
                aria-label="Call workshop"
                title="Call 0307-1724246"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all hover:border-accent hover:bg-navy-900 hover:text-white dark:hover:bg-gold-500 dark:hover:text-[#071124]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${settings.email}`}
                aria-label="Email workshop"
                title={settings.email}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all hover:border-accent hover:bg-navy-900 hover:text-white dark:hover:bg-gold-500 dark:hover:text-[#071124]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <span className="hidden h-4 w-px bg-border sm:inline-block" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link href="/privacy-policy" className="transition-colors hover:text-foreground">
                Privacy Policy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-foreground">
                Terms
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
