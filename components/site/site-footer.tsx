import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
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
            <div className="inline-flex items-center gap-3 rounded-2xl border border-border bg-background px-3.5 py-2.5 shadow-sm">
              <span className="flex h-10 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/logo.png"
                  alt={settings.brandName}
                  className="h-full w-auto object-contain"
                />
              </span>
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
            <p className="mt-3 text-xs font-semibold text-foreground">
              CEO: Ahmad Raza · Managing Director: Muhammad Mahmood
            </p>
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

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={settings.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              Facebook
            </a>
            <Link href="/admin" className="transition-colors hover:text-foreground">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
