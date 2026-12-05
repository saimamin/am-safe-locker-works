"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "./cart-provider";
import { ProductImage } from "./product-image";

export function CartDrawer() {
  const {
    items,
    totalItems,
    pricedSubtotal,
    hasQuoteOnlyItems,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    clearCart,
    redirectPhase,
    redirectSeconds,
    redirectUrl,
    triggerWhatsappRedirect,
    cancelWhatsappRedirect,
  } = useCart();

  const [customerNote, setCustomerNote] = useState("");
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping & Quote Cart">
          <motion.button
            type="button"
            aria-label="Close cart"
            onClick={() => {
              cancelWhatsappRedirect();
              setIsOpen(false);
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-steel-300 bg-steel-100 shadow-2xl dark:border-navy-800 dark:bg-obsidian-950"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-navy-800 bg-navy-950 px-5 py-4 text-steel-100 dark:bg-obsidian-900">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brass-400 text-navy-950">
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    Your Order Cart ({totalItems})
                  </h2>
                  <p className="text-xs text-steel-300">
                    Review models &amp; checkout directly on WhatsApp
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  cancelWhatsappRedirect();
                  setIsOpen(false);
                }}
                aria-label="Close cart drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-steel-200 transition hover:border-white/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Auto-Redirect Banner */}
            {redirectPhase !== "idle" ? (
              <div className="border-b border-brass-500/40 bg-navy-900 px-5 py-4 text-steel-100">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-bold text-brass-300">
                      {redirectPhase === "counting"
                        ? `Redirecting to WhatsApp in ${redirectSeconds}s…`
                        : "Opening WhatsApp Order Chat"}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-steel-300">
                      Your selected safes &amp; specifications are pre-filled for AM Safe &amp; Works sales.
                    </p>
                  </div>
                  {redirectPhase === "counting" ? (
                    <button
                      type="button"
                      onClick={cancelWhatsappRedirect}
                      className="shrink-0 rounded-lg border border-white/20 px-2.5 py-1 text-xs font-bold text-steel-100 hover:bg-white/10"
                    >
                      Cancel
                    </button>
                  ) : null}
                </div>
                {redirectUrl ? (
                  <a
                    href={redirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-3 w-full text-xs"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Open WhatsApp Now
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-5">
              {items.length ? (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.slug}
                      className="rounded-xl border border-steel-300 bg-steel-50 p-3.5 shadow-sm dark:border-navy-800 dark:bg-obsidian-900"
                    >
                      <div className="flex gap-3.5">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setIsOpen(false)}
                          className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-steel-200 bg-white p-1.5"
                        >
                          <ProductImage
                            src={item.image}
                            alt={item.name}
                            width={120}
                            height={120}
                            className="h-full w-full object-contain"
                          />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              {item.categoryName ? (
                                <p className="truncate text-[10px] font-bold uppercase tracking-[0.12em] text-steel-600 dark:text-steel-300">
                                  {item.categoryName}
                                </p>
                              ) : null}
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={() => setIsOpen(false)}
                                className="line-clamp-2 font-display text-sm font-bold leading-snug text-navy-950 hover:text-brass-700 dark:text-steel-50 dark:hover:text-brass-300"
                              >
                                {item.name}
                              </Link>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.slug)}
                              aria-label={`Remove ${item.name}`}
                              className="rounded-lg p-1 text-steel-500 transition hover:bg-red-50 hover:text-red-600 dark:text-steel-400 dark:hover:bg-red-950/60 dark:hover:text-red-300"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-lg border border-steel-300 bg-white dark:border-navy-700 dark:bg-navy-950">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="grid h-7 w-7 place-items-center text-navy-950 hover:bg-steel-100 dark:text-steel-100 dark:hover:bg-navy-800"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[2rem] text-center text-xs font-bold tabular-nums text-navy-950 dark:text-steel-50">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="grid h-7 w-7 place-items-center text-navy-950 hover:bg-steel-100 dark:text-steel-100 dark:hover:bg-navy-800"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="font-display text-xs font-bold tabular-nums text-navy-950 dark:text-steel-50">
                                {item.price
                                  ? `PKR ${(item.price * item.quantity).toLocaleString()}`
                                  : "Custom Quote"}
                              </p>
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center gap-0.5 text-[11px] font-bold text-brass-700 hover:text-navy-950 dark:text-brass-300 dark:hover:text-white"
                              >
                                Full specs <ArrowUpRight className="h-3 w-3" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-steel-300 bg-steel-50 text-steel-600 dark:border-navy-700 dark:bg-obsidian-900 dark:text-brass-400">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy-950 dark:text-steel-50">
                    Your cart is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-steel-700 dark:text-steel-300">
                    Browse our 80+ safes and lockers or ask AM Safe &amp; Works AI Assist to recommend and add the best model for your needs.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setIsOpen(false)}
                    className="btn-navy mt-6"
                  >
                    Browse Catalogue <ArrowUpRight className="h-4 w-4 text-brass-400 dark:text-navy-950" />
                  </Link>
                </div>
              )}
            </div>

            {/* Footer Checkout */}
            {items.length ? (
              <div className="border-t border-steel-300 bg-steel-50 p-5 dark:border-navy-800 dark:bg-obsidian-900">
                <div className="mb-3 flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-semibold text-steel-700 dark:text-steel-300">
                    {pricedSubtotal > 0 ? "Estimated Priced Items" : "Pricing Mode"}
                  </span>
                  <span className="font-display text-base font-bold tabular-nums text-navy-950 dark:text-steel-50">
                    {pricedSubtotal > 0
                      ? `PKR ${pricedSubtotal.toLocaleString()}${hasQuoteOnlyItems ? " + Quote" : ""}`
                      : "Custom Factory Quote"}
                  </span>
                </div>

                <label
                  htmlFor="cart-note"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-steel-700 dark:text-steel-300"
                >
                  Name / City / Custom Dimensions (optional)
                </label>
                <input
                  id="cart-note"
                  type="text"
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="e.g. Ali Traders, Lahore — deliver next week"
                  className="mb-3 w-full rounded-xl border border-steel-300 bg-white px-3.5 py-2.5 text-xs text-navy-950 outline-none focus:border-brass-500 dark:border-navy-700 dark:bg-navy-950 dark:text-steel-100"
                />

                <button
                  type="button"
                  onClick={() => triggerWhatsappRedirect(customerNote, 2)}
                  className="btn-primary w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Order &amp; Redirect to WhatsApp
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="mt-2.5 flex items-center justify-between text-xs text-steel-600 dark:text-steel-400">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="font-semibold text-steel-600 hover:text-red-600 dark:text-steel-300 dark:hover:text-red-400"
                  >
                    Clear cart
                  </button>
                  <Link
                    href="/shop"
                    onClick={() => setIsOpen(false)}
                    className="font-bold text-navy-950 hover:text-brass-700 dark:text-brass-300 dark:hover:text-white"
                  >
                    Add more products
                  </Link>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
