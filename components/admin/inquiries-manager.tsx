"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Inbox, Mail, MessageSquareText, Phone, RefreshCw, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { Inquiry, Product } from "@/lib/types";
import { apiRequest } from "./api";
import { formatDateTime, initials } from "./format";
import { useToast } from "./toast";
import { Badge, ConfirmDialog, EmptyState, PageHeader, Spinner, inputClass } from "./ui";

export function InquiriesManager({
  initialInquiries,
  products,
}: {
  initialInquiries: Inquiry[];
  products: Pick<Product, "id" | "name" | "slug">[];
}) {
  const toast = useToast();
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [query, setQuery] = useState("");
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [deleting, setDeleting] = useState<Inquiry | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const productMap = useMemo(() => new Map(products.map((product) => [product.id, product])), [products]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inquiries.filter((inquiry) => {
      if (onlyUnread && inquiry.read) return false;
      if (!q) return true;
      const productName = productMap.get(inquiry.productId)?.name || inquiry.productId;
      return `${inquiry.name} ${inquiry.phone} ${inquiry.email} ${inquiry.message} ${productName}`.toLowerCase().includes(q);
    });
  }, [inquiries, query, onlyUnread, productMap]);

  const refresh = async () => {
    setRefreshing(true);
    try {
      const result = await apiRequest<{ inquiries: Inquiry[] }>("/api/admin/inquiries");
      setInquiries(result.inquiries || []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not refresh inquiries.");
    } finally {
      setRefreshing(false);
    }
  };

  const remove = async () => {
    if (!deleting) return;
    setDeleteBusy(true);
    try {
      await apiRequest<{ ok: true }>(`/api/admin/inquiries/${encodeURIComponent(deleting.id)}`, { method: "DELETE" });
      toast.success("Inquiry deleted.");
      setDeleting(null);
      await refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete inquiry.");
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Customer messages"
        title="Inquiries"
        description="Review and manage enquiries submitted from the website. No reply is sent automatically — contact customers directly."
        actions={
          <button type="button" onClick={refresh} disabled={refreshing} className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm font-bold text-navy-700 transition hover:border-ember-500 hover:text-ember-600 disabled:opacity-60">
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} /> Refresh
          </button>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {[
          { label: "Total inquiries", value: inquiries.length, tone: "text-navy-900" },
          { label: "Unread", value: inquiries.filter((item) => !item.read).length, tone: "text-ember-600" },
          { label: "Read", value: inquiries.filter((item) => item.read).length, tone: "text-emerald-600" },
        ].map((stat) => (
          <div key={stat.label} className="card-surface rounded-xl px-5 py-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">{stat.label}</p>
            <p className={`mt-1.5 font-display text-2xl font-bold ${stat.tone}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="card-surface overflow-hidden rounded-2xl">
        <div className="flex flex-col gap-3 border-b border-navy-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-400" />
            <input aria-label="Search inquiries" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, phone, message…" className={`${inputClass} pl-10`} />
          </div>
          <button
            type="button"
            onClick={() => setOnlyUnread((current) => !current)}
            className={`inline-flex items-center gap-2 self-start rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:self-auto ${onlyUnread ? "border-ember-500 bg-ember-500/10 text-ember-700" : "border-navy-200 bg-white text-navy-600 hover:border-ember-300"}`}
            aria-pressed={onlyUnread}
          >
            <Inbox size={14} /> Unread only
          </button>
        </div>

        {visible.length ? (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-navy-100 text-[10px] font-bold uppercase tracking-[0.13em] text-navy-500">
                    <th className="px-5 py-3">From</th>
                    <th className="px-3 py-3">Contact</th>
                    <th className="px-3 py-3">Product</th>
                    <th className="px-3 py-3">Message</th>
                    <th className="px-3 py-3">Received</th>
                    <th className="px-3 py-3">State</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100">
                  <AnimatePresence initial={false}>
                    {visible.map((inquiry) => {
                      const product = productMap.get(inquiry.productId);
                      return (
                        <motion.tr key={inquiry.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-white transition hover:bg-navy-50/60">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-100 text-xs font-bold text-navy-700">{initials(inquiry.name)}</div>
                              <p className="text-sm font-bold text-navy-900">{inquiry.name}</p>
                            </div>
                          </td>
                          <td className="px-3 py-4">
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-700"><Phone size={13} className="text-navy-400" /> {inquiry.phone || "—"}</p>
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-navy-500"><Mail size={13} className="text-navy-400" /> {inquiry.email || "—"}</p>
                          </td>
                          <td className="px-3 py-4 text-xs font-semibold text-navy-600">{product ? product.name : inquiry.productId || "General inquiry"}</td>
                          <td className="max-w-[260px] px-3 py-4">
                            <p className="line-clamp-2 text-xs leading-relaxed text-navy-600">{inquiry.message}</p>
                          </td>
                          <td className="whitespace-nowrap px-3 py-4 text-xs text-navy-500">{formatDateTime(inquiry.createdAt)}</td>
                          <td className="px-3 py-4"><Badge tone={inquiry.read ? "neutral" : "ember"}>{inquiry.read ? "Read" : "Unread"}</Badge></td>
                          <td className="px-5 py-4 text-right">
                            <button type="button" onClick={() => setDeleting(inquiry)} className="rounded-lg border border-navy-100 p-2 text-navy-500 transition hover:border-red-300 hover:text-red-600" aria-label={`Delete inquiry from ${inquiry.name}`} title="Delete inquiry"><Trash2 size={15} /></button>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-navy-100 lg:hidden">
              {visible.map((inquiry) => {
                const product = productMap.get(inquiry.productId);
                return (
                  <div key={inquiry.id} className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-100 text-xs font-bold text-navy-700">{initials(inquiry.name)}</div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-navy-900">{inquiry.name}</p>
                          <Badge tone={inquiry.read ? "neutral" : "ember"}>{inquiry.read ? "Read" : "Unread"}</Badge>
                        </div>
                        <p className="mt-1 text-[11px] text-navy-400">{formatDateTime(inquiry.createdAt)}</p>
                      </div>
                      <button type="button" onClick={() => setDeleting(inquiry)} className="rounded-lg border border-navy-100 p-2 text-red-500" aria-label={`Delete inquiry from ${inquiry.name}`}><Trash2 size={15} /></button>
                    </div>
                    <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-navy-700"><Phone size={13} /> {inquiry.phone || "—"}</p>
                    {inquiry.email ? <p className="mt-1 flex items-center gap-1.5 text-xs text-navy-500"><Mail size={13} /> {inquiry.email}</p> : null}
                    <p className="mt-2 text-xs font-bold text-ember-600">{product ? product.name : inquiry.productId || "General inquiry"}</p>
                    <p className="mt-1.5 rounded-xl bg-navy-50 px-3 py-2 text-xs leading-relaxed text-navy-700">{inquiry.message}</p>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <EmptyState
            icon={inquiries.length ? <Search size={28} /> : <MessageSquareText size={28} />}
            title={inquiries.length ? "No inquiries match" : "No inquiries yet"}
            description={inquiries.length ? "Try another search or turn off the unread filter." : "When visitors send a message through the website, it will appear here."}
            action={
              inquiries.length ? (
                <button type="button" onClick={() => { setQuery(""); setOnlyUnread(false); }} className="rounded-xl border border-navy-200 px-4 py-2.5 text-sm font-bold text-navy-700 transition hover:bg-navy-50">Clear filters</button>
              ) : null
            }
          />
        )}
      </div>

      {refreshing && inquiries.length ? <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-navy-500"><Spinner /> Syncing latest inquiries…</p> : null}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete this inquiry?"
        description={deleting ? `The message from “${deleting.name}” will be permanently removed. This cannot be undone.` : ""}
        confirmLabel="Delete inquiry"
        loading={deleteBusy}
        onConfirm={remove}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
