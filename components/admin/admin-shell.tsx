"use client";

import { motion } from "framer-motion";
import {
  ExternalLink,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Package,
  Settings2,
  ShieldCheck,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { apiRequest } from "./api";
import { Spinner } from "./ui";
import { useToast } from "./toast";

type NavItem = { href: string; label: string; icon: typeof LayoutDashboard; hint?: string };

const groups: { title: string; items: NavItem[] }[] = [
  {
    title: "Workspace",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    title: "Management",
    items: [
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquareText },
      { href: "/admin/settings", label: "Site Content", icon: Settings2 },
    ],
  },
  {
    title: "Account",
    items: [
      { href: "/admin/password", label: "Change Password", icon: KeyRound },
      { href: "/", label: "View Website", icon: ExternalLink, hint: "Opens in a new tab" },
    ],
  },
];

const titles: Record<string, { title: string; kicker: string }> = {
  "/admin": { title: "Dashboard", kicker: "Overview" },
  "/admin/products": { title: "Products", kicker: "Catalogue management" },
  "/admin/inquiries": { title: "Inquiries", kicker: "Customer messages" },
  "/admin/settings": { title: "Site Content", kicker: "Settings & content" },
  "/admin/password": { title: "Change Password", kicker: "Account security" },
};

function SidebarContent({ pathname, onNavigate, onLogout, loggingOut }: { pathname: string | null; onNavigate?: () => void; onLogout: () => void; loggingOut: boolean }) {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-navy-900 via-navy-900 to-navy-950 text-white">
      <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-lg">
          <img src="/assets/logo.svg" alt="" className="h-full w-full object-contain" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold leading-tight tracking-tight">AM Safe &amp; Works</p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brass-400">Admin console</p>
        </div>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6" aria-label="Admin navigation">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">{group.title}</p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = pathname ? (item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)) : false;
                const external = item.href === "/";
                const className = `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  active ? "bg-ember-500 text-white shadow-glow" : "text-white/65 hover:bg-white/8 hover:text-white"
                }`;
                const content = (
                  <>
                    <Icon size={18} className={active ? "text-white" : "text-white/50 group-hover:text-ember-400"} aria-hidden />
                    <span className="flex-1">{item.label}</span>
                    {external ? <ExternalLink size={13} className="opacity-50" aria-hidden /> : null}
                  </>
                );
                return external ? (
                  <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className={className} onClick={onNavigate} title={item.hint}>
                    {content}
                  </a>
                ) : (
                  <Link key={item.href} href={item.href} className={className} onClick={onNavigate} aria-current={active ? "page" : undefined}>
                    {content}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <div className="mb-3 mx-1 flex items-center gap-3 rounded-xl bg-white/5 px-3 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ember-500/20 text-ember-400">
            <ShieldCheck size={18} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-white">Administrator</p>
            <p className="text-[10px] text-white/45">Full access</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/60 transition hover:bg-red-500/15 hover:text-red-300 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember-500"
        >
          {loggingOut ? <Spinner /> : <LogOut size={18} />}
          {loggingOut ? "Signing out…" : "Logout"}
        </button>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const toast = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const current = (pathname ? titles[pathname] : null) || { title: "Admin", kicker: "Console" };

  useEffect(() => setMobileOpen(false), [pathname]);

  const logout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await apiRequest<{ ok: true }>("/api/admin/logout", { method: "POST" });
      toast.success("Signed out successfully.");
      router.replace("/admin/login");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not sign out.");
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] lg:block">
        <SidebarContent pathname={pathname} onLogout={logout} loggingOut={loggingOut} />
      </aside>

      <div className="fixed inset-0 z-50 lg:hidden">
        <motion.button
          type="button"
          aria-label="Close navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`absolute inset-0 bg-navy-950/60 backdrop-blur-sm ${mobileOpen ? "pointer-events-auto" : "pointer-events-none opacity-0"}`}
          onClick={() => setMobileOpen(false)}
          style={{ opacity: mobileOpen ? 1 : 0 }}
        />
        <motion.aside
          className="absolute inset-y-0 left-0 w-[275px] shadow-2xl"
          initial={false}
          animate={{ x: mobileOpen ? 0 : "-100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
        >
          <SidebarContent pathname={pathname} onNavigate={() => setMobileOpen(false)} onLogout={logout} loggingOut={loggingOut} />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="absolute right-3 top-6 rounded-lg bg-white/10 p-2 text-white"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </motion.aside>
      </div>

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-navy-100 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex h-[72px] w-full max-w-[1400px] items-center gap-4 px-5 sm:px-8 lg:px-10">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-xl border border-navy-100 p-2 text-navy-700 transition hover:bg-navy-50 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ember-600">{current.kicker}</p>
              <p className="truncate font-display text-lg font-bold text-navy-950 sm:text-xl">{current.title}</p>
            </div>
            <div className="hidden items-center gap-2 rounded-full bg-navy-50 px-4 py-2 text-xs font-bold text-navy-600 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Site online
            </div>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-navy-200 px-4 py-2 text-xs font-bold text-navy-700 transition hover:border-ember-500 hover:text-ember-600"
            >
              <ExternalLink size={14} /> <span className="hidden sm:inline">View website</span>
            </a>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1400px] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: "easeOut" }}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
