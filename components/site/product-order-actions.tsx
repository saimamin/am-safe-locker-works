"use client";

import { ArrowUpRight, Minus, Phone, Plus, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { telHref, whatsappOrderHref } from "./utils";

interface ProductOrderActionsProps {
  productName: string;
  productSlug: string;
  productImage: string;
  categoryName?: string;
  modelNumber?: string;
  referenceNumber?: string;
  price: number | null;
  phone?: string;
  whatsappPhone?: string;
}

export function ProductOrderActions({
  productName,
  productSlug,
  productImage,
  categoryName,
  modelNumber,
  referenceNumber,
  price,
  phone = "03071724246",
  whatsappPhone = "03071724246",
}: ProductOrderActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const toAbsoluteUrl = (path: string) => {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    const base = origin || "";
    const normalized = path.startsWith("/") ? path : `/${path}`;
    return base ? `${base}${normalized}` : normalized;
  };

  const productUrl = toAbsoluteUrl(`/products/${productSlug}`);
  const imageUrl = toAbsoluteUrl(productImage);

  const lines = [
    "Assalam-o-Alaikum AM Safe & Locker Works,",
    "I would like to order / add to cart:",
    `• Product: ${productName}`,
    categoryName ? `• Category: ${categoryName}` : null,
    modelNumber ? `• Model: ${modelNumber}` : null,
    referenceNumber ? `• Reference: ${referenceNumber}` : null,
    `• Quantity: ${quantity}`,
    `• Price: ${price ? `PKR ${(price * quantity).toLocaleString()}` : "Custom Build Quote"}`,
    productUrl ? `• Product Link: ${productUrl}` : null,
    imageUrl ? `• Picture: ${imageUrl}` : null,
    "Please confirm availability, pricing, and delivery details.",
  ].filter(Boolean);

  const waHref = whatsappOrderHref(lines.join("\n"), whatsappPhone);

  return (
    <div className="mt-7 space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div
          className="inline-flex h-12 items-center rounded-full border border-border bg-surface p-1"
          role="group"
          aria-label="Quantity"
        >
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            className="grid h-10 w-10 place-items-center rounded-full text-foreground transition-colors hover:bg-background disabled:opacity-35"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="min-w-[2.25rem] text-center font-display text-sm font-bold text-foreground">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            aria-label="Increase quantity"
            className="grid h-10 w-10 place-items-center rounded-full text-foreground transition-colors hover:bg-background"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-gold-500 px-7 text-sm font-bold text-[#071124] shadow-[0_12px_28px_-10px_rgba(201,138,14,0.65)] transition-all hover:-translate-y-0.5 hover:bg-gold-400 sm:flex-none"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          Add to Cart
        </a>
      </div>

      <p className="text-xs font-medium text-muted">
        Clicking <strong className="text-foreground">Add to Cart</strong> opens WhatsApp directly at{" "}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-accent-text hover:underline"
        >
          0307-1724246
        </a>{" "}
        with full details, product link, and picture link pre-filled.
      </p>

      <div className="flex flex-wrap gap-3 pt-1">
        <a href="#inquiry" className="btn-ghost">
          Inquire About Model
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={telHref(phone)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-bold text-foreground transition-all hover:border-accent hover:bg-surface"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call Workshop
        </a>
      </div>
    </div>
  );
}
