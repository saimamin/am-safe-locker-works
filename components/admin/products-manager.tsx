"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Filter, Package, Pencil, Plus, RefreshCw, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { Category, Product } from "@/lib/types";
import { apiRequest } from "./api";
import { ProductForm } from "./product-form";
import { useToast } from "./toast";
import { Badge, ConfirmDialog, EmptyState, PageHeader, Spinner, Toggle, inputClass } from "./ui";

type StatusFilter = "all" | "active" | "inactive" | "featured";
type SortMode = "order" | "name" | "newest";

export function ProductsManager({ initialProducts, categories }: { initialProducts: Product[]; categories: Category[] }) {
  const toast = useToast();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<SortMode>("order");
  const [refreshing, setRefreshing] = useState(false);
  const [pending, setPending] = useState<string[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const categoryNames = useMemo(() => new Map(categories.map((item) => [item.id, item.name])), [categories]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      if (q && !`${product.name} ${product.slug} ${product.shortDescription} ${product.badge}`.toLowerCase().includes(q)) return false;
      if (category && product.categoryId !== category) return false;
      if (status === "active" && !product.active) return false;
      if (status === "inactive" && product.active) return false;
      if (status === "featured" && !product.featured) return false;
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return a.sortOrder - b.sortOrder || a.name.localeCompare(b.name);
    });
  }, [products, query, category, status, sort]);

  const refresh = async () => {
    setRefreshing(true);
    try {
      const result = await apiRequest<{ products: Product[] }>("/api/admin/products");
      setProducts(result.products || []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not refresh products.");
    } finally {
      setRefreshing(false);
    }
  };

  const toggle = async (product: Product, field: "featured" | "active") => {
    const next = !product[field];
    setPending((current) => [...current, product.id]);
    setProducts((current) => current.map((item) => (item.id === product.id ? { ...item, [field]: next } : item)));
    try {
      const saved = await apiRequest<Product>(`/api/admin/products/${encodeURIComponent(product.id)}`, {
        method: "PUT",
        body: JSON.stringify({ [field]: next }),
      });
      setProducts((current) => current.map((item) => (item.id === saved.id ? saved : item)));
      toast.success(`${product.name} · ${field === "active" ? (next ? "published" : "hidden") : (next ? "featured" : "unfeatured")}.`);
    } catch (error) {
      setProducts((current) => current.map((item) => (item.id === product.id ? { ...item, [field]: !next } : item)));
      toast.error(error instanceof Error ? error.message : "Could not update product.");
    } finally {
      setPending((current) => current.filter((id) => id !== product.id));
    }
  };

  const remove = async () => {
    if (!deleting) return;
    setDeleteBusy(true);
    try {
      await apiRequest<{ ok: true }>(`/api/admin/products/${encodeURIComponent(deleting.id)}`, { method: "DELETE" });
      toast.success(`“${deleting.name}” deleted.`);
      setDeleting(null);
      await refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete product.");
    } finally {
      setDeleteBusy(false);
    }
  };

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (product: Product) => {
    setEditing(product);
    setFormOpen(true);
  };
  const clearFilters = () => {
    setQuery("");
    setCategory("");
    setStatus("all");
  };

  return (
    <>
      <PageHeader
        eyebrow="Catalogue"
        title="Products"
        description="Add, edit, publish and organise every product shown on your website."
        actions={
          <>
            <button type="button" onClick={refresh} disabled={refreshing} className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm font-bold text-navy-700 transition hover:border-ember-500 hover:text-ember-600 disabled:opacity-60">
              <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} /> Refresh
            </button>
            <button type="button" onClick={openAdd} className="inline-flex items-center gap-2 rounded-xl bg-ember-500 px-4 py-2.5 text-sm font-bold text-white shadow-glow transition hover:bg-ember-600">
              <Plus size={16} /> Add product
            </button>
          </>
        }
      />

      <div className="card-surface overflow-hidden rounded-2xl">
        <div className="flex flex-col gap-3 border-b border-navy-100 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-400" />
            <input aria-label="Search products" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, slug or badge…" className={`${inputClass} pl-10`} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden items-center gap-1.5 text-xs font-bold text-navy-500 sm:inline-flex"><Filter size={14} /> Filters</span>
            <select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)} className={`${inputClass} w-auto min-w-[150px] py-2`}>
              <option value="">All categories</option>
              {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
            <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value as StatusFilter)} className={`${inputClass} w-auto min-w-[130px] py-2`}>
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Hidden</option>
              <option value="featured">Featured</option>
            </select>
            <select aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value as SortMode)} className={`${inputClass} w-auto min-w-[140px] py-2`}>
              <option value="order">Sort order</option>
              <option value="name">Name A–Z</option>
              <option value="newest">Newest first</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-navy-100 bg-navy-50/40 px-5 py-2.5 text-xs font-semibold text-navy-500">
          <span>Showing <strong className="text-navy-800">{visible.length}</strong> of {products.length} products</span>
          {(query || category || status !== "all") ? <button type="button" onClick={clearFilters} className="font-bold text-ember-600 hover:underline">Clear filters</button> : null}
        </div>

        {visible.length ? (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[980px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-navy-100 bg-white text-[10px] font-bold uppercase tracking-[0.13em] text-navy-500">
                    <th className="px-5 py-3">Product</th>
                    <th className="px-3 py-3">Category</th>
                    <th className="px-3 py-3">Price</th>
                    <th className="px-3 py-3">Status</th>
                    <th className="px-3 py-3 text-center">Featured</th>
                    <th className="px-3 py-3 text-center">Active</th>
                    <th className="px-3 py-3 text-center">Order</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100">
                  <AnimatePresence initial={false}>
                    {visible.map((product) => (
                      <motion.tr key={product.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-white transition hover:bg-navy-50/60">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-navy-50 ring-1 ring-navy-100">
                              {product.image ? <img src={product.image} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-navy-300"><Package size={17} /></div>}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-bold text-navy-900">{product.name}</p>
                              <p className="mt-0.5 truncate font-mono text-[11px] text-navy-400">/{product.slug}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-xs font-semibold text-navy-600">{categoryNames.get(product.categoryId) || product.categoryId}</td>
                        <td className="px-3 py-3 text-xs font-bold text-navy-800">{product.price === null ? <Badge>Get Quote</Badge> : `PKR ${product.price.toLocaleString("en-US")}`}</td>
                        <td className="px-3 py-3">
                          <div className="flex flex-wrap gap-1">
                            {product.badge ? <Badge tone="ember">{product.badge}</Badge> : null}
                            <Badge tone={product.active ? "green" : "neutral"}>{product.active ? "Live" : "Hidden"}</Badge>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-center"><div className="flex justify-center"><Toggle compact checked={product.featured} disabled={pending.includes(product.id)} onChange={() => toggle(product, "featured")} label={`Featured: ${product.name}`} /></div></td>
                        <td className="px-3 py-3 text-center"><div className="flex justify-center"><Toggle compact checked={product.active} disabled={pending.includes(product.id)} onChange={() => toggle(product, "active")} label={`Active: ${product.name}`} /></div></td>
                        <td className="px-3 py-3 text-center text-xs font-bold text-navy-600">{product.sortOrder}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center justify-end gap-1.5">
                            <a href={`/products/${product.slug}`} target="_blank" rel="noreferrer" className="rounded-lg border border-navy-100 p-2 text-navy-400 transition hover:border-ember-300 hover:text-ember-600" title="Preview on site" aria-label={`Preview ${product.name} on site`}><ExternalLink size={15} /></a>
                            <button type="button" onClick={() => openEdit(product)} className="rounded-lg border border-navy-100 p-2 text-navy-500 transition hover:border-ember-300 hover:text-ember-600" title="Edit product" aria-label={`Edit ${product.name}`}><Pencil size={15} /></button>
                            <button type="button" onClick={() => setDeleting(product)} className="rounded-lg border border-navy-100 p-2 text-navy-500 transition hover:border-red-300 hover:text-red-600" title="Delete product" aria-label={`Delete ${product.name}`}><Trash2 size={15} /></button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-navy-100 md:hidden">
              {visible.map((product) => (
                <div key={product.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-navy-50 ring-1 ring-navy-100">
                      {product.image ? <img src={product.image} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-navy-300"><Package size={17} /></div>}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-navy-900">{product.name}</p>
                      <p className="mt-0.5 text-xs text-navy-500">{categoryNames.get(product.categoryId) || product.categoryId}</p>
                      <p className="mt-1 text-xs font-bold text-navy-800">{product.price === null ? "Get Quote" : `PKR ${product.price.toLocaleString("en-US")}`}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-4">
                    <label className="flex items-center gap-2 text-xs font-bold text-navy-600">Featured <Toggle compact checked={product.featured} disabled={pending.includes(product.id)} onChange={() => toggle(product, "featured")} label={`Featured: ${product.name}`} /></label>
                    <label className="flex items-center gap-2 text-xs font-bold text-navy-600">Active <Toggle compact checked={product.active} disabled={pending.includes(product.id)} onChange={() => toggle(product, "active")} label={`Active: ${product.name}`} /></label>
                    <div className="ml-auto flex gap-1.5">
                      <a href={`/products/${product.slug}`} target="_blank" rel="noreferrer" className="rounded-lg border border-navy-100 p-2 text-navy-400" aria-label={`Preview ${product.name}`}><ExternalLink size={15} /></a>
                      <button type="button" onClick={() => openEdit(product)} className="rounded-lg border border-navy-100 p-2 text-navy-500" aria-label={`Edit ${product.name}`}><Pencil size={15} /></button>
                      <button type="button" onClick={() => setDeleting(product)} className="rounded-lg border border-navy-100 p-2 text-red-500" aria-label={`Delete ${product.name}`}><Trash2 size={15} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            icon={products.length ? <Search size={28} /> : <Package size={28} />}
            title={products.length ? "No products match these filters" : "Your catalogue is empty"}
            description={products.length ? "Try a different search term or clear the filters above." : "Add your first product to start building the public catalogue."}
            action={
              products.length ? (
                <button type="button" onClick={clearFilters} className="rounded-xl border border-navy-200 px-4 py-2.5 text-sm font-bold text-navy-700 transition hover:bg-navy-50">Clear filters</button>
              ) : (
                <button type="button" onClick={openAdd} className="btn-primary !px-5 !py-2.5 text-sm"><Plus size={15} /> Add product</button>
              )
            }
          />
        )}
      </div>

      {refreshing && products.length ? <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-navy-500"><Spinner /> Syncing latest products…</p> : null}

      <ProductForm open={formOpen} product={editing} categories={categories} onClose={() => setFormOpen(false)} onSaved={refresh} />

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete this product?"
        description={deleting ? `“${deleting.name}” will be removed from the catalogue immediately. This cannot be undone.` : ""}
        confirmLabel="Delete product"
        loading={deleteBusy}
        onConfirm={remove}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
