"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { SiteSettings } from "@/lib/types";
import { whatsappHref } from "./utils";

export type CartProductSnapshot = {
  slug: string;
  name: string;
  categoryName?: string;
  image: string;
  shortDescription?: string;
  price: number | null;
  specifications?: Record<string, string>;
};

export type CartItem = CartProductSnapshot & {
  quantity: number;
};

type RedirectPhase = "idle" | "counting" | "redirected";

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  pricedSubtotal: number;
  hasQuoteOnlyItems: boolean;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (product: CartProductSnapshot, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
  lastAdded: { slug: string; name: string; at: number } | null;
  buildWhatsappOrderUrl: (note?: string) => string;
  redirectPhase: RedirectPhase;
  redirectSeconds: number;
  redirectUrl: string;
  triggerWhatsappRedirect: (note?: string, delaySeconds?: number) => void;
  cancelWhatsappRedirect: () => void;
  brandName: string;
};

const STORAGE_KEY = "amsafe_cart_v1";
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<{ slug: string; name: string; at: number } | null>(null);
  const [redirectPhase, setRedirectPhase] = useState<RedirectPhase>("idle");
  const [redirectSeconds, setRedirectSeconds] = useState(0);
  const [redirectUrl, setRedirectUrl] = useState("");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (i): i is CartItem =>
              Boolean(i) &&
              typeof i === "object" &&
              typeof (i as CartItem).slug === "string" &&
              typeof (i as CartItem).name === "string" &&
              typeof (i as CartItem).quantity === "number" &&
              (i as CartItem).quantity > 0,
          );
          setItems(valid);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  const stopRedirectTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => stopRedirectTimer, [stopRedirectTimer]);

  const addItem = useCallback((product: CartProductSnapshot, quantity = 1) => {
    const qty = Math.max(1, Math.min(99, Math.round(quantity || 1)));
    setItems((prev) => {
      const idx = prev.findIndex((item) => item.slug === product.slug);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          ...product,
          quantity: Math.min(99, next[idx].quantity + qty),
        };
        return next;
      }
      return [...prev, { ...product, quantity: qty }];
    });
    setLastAdded({ slug: product.slug, name: product.name, at: Date.now() });
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) return prev.filter((item) => item.slug !== slug);
      const clamped = Math.min(99, Math.round(quantity));
      return prev.map((item) => (item.slug === slug ? { ...item, quantity: clamped } : item));
    });
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => prev.filter((item) => item.slug !== slug));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const pricedSubtotal = useMemo(
    () => items.reduce((sum, item) => sum + (item.price ? item.price * item.quantity : 0), 0),
    [items],
  );

  const hasQuoteOnlyItems = useMemo(
    () => items.some((item) => !item.price),
    [items],
  );

  const buildWhatsappOrderUrl = useCallback(
    (note?: string, overrideItems?: CartItem[]) => {
      const list = overrideItems ?? items;
      const base = whatsappHref(settings.whatsapp);
      const lines: string[] = [
        `Hello ${settings.brandName}, I would like to place an order / request a quotation:`,
        "",
      ];

      if (list.length) {
        list.forEach((item, idx) => {
          const priceStr = item.price
            ? `PKR ${(item.price * item.quantity).toLocaleString()}`
            : "Custom Quote";
          const specPair = Object.entries(item.specifications || {})
            .slice(0, 2)
            .map(([k, v]) => `${k}: ${v}`)
            .join(", ");
          lines.push(
            `${idx + 1}. ${item.name} (Qty: ${item.quantity}) — ${priceStr}${specPair ? ` [${specPair}]` : ""}`,
          );
        });
      } else {
        lines.push("General security equipment enquiry.");
      }

      if (note && note.trim()) {
        lines.push("", `Customer Notes: ${note.trim()}`);
      }

      const origin = typeof window !== "undefined" ? window.location.origin : "";
      if (origin && list.length === 1) {
        lines.push("", `Product link: ${origin}/products/${list[0].slug}`);
      }

      const sep = base.includes("?") ? "&" : "?";
      return `${base}${sep}text=${encodeURIComponent(lines.join("\n"))}`;
    },
    [items, settings.brandName, settings.whatsapp],
  );

  const navigateToWhatsapp = useCallback((url: string) => {
    try {
      if (window.top && window.top !== window) {
        window.top.location.href = url;
        return;
      }
    } catch {
      // Cross-origin top access blocked in sandboxed iframe; fall through to current window assign
    }
    window.location.assign(url);
  }, []);

  const cancelWhatsappRedirect = useCallback(() => {
    stopRedirectTimer();
    setRedirectPhase("idle");
    setRedirectSeconds(0);
  }, [stopRedirectTimer]);

  const triggerWhatsappRedirect = useCallback(
    (note?: string, delaySeconds = 2) => {
      stopRedirectTimer();
      const url = buildWhatsappOrderUrl(note);
      setRedirectUrl(url);
      setIsOpen(true);

      if (delaySeconds <= 0) {
        setRedirectPhase("redirected");
        setRedirectSeconds(0);
        navigateToWhatsapp(url);
        return;
      }

      setRedirectPhase("counting");
      setRedirectSeconds(delaySeconds);
      let remaining = delaySeconds;

      timerRef.current = window.setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          stopRedirectTimer();
          setRedirectSeconds(0);
          setRedirectPhase("redirected");
          navigateToWhatsapp(url);
        } else {
          setRedirectSeconds(remaining);
        }
      }, 1000);
    },
    [buildWhatsappOrderUrl, navigateToWhatsapp, stopRedirectTimer],
  );

  const value: CartContextValue = {
    items,
    totalItems,
    pricedSubtotal,
    hasQuoteOnlyItems,
    isOpen,
    setIsOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    lastAdded,
    buildWhatsappOrderUrl,
    redirectPhase,
    redirectSeconds,
    redirectUrl,
    triggerWhatsappRedirect,
    cancelWhatsappRedirect,
    brandName: settings.brandName,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
