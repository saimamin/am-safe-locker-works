import type { Metadata } from "next";
import {
  ArrowRight,
  Boxes,
  CircleCheck,
  ExternalLink,
  Mail,
  MessageSquareText,
  Package,
  Settings2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { FadeIn } from "@/components/admin/fade-in";
import { formatDate, initials } from "@/components/admin/format";
import { Badge, PageHeader } from "@/components/admin/ui";
import { store } from "@/lib/store";
import { requireAdmin } from "./_lib/guard";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireAdmin();
  const db = await store.read();
  const counts = [
    { label: "Total products", value: db.products.length, icon: Package, tone: "text-ember-600 bg-ember-500/10", href: "/admin/products" },
    { label: "Featured", value: db.products.filter((p) => p.featured).length, icon: Sparkles, tone: "text-amber-600 bg-amber-100", href: "/admin/products" },
    { label: "Active", value: db.products.filter((p) => p.active).length, icon: CircleCheck, tone: "text-emerald-600 bg-emerald-100", href: "/admin/products" },
    { label: "Inquiries", value: db.inquiries.length, icon: MessageSquareText, tone: "text-steel-700 bg-steel-200", href: "/admin/inquiries" },
  ];

  const productNames = new Map(db.products.map((product) => [product.id, product.name]));
  const recent = db.inquiries.slice(0, 5);
  const unread = db.inquiries.filter((inquiry) => !inquiry.read).length;

  return (
    <AdminShell>
      <PageHeader
        eyebrow="Dashboard overview"
        title="Everything at a glance"
        description="Monitor your catalogue, customer messages and the live site content from one place."
        actions={
          <>
            <Link href="/admin/products" className="inline-flex items-center gap-2 rounded-xl bg-ember-500 px-4 py-2.5 text-sm font-bold text-white shadow-glow transition hover:bg-ember-600">
              <Package size={16} /> Manage products
            </Link>
            <Link href="/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm font-bold text-navy-700 transition hover:border-ember-500 hover:text-ember-600">
              <ExternalLink size={15} /> View website
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {counts.map((item, index) => {
          const Icon = item.icon;
          return (
            <FadeIn key={item.label} delay={index * 0.05}>
              <Link href={item.href} className="card-surface group block rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.tone}`}><Icon size={21} /></div>
                  <ArrowRight size={16} className="text-navy-300 transition group-hover:translate-x-0.5 group-hover:text-ember-500" />
                </div>
                <p className="mt-5 font-display text-3xl font-bold tracking-tight text-navy-950">{item.value}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-navy-500">{item.label}</p>
              </Link>
            </FadeIn>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <FadeIn delay={0.16}>
          <section className="card-surface overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
              <div>
                <h2 className="font-display text-base font-bold text-navy-950">Recent inquiries</h2>
                <p className="mt-0.5 text-xs text-navy-500">Latest messages from your website</p>
              </div>
              <Link href="/admin/inquiries" className="inline-flex items-center gap-1 text-xs font-bold text-ember-600 hover:text-ember-700">
                View all <ArrowRight size={13} />
              </Link>
            </div>
            {recent.length ? (
              <ul className="divide-y divide-navy-100">
                {recent.map((inquiry) => (
                  <li key={inquiry.id} className="flex gap-3 px-5 py-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-100 text-xs font-bold text-navy-700">{initials(inquiry.name)}</div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-navy-900">{inquiry.name}</p>
                        {!inquiry.read ? <Badge tone="ember">New</Badge> : null}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-navy-500">{inquiry.productId ? productNames.get(inquiry.productId) || inquiry.productId : "General inquiry"}</p>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-navy-600">{inquiry.message}</p>
                    </div>
                    <span className="hidden shrink-0 self-start text-[11px] font-semibold text-navy-400 sm:block">{formatDate(inquiry.createdAt)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-5 py-12 text-center">
                <MessageSquareText size={28} className="mx-auto text-navy-300" />
                <p className="mt-3 text-sm font-bold text-navy-800">No inquiries yet</p>
                <p className="mt-1 text-xs text-navy-500">New messages from the website will appear here.</p>
              </div>
            )}
          </section>
        </FadeIn>

        <div className="space-y-6">
          <FadeIn delay={0.2}>
            <section className="card-surface rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Settings2 size={18} className="text-ember-500" />
                <h2 className="font-display text-base font-bold text-navy-950">Site settings</h2>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-3"><dt className="text-navy-500">Brand</dt><dd className="text-right font-bold text-navy-900">{db.settings.brandName}</dd></div>
                <div className="flex items-start justify-between gap-3"><dt className="text-navy-500">Tagline</dt><dd className="text-right font-semibold text-navy-800">{db.settings.tagline || "—"}</dd></div>
                <div className="flex items-start justify-between gap-3"><dt className="text-navy-500">Phone numbers</dt><dd className="font-bold text-navy-900">{db.settings.phones.length}</dd></div>
                <div className="flex items-start justify-between gap-3"><dt className="text-navy-500">Email</dt><dd className="max-w-[60%] truncate text-right font-semibold text-navy-800">{db.settings.email || "—"}</dd></div>
                <div className="flex items-start justify-between gap-3"><dt className="text-navy-500">Credentials</dt><dd className="font-bold text-navy-900">{db.settings.credentials.length}</dd></div>
              </dl>
              <Link href="/admin/settings" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-ember-600 hover:text-ember-700">Edit site content <ArrowRight size={13} /></Link>
            </section>
          </FadeIn>

          <FadeIn delay={0.25}>
            <section className="card-surface rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Boxes size={18} className="text-ember-500" />
                <h2 className="font-display text-base font-bold text-navy-950">Quick links</h2>
              </div>
              <div className="mt-4 grid gap-2">
                <Link href="/admin/products" className="flex items-center justify-between rounded-xl bg-navy-50 px-4 py-3 text-sm font-semibold text-navy-800 transition hover:bg-navy-100">Products catalogue <ArrowRight size={15} className="text-ember-500" /></Link>
                <Link href="/admin/inquiries" className="flex items-center justify-between rounded-xl bg-navy-50 px-4 py-3 text-sm font-semibold text-navy-800 transition hover:bg-navy-100">
                  Inquiries {unread ? <Badge tone="ember">{unread} unread</Badge> : <ArrowRight size={15} className="text-ember-500" />}
                </Link>
                <Link href="/admin/password" className="flex items-center justify-between rounded-xl bg-navy-50 px-4 py-3 text-sm font-semibold text-navy-800 transition hover:bg-navy-100">Security settings <ArrowRight size={15} className="text-ember-500" /></Link>
              </div>
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-navy-100 bg-white px-4 py-3 text-xs leading-relaxed text-navy-500">
                <Mail size={15} className="mt-0.5 shrink-0 text-navy-400" />
                Changes to products and content appear on the public site immediately.
              </div>
            </section>
          </FadeIn>
        </div>
      </div>
    </AdminShell>
  );
}
