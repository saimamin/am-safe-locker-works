import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { telHref, whatsappHref } from "./utils";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const categoryLinks = [
  { href: "/shop?category=bank-lockers", label: "Bank Locker Cabinets" },
  { href: "/shop?category=cash-safes", label: "Cash Safes" },
  { href: "/shop?category=strong-room-doors", label: "Strong Room Doors" },
  { href: "/shop?category=fireproof-safes", label: "Fireproof Safes" },
  { href: "/shop?category=steel-furniture", label: "Office Steel Furniture" },
];

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-ember-500/10 blur-3xl" aria-hidden="true" />

      <div className="container-x relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <span className="inline-block rounded-xl bg-white px-3 py-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo.svg" alt={settings.brandName} className="h-10 w-auto" />
            </span>
            <p className="mt-5 max-w-xs font-display text-lg font-semibold text-white/90">
              {settings.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-navy-200/70">
              Manufacturer of bank security equipment, built with our own machinery and
              workmanship in Gujranwala, Pakistan.
            </p>
            <a
              href={whatsappHref(settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ember-400 transition-colors hover:text-ember-500"
            >
              Chat on WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-ember-400">Explore</h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-navy-200/80 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-ember-400">Products</h3>
            <ul className="mt-5 space-y-3">
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-navy-200/80 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-ember-400">Get in touch</h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-start gap-3 text-sm text-navy-200/80 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ember-500" aria-hidden="true" />
                  <span className="break-all">{settings.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-navy-200/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember-500" aria-hidden="true" />
                <span>{settings.address}</span>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ember-500" aria-hidden="true" />
                  <div className="flex flex-col gap-1.5">
                    {settings.phones.map((phone) => (
                      <a
                        key={phone}
                        href={telHref(phone)}
                        className="text-sm text-navy-200/80 transition-colors hover:text-white"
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

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-navy-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href={settings.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Facebook
            </a>
            <Link href="/admin" className="transition-colors hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
