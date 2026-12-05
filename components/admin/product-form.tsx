"use client";

import { ExternalLink, ImagePlus, Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import type { Category, Product, ProductInput } from "@/lib/types";
import { apiRequest } from "./api";
import { uploadImage, validateImage } from "./image-uploader";
import { useToast } from "./toast";
import { Drawer, Field, InlineNotice, Spinner, Toggle, inputClass, labelClass } from "./ui";

type SpecRow = { key: string; value: string };
type Draft = {
  name: string;
  slug: string;
  categoryId: string;
  modelNumber: string;
  referenceNumber: string;
  shortDescription: string;
  description: string;
  price: string;
  image: string;
  gallery: string[];
  features: string[];
  specifications: SpecRow[];
  badge: string;
  featured: boolean;
  active: boolean;
  sortOrder: string;
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function toDraft(product: Product | null, categories: Category[]): Draft {
  if (!product) {
    return {
      name: "",
      slug: "",
      categoryId: categories[0]?.id || "",
      modelNumber: "",
      referenceNumber: "",
      shortDescription: "",
      description: "",
      price: "",
      image: "",
      gallery: [],
      features: [],
      specifications: [],
      badge: "",
      featured: false,
      active: true,
      sortOrder: String(categories.length ? 1 : 0),
    };
  }
  return {
    name: product.name,
    slug: product.slug,
    categoryId: product.categoryId,
    modelNumber: product.modelNumber ?? "",
    referenceNumber: product.referenceNumber ?? "",
    shortDescription: product.shortDescription,
    description: product.description,
    price: product.price === null ? "" : String(product.price),
    image: product.image,
    gallery: [...product.gallery],
    features: [...product.features],
    specifications: Object.entries(product.specifications).map(([key, value]) => ({ key, value })),
    badge: product.badge,
    featured: product.featured,
    active: product.active,
    sortOrder: String(product.sortOrder),
  };
}

function SectionTitle({ children, hint }: { children: ReactNode; hint?: string }) {
  return (
    <div className="mb-4 border-b border-navy-100 pb-2">
      <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-navy-800">{children}</h3>
      {hint ? <p className="mt-1 text-xs text-navy-500">{hint}</p> : null}
    </div>
  );
}

export function ProductForm({
  open,
  product,
  categories,
  onClose,
  onSaved,
}: {
  open: boolean;
  product: Product | null;
  categories: Category[];
  onClose: () => void;
  onSaved: (product: Product) => void;
}) {
  const toast = useToast();
  const [draft, setDraft] = useState<Draft>(() => toDraft(null, categories));
  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const galleryInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setDraft(toDraft(product, categories));
    setSlugTouched(Boolean(product));
    setError("");
  }, [open, product, categories]);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((current) => ({ ...current, [key]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const name = draft.name.trim();
    const slug = slugify(draft.slug);
    if (!name) return setError("Product name is required.");
    if (!slug) return setError("A valid slug is required.");
    if (!draft.categoryId) return setError("Choose a category.");
    if (draft.price.trim() !== "" && (!Number.isFinite(Number(draft.price)) || Number(draft.price) < 0)) {
      return setError("Price must be a positive number or left blank for 'Get Quote'.");
    }

    const price = draft.price.trim() === "" ? null : Number(draft.price);
    const specifications: Record<string, string> = {};
    for (const row of draft.specifications) {
      const key = row.key.trim();
      if (key) specifications[key] = row.value.trim();
    }
    const payload: ProductInput = {
      name,
      slug,
      categoryId: draft.categoryId,
      modelNumber: draft.modelNumber,
      referenceNumber: draft.referenceNumber,
      shortDescription: draft.shortDescription.trim(),
      description: draft.description.trim(),
      price,
      image: draft.image.trim(),
      gallery: draft.gallery.map((url) => url.trim()).filter(Boolean),
      features: draft.features.map((feature) => feature.trim()).filter(Boolean),
      specifications,
      badge: draft.badge.trim(),
      featured: draft.featured,
      active: draft.active,
      sortOrder: Number(draft.sortOrder) || 0,
    };

    setSaving(true);
    try {
      const saved = product
        ? await apiRequest<Product>(`/api/admin/products/${encodeURIComponent(product.id)}`, { method: "PUT", body: JSON.stringify(payload) })
        : await apiRequest<{ product: Product }>("/api/admin/products", { method: "POST", body: JSON.stringify(payload) }).then((result) => result.product);
      toast.success(product ? "Product updated." : "Product created.");
      onSaved(saved);
      onClose();
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Could not save this product.";
      setError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const uploadGalleryImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const invalid = validateImage(file);
    if (invalid) {
      toast.error(invalid);
      return;
    }
    const index = draft.gallery.length;
    setUploadingIndex(index);
    setDraft((current) => ({ ...current, gallery: [...current.gallery, ""] }));
    try {
      const url = await uploadImage(file);
      setDraft((current) => ({ ...current, gallery: current.gallery.map((item, i) => (i === index ? url : item)) }));
      toast.success("Gallery image uploaded.");
    } catch (caught) {
      setDraft((current) => ({ ...current, gallery: current.gallery.filter((_, i) => i !== index) }));
      toast.error(caught instanceof Error ? caught.message : "Gallery upload failed.");
    } finally {
      setUploadingIndex(null);
    }
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={product ? "Edit product" : "Add product"}
      subtitle={product ? `Editing “${product.name}” · changes go live immediately` : "Create a new catalogue item with full details"}
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-navy-500">Fields marked * are required.</p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm font-bold text-navy-700 transition hover:bg-navy-50">Cancel</button>
            <button type="submit" form="admin-product-form" disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-ember-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-ember-600 disabled:opacity-60">
              {saving ? <Spinner /> : null}
              {saving ? "Saving…" : product ? "Save changes" : "Create product"}
            </button>
          </div>
        </div>
      }
    >
      <form id="admin-product-form" onSubmit={submit} className="space-y-7">
        {error ? <InlineNotice>{error}</InlineNotice> : null}

        <section>
          <SectionTitle>Basic details</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Product name" htmlFor="product-name" required>
              <input id="product-name" className={inputClass} value={draft.name} onChange={(event) => {
                const value = event.target.value;
                setDraft((current) => ({ ...current, name: value, slug: slugTouched ? current.slug : slugify(value) }));
              }} placeholder="e.g. Bank Locker Cabinet — 100 Lockers" />
            </Field>
            <Field label="Slug" htmlFor="product-slug" required hint="Used in the public URL: /products/your-slug">
              <input id="product-slug" className={inputClass} value={draft.slug} onChange={(event) => { setSlugTouched(true); set("slug", event.target.value); }} placeholder="bank-locker-cabinet-100" />
            </Field>
            <Field label="Category" htmlFor="product-category" required>
              <select id="product-category" className={inputClass} value={draft.categoryId} onChange={(event) => set("categoryId", event.target.value)}>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </Field>
            <Field label="Model number" htmlFor="product-model-number" hint="Manufacturer model, e.g. HSD # 122.">
              <input id="product-model-number" className={inputClass} value={draft.modelNumber} onChange={(event) => set("modelNumber", event.target.value)} placeholder="e.g. HSD # 122" />
            </Field>
            <Field label="Reference number" htmlFor="product-reference-number" hint="Your own reference number. Shown on the public product page.">
              <input id="product-reference-number" className={inputClass} value={draft.referenceNumber} onChange={(event) => set("referenceNumber", event.target.value)} placeholder="e.g. AMS-001" />
            </Field>
            <Field label="Price" htmlFor="product-price" hint="Leave blank to show “Get Quote” on the site.">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-navy-400">PKR</span>
                <input id="product-price" type="number" min="0" step="1" className={`${inputClass} pl-12`} value={draft.price} onChange={(event) => set("price", event.target.value)} placeholder="Get Quote" />
              </div>
            </Field>
            <Field label="Badge" htmlFor="product-badge" hint="Optional label such as Bestseller or New." className="sm:col-span-2">
              <input id="product-badge" className={inputClass} value={draft.badge} onChange={(event) => set("badge", event.target.value)} placeholder="Bestseller" />
            </Field>
            <Field label="Short description" htmlFor="product-short" hint="Shown on catalogue cards." className="sm:col-span-2">
              <textarea id="product-short" rows={2} className={`${inputClass} resize-y`} value={draft.shortDescription} onChange={(event) => set("shortDescription", event.target.value)} placeholder="A concise summary of the product" />
            </Field>
            <Field label="Full description" htmlFor="product-description" hint="Shown on the product detail page." className="sm:col-span-2">
              <textarea id="product-description" rows={5} className={`${inputClass} resize-y`} value={draft.description} onChange={(event) => set("description", event.target.value)} placeholder="Describe construction, use cases and benefits" />
            </Field>
          </div>
        </section>

        <section>
          <SectionTitle>Images</SectionTitle>
          <div className="space-y-5">
            <ImageField label="Main image" value={draft.image} onChange={(url) => set("image", url)} />
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div>
                  <p className={labelClass}>Gallery images</p>
                  <p className="text-xs text-navy-500">Upload multiple images or paste image paths. Shown on the product page.</p>
                </div>
                <div>
                  <input ref={galleryInput} type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" onChange={uploadGalleryImage} className="hidden" aria-hidden tabIndex={-1} />
                  <button type="button" onClick={() => galleryInput.current?.click()} disabled={uploadingIndex !== null} className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs font-bold text-navy-700 transition hover:border-ember-500 hover:text-ember-600 disabled:opacity-60">
                    {uploadingIndex !== null ? <Spinner /> : <ImagePlus size={14} />} Add image
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                {draft.gallery.map((url, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="w-6 shrink-0 text-center text-xs font-bold text-navy-400">{index + 1}</span>
                    <input
                      aria-label={`Gallery image ${index + 1} URL`}
                      className={inputClass}
                      value={url}
                      placeholder="/uploads/image.webp"
                      onChange={(event) => setDraft((current) => ({ ...current, gallery: current.gallery.map((item, i) => (i === index ? event.target.value : item)) }))}
                    />
                    <button type="button" onClick={() => setDraft((current) => ({ ...current, gallery: current.gallery.filter((_, i) => i !== index) }))} className="rounded-xl border border-navy-200 p-2.5 text-navy-400 transition hover:border-red-300 hover:text-red-600" aria-label={`Remove gallery image ${index + 1}`}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
                {!draft.gallery.length ? <p className="rounded-xl border border-dashed border-navy-200 py-5 text-center text-xs text-navy-400">No gallery images added yet.</p> : null}
              </div>
            </div>
          </div>
        </section>

        <section>
          <SectionTitle>Features &amp; specifications</SectionTitle>
          <div className="space-y-5">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-navy-600">Key features</p>
              <div className="space-y-2">
                {draft.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      aria-label={`Feature ${index + 1}`}
                      className={inputClass}
                      value={feature}
                      placeholder="e.g. Precision locking mechanism"
                      onChange={(event) => setDraft((current) => ({ ...current, features: current.features.map((item, i) => (i === index ? event.target.value : item)) }))}
                    />
                    <button type="button" onClick={() => setDraft((current) => ({ ...current, features: current.features.filter((_, i) => i !== index) }))} className="rounded-xl border border-navy-200 p-2.5 text-navy-400 transition hover:border-red-300 hover:text-red-600" aria-label={`Remove feature ${index + 1}`}><Trash2 size={15} /></button>
                  </div>
                ))}
                <button type="button" onClick={() => set("features", [...draft.features, ""])} className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-navy-200 px-3 py-2 text-xs font-bold text-navy-600 transition hover:border-ember-500 hover:text-ember-600"><Plus size={14} /> Add feature</button>
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-navy-600">Specifications</p>
              <div className="space-y-2">
                {draft.specifications.map((spec, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      aria-label={`Specification ${index + 1} name`}
                      className={inputClass}
                      value={spec.key}
                      placeholder="Material"
                      onChange={(event) => setDraft((current) => ({ ...current, specifications: current.specifications.map((row, i) => (i === index ? { ...row, key: event.target.value } : row)) }))}
                    />
                    <input
                      aria-label={`Specification ${index + 1} value`}
                      className={inputClass}
                      value={spec.value}
                      placeholder="Heavy gauge steel"
                      onChange={(event) => setDraft((current) => ({ ...current, specifications: current.specifications.map((row, i) => (i === index ? { ...row, value: event.target.value } : row)) }))}
                    />
                    <button type="button" onClick={() => setDraft((current) => ({ ...current, specifications: current.specifications.filter((_, i) => i !== index) }))} className="rounded-xl border border-navy-200 p-2.5 text-navy-400 transition hover:border-red-300 hover:text-red-600" aria-label={`Remove specification ${index + 1}`}><Trash2 size={15} /></button>
                  </div>
                ))}
                <button type="button" onClick={() => set("specifications", [...draft.specifications, { key: "", value: "" }])} className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-navy-200 px-3 py-2 text-xs font-bold text-navy-600 transition hover:border-ember-500 hover:text-ember-600"><Plus size={14} /> Add specification</button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <SectionTitle>Publishing</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Sort order" htmlFor="product-sort" hint="Lower numbers appear first on the public site.">
              <input id="product-sort" type="number" step="1" className={inputClass} value={draft.sortOrder} onChange={(event) => set("sortOrder", event.target.value)} />
            </Field>
            <div className="flex items-end">
              {product ? (
                <a href={`/products/${product.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-navy-200 px-3.5 py-2.5 text-sm font-bold text-navy-700 transition hover:border-ember-500 hover:text-ember-600">
                  <ExternalLink size={15} /> Preview on site
                </a>
              ) : null}
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Toggle label="Featured product" description="Highlight this product on the homepage." checked={draft.featured} onChange={(value) => set("featured", value)} />
            <Toggle label="Active / visible" description="Hidden products do not appear on the public site." checked={draft.active} onChange={(value) => set("active", value)} />
          </div>
        </section>
      </form>
    </Drawer>
  );
}

/** Compact main-image field with an inline upload action. */
function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (url: string) => void }) {
  const toast = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      onChange(await uploadImage(file));
      toast.success("Image uploaded successfully.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Field label={label} hint="Upload a JPG, PNG, WEBP or SVG up to 5 MB, or paste an image path.">
      <div className="flex items-center gap-3 rounded-xl border border-navy-100 bg-navy-50/50 p-3">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-navy-100">
          {value ? <img src={value} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-navy-300"><ImagePlus size={18} /></div>}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input className={inputClass} aria-label={label} value={value} onChange={(event) => onChange(event.target.value)} placeholder="/uploads/image.webp" />
          <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" onChange={handleFile} className="hidden" aria-hidden tabIndex={-1} />
          <button type="button" onClick={() => inputRef.current?.click()} disabled={uploading} className="inline-flex items-center gap-1.5 text-xs font-bold text-ember-600 hover:text-ember-700 disabled:opacity-60">
            {uploading ? <Spinner /> : <ImagePlus size={14} />} {uploading ? "Uploading…" : "Upload new image"}
          </button>
        </div>
      </div>
    </Field>
  );
}
