"use client";

import {
  ArrowUpRight,
  MessageCircle,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  ShoppingCart,
  X,
} from "lucide-react";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { whatsappOrderHref } from "./utils";

interface ChatLink {
  label: string;
  href: string;
}

interface ChatProductCard {
  id: string;
  name: string;
  slug: string;
  image: string;
  categoryName: string;
  modelNumber?: string;
  price: number | null;
  shortDescription: string;
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  links?: ChatLink[];
  products?: ChatProductCard[];
}

const QUICK_PROMPTS = [
  "Bank lockers",
  "Fireproof safes",
  "Strong room doors",
  "Jewellery vaults",
  "Custom size quote",
  "Workshop hours",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hello! Welcome to AM Safe & Locker Works. Ask about any safe, bank locker, vault door, custom size, or workshop quote.",
  links: [
    { label: "Browse All Ranges", href: "/shop" },
    { label: "Contact Workshop", href: "/contact" },
  ],
};

const TERMS_STORAGE_KEY = "am_safe_chat_terms_v1";

export function SupportCompanion({ variant }: { variant: "header" | "floating" }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    try {
      if (window.localStorage.getItem(TERMS_STORAGE_KEY) === "accepted") {
        setAcceptedTerms(true);
      }
    } catch {
      // Ignore storage access errors in restricted iframes.
    }
  }, []);

  const handleAcceptTerms = () => {
    setAcceptedTerms(true);
    try {
      window.localStorage.setItem(TERMS_STORAGE_KEY, "accepted");
    } catch {
      // Ignore storage access errors.
    }
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [open, messages.length]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || sending || !acceptedTerms) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = (await res.json()) as {
        reply?: string;
        links?: ChatLink[];
        products?: ChatProductCard[];
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: data.error || "Sorry, I couldn't answer that right now. Please message our team directly on WhatsApp.",
            links: [{ label: "Contact Workshop", href: "/contact" }],
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: data.reply!,
            links: data.links,
            products: Array.isArray(data.products) ? data.products : undefined,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: "Connection hiccup — please try again or reach us directly on WhatsApp (+92 307 1724246).",
          links: [{ label: "Contact Workshop", href: "/contact" }],
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const containerClass =
    variant === "header"
      ? "relative hidden md:inline-flex"
      : "fixed bottom-5 right-4 z-50 md:hidden";

  return (
    <div className={containerClass}>
      {/* Clean circular brand button: NO heart, NO dot, NO cartoon face, NO AI label */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close support chat" : "Open support chat"}
        className="group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy-700/80 bg-navy-900 text-gold-400 shadow-[0_10px_24px_-8px_rgba(7,17,36,0.5)] transition-all duration-200 hover:scale-105 hover:bg-navy-800 hover:text-gold-300 active:scale-95 dark:border-gold-400/50 dark:bg-gold-500 dark:text-[#071124] dark:hover:bg-gold-400"
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
        ) : (
          <MessageSquareText className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        )}
      </button>

      {mounted && open
        ? createPortal(
            <>
              <div
                aria-hidden="true"
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[70] bg-navy-950/40 backdrop-blur-md transition-opacity duration-200 dark:bg-black/65"
              />
              <div
                role="dialog"
                aria-modal="true"
                aria-label="AM Safe & Locker Works support chat"
                className="fixed inset-x-3 bottom-3 z-[80] flex h-[min(84dvh,42rem)] flex-col overflow-hidden rounded-3xl border border-border bg-surface text-left text-foreground shadow-[0_28px_72px_-16px_rgba(7,17,36,0.5)] dark:border-steel-700/80 dark:bg-[#0e0e10] dark:shadow-[0_28px_80px_-14px_rgba(0,0,0,0.96)] md:inset-x-auto md:bottom-6 md:right-6 md:h-[min(82vh,41rem)] md:w-[27rem]"
              >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border/80 bg-navy-900 px-4 py-3.5 text-white dark:bg-[#14151a]">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-500 text-[#071124]">
                <MessageSquareText className="h-[18px] w-[18px]" strokeWidth={2.1} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold leading-tight text-white">
                  AM Safe Support
                </p>
                <p className="truncate text-[11px] font-medium text-steel-300">
                  Product &amp; Workshop Help
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-steel-200 transition-colors hover:border-gold-400 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3.5 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-br-sm bg-navy-900 text-white dark:bg-gold-500 dark:text-[#071124]"
                      : "rounded-bl-sm border border-border/80 bg-background text-foreground dark:border-steel-700/70 dark:bg-[#17181d]"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.products && msg.products.length > 0 ? (
                  <div className="mt-2 flex w-full max-w-[96%] flex-col gap-2">
                    {msg.products.map((item) => {
                      const baseOrigin =
                        typeof window !== "undefined" ? window.location.origin : "";
                      const productUrl = baseOrigin
                        ? `${baseOrigin}/products/${item.slug}`
                        : `/products/${item.slug}`;
                      const imageUrl = /^https?:\/\//i.test(item.image)
                        ? item.image
                        : baseOrigin
                          ? `${baseOrigin}${item.image.startsWith("/") ? item.image : `/${item.image}`}`
                          : item.image;
                      const waMsg = [
                        "Assalam-o-Alaikum AM Safe & Locker Works,",
                        "I would like to order / add to cart:",
                        `• Product: ${item.name}`,
                        item.categoryName ? `• Category: ${item.categoryName}` : null,
                        item.modelNumber ? `• Model: ${item.modelNumber}` : null,
                        `• Price: ${item.price ? `PKR ${item.price.toLocaleString()}` : "Custom Build Quote"}`,
                        `• Product Link: ${productUrl}`,
                        `• Picture: ${imageUrl}`,
                        "Please confirm availability and quote.",
                      ]
                        .filter(Boolean)
                        .join("\n");
                      return (
                        <div
                          key={`${msg.id}-${item.id}`}
                          className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm transition-colors hover:border-accent/60 dark:border-steel-700/80 dark:bg-[#17181d]"
                        >
                          <div className="flex gap-2.5">
                            <Link
                              href={`/products/${item.slug}`}
                              onClick={() => setOpen(false)}
                              className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#dfe4ea]"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-full w-full object-cover"
                              />
                            </Link>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[10px] font-bold uppercase tracking-[0.12em] text-accent-text">
                                {item.categoryName}
                              </p>
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={() => setOpen(false)}
                                className="mt-0.5 line-clamp-1 font-display text-[12px] font-bold leading-snug text-foreground hover:text-accent-text"
                              >
                                {item.name}
                              </Link>
                              <p className="mt-0.5 line-clamp-2 text-[10.5px] leading-snug text-muted">
                                {item.shortDescription}
                              </p>
                            </div>
                          </div>
                          <div className="mt-2 flex items-center justify-between gap-2 border-t border-border/60 pt-2 dark:border-steel-700/60">
                            <span className="truncate font-display text-[11px] font-bold text-foreground">
                              {item.price ? `PKR ${item.price.toLocaleString()}` : "Custom Build"}
                            </span>
                            <div className="flex shrink-0 items-center gap-1.5">
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={() => setOpen(false)}
                                className="inline-flex items-center gap-0.5 rounded-full border border-border bg-background px-2.5 py-1 text-[10px] font-bold text-foreground transition-colors hover:border-accent hover:text-accent-text dark:border-steel-700"
                              >
                                View
                                <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                              </Link>
                              <a
                                href={whatsappOrderHref(waMsg, "03071724246")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-gold-500 px-2.5 py-1 text-[10px] font-bold text-[#071124] transition-opacity hover:opacity-90"
                              >
                                <ShoppingCart className="h-2.5 w-2.5" aria-hidden="true" />
                                Add to Cart
                              </a>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}
                {msg.links && msg.links.length > 0 ? (
                  <div className="mt-1.5 flex max-w-[92%] flex-wrap gap-1.5">
                    {msg.links.map((lnk) => (
                      <Link
                        key={`${msg.id}-${lnk.href}-${lnk.label}`}
                        href={lnk.href}
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-foreground transition-colors hover:border-accent hover:text-accent-text dark:border-steel-700 dark:bg-[#1b1c22]"
                      >
                        <span className="truncate">{lnk.label}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

            {sending ? (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-border/80 bg-background px-3.5 py-2.5 text-[13px] text-muted dark:border-steel-700/70 dark:bg-[#17181d]">
                  Checking catalog…
                </div>
              </div>
            ) : null}
            <div ref={endRef} />
          </div>

          {!acceptedTerms ? (
            <div className="shrink-0 border-t border-border/80 bg-background/95 px-4 py-3.5 dark:bg-[#131419]">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-500/15 text-accent-text">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-bold text-foreground">
                    Privacy &amp; Terms Agreement
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted">
                    By starting this chat, you agree to our{" "}
                    <Link
                      href="/privacy-policy"
                      onClick={() => setOpen(false)}
                      className="font-semibold text-accent-text underline underline-offset-2 hover:opacity-80"
                    >
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/terms"
                      onClick={() => setOpen(false)}
                      className="font-semibold text-accent-text underline underline-offset-2 hover:opacity-80"
                    >
                      Terms of Service
                    </Link>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleAcceptTerms}
                    className="mt-2.5 inline-flex w-full items-center justify-center rounded-full bg-navy-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-navy-800 dark:bg-gold-500 dark:text-[#071124] dark:hover:bg-gold-400"
                  >
                    I Agree &amp; Continue
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Quick prompts */}
              <div className="flex shrink-0 gap-1.5 overflow-x-auto border-t border-border/70 px-3.5 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={sending}
                    onClick={() => void sendMessage(prompt)}
                    className="shrink-0 whitespace-nowrap rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold text-muted transition-colors hover:border-accent hover:text-foreground disabled:opacity-50 dark:border-steel-700 dark:bg-[#17181d]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Input composer */}
              <form
                onSubmit={handleSubmit}
                className="flex shrink-0 items-center gap-2 border-t border-border/80 bg-surface px-3 py-2.5 dark:bg-[#0e0e10]"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about safes, lockers, doors…"
                  aria-label="Type your message"
                  maxLength={500}
                  className="min-w-0 flex-1 rounded-full border border-border bg-background px-3.5 py-2 text-[13px] text-foreground placeholder:text-muted focus:border-accent focus:outline-none dark:border-steel-700 dark:bg-[#17181d]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || sending}
                  aria-label="Send message"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-400 transition-colors hover:bg-navy-800 disabled:opacity-40 dark:bg-gold-500 dark:text-[#071124] dark:hover:bg-gold-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </>
          )}

          {/* Direct contact strip */}
          <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-border/70 bg-background/60 px-3 pt-2.5 pb-2 dark:bg-[#111216]">
            <a
              href="https://wa.me/923071724246"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[11px] font-bold text-[#071124] transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-[11px] font-bold text-foreground transition-colors hover:border-accent dark:border-steel-700 dark:bg-[#17181d]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Workshop
            </Link>
          </div>

          {/* Legal & Veyra AI attribution */}
          <div className="shrink-0 border-t border-border/50 bg-background/80 px-3 py-2 text-center text-[10px] leading-snug text-muted dark:bg-[#0b0c10]">
            <div className="flex items-center justify-center gap-2">
              <Link
                href="/privacy-policy"
                onClick={() => setOpen(false)}
                className="transition-colors hover:text-foreground"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true">·</span>
              <Link
                href="/terms"
                onClick={() => setOpen(false)}
                className="transition-colors hover:text-foreground"
              >
                Terms
              </Link>
            </div>
            <p className="mt-1">
              Powered by{" "}
              <a
                href="https://thesaimm.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-foreground transition-colors hover:text-accent-text"
              >
                Veyra AI
              </a>
            </p>
          </div>
              </div>
            </>,
            document.body,
          )
        : null}
    </div>
  );
}
