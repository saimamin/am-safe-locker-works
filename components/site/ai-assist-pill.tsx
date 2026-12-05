"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  LayoutGrid,
  Loader2,
  MessageCircle,
  MessageSquare,
  Mic,
  Send,
  ShieldCheck,
  ShoppingBag,
  Square,
  Volume2,
  VolumeX,
  X,
  Sparkles,
} from "lucide-react";
import { useCart, type CartProductSnapshot } from "./cart-provider";
import { ProductImage } from "./product-image";

type Recommendation = CartProductSnapshot;

type CartActionResult = {
  action: "add" | "set" | "remove" | "clear";
  quantity: number;
  product?: CartProductSnapshot;
};

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendations?: Recommendation[];
  appliedActions?: CartActionResult[];
  redirectedSlug?: string | null;
  whatsappTriggered?: boolean;
};

type PanelMode = "closed" | "text" | "voice";

const starterPrompts = [
  "Recommend the best fireproof safe and add to cart",
  "Show bank deposit lockers with product details",
  "Suggest a biometric safe for home jewellery",
  "Checkout my cart on WhatsApp",
];

export function AiAssistPill() {
  const router = useRouter();
  const pathname = usePathname();
  const {
    items: cartItems,
    totalItems,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    setIsOpen: setCartOpen,
    triggerWhatsappRedirect,
  } = useCart();

  const [mode, setMode] = useState<PanelMode>("closed");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I am AM Safe & Works Customer Care. Tell me what you want to protect—I will recommend the best safe or locker, open full specs, add items to your cart, and send your order to WhatsApp when ready.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true);
  const [addedSlugs, setAddedSlugs] = useState<Record<string, boolean>>({});
  const [error, setError] = useState("");

  // Mouse & Gyro 3D Tilt State
  const pillRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  const [gradientIndex, setGradientIndex] = useState(0);
  const gradients = [
    "from-amber-400 via-orange-500 to-amber-600",
    "from-cyan-400 via-blue-500 to-indigo-600",
    "from-emerald-400 via-teal-500 to-cyan-500",
    "from-pink-500 via-purple-500 to-indigo-500",
    "from-brass-300 via-yellow-400 to-amber-500",
  ];

  const handlePillClick = () => {
    setGradientIndex((prev) => (prev + 1) % gradients.length);
  };

  useEffect(() => {
    const handleToggle = () => {
      setMode((curr) => (curr === "closed" ? "text" : "closed"));
    };
    window.addEventListener("am-safe-toggle-ai", handleToggle);
    return () => window.removeEventListener("am-safe-toggle-ai", handleToggle);
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const reduce = useReducedMotion();

  const currentSlug = pathname?.startsWith("/products/")
    ? pathname.replace("/products/", "").split("/")[0]
    : "";

  // Gyroscope listener for mobile devices
  useEffect(() => {
    if (reduce || typeof window === "undefined") return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      const beta = event.beta; // Front/back tilt [-180, 180]
      const gamma = event.gamma; // Left/right tilt [-90, 90]
      if (beta !== null && gamma !== null) {
        const rX = Math.max(-12, Math.min(12, beta / 3));
        const rY = Math.max(-12, Math.min(12, gamma / 3));
        setTiltStyle({
          rotateX: -rX,
          rotateY: rY,
          glareX: 50 + (gamma / 90) * 40,
          glareY: 50 + (beta / 180) * 40,
          active: true,
        });
      }
    };

    if (typeof DeviceOrientationEvent !== "undefined" && typeof (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }).requestPermission === "function") {
      // iOS permission prompt can be triggered on user touch if needed
    } else {
      window.addEventListener("deviceorientation", handleOrientation, { passive: true });
    }

    return () => {
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, [reduce]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!pillRef.current || reduce) return;
    const rect = pillRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rotateX = ((y - yc) / yc) * -12;
    const rotateY = ((x - xc) / xc) * 12;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setTiltStyle({ rotateX, rotateY, glareX, glareY, active: true });
  };

  const handleMouseLeave = () => {
    setTiltStyle({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, transcribing, mode]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setSpeakingId(null);
  };

  async function speakText(messageId: string, text: string) {
    stopAudio();
    setSpeakingId(messageId);
    try {
      const response = await fetch("/api/assist/speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        audioBase64?: string;
        mimeType?: string;
        error?: string;
      };
      if (!response.ok || !data.audioBase64) {
        throw new Error(data.error || "Voice playback failed.");
      }

      const audio = new Audio(`data:${data.mimeType || "audio/wav"};base64,${data.audioBase64}`);
      audioRef.current = audio;
      audio.onended = () => setSpeakingId(null);
      audio.onerror = () => setSpeakingId(null);
      await audio.play();
    } catch (caught) {
      setSpeakingId(null);
      setError(caught instanceof Error ? caught.message : "Could not play audio response.");
    }
  }

  function handleQuickAdd(product: CartProductSnapshot) {
    addItem(product, 1);
    setAddedSlugs((prev) => ({ ...prev, [product.slug]: true }));
    window.setTimeout(() => {
      setAddedSlugs((prev) => ({ ...prev, [product.slug]: false }));
    }, 1500);
  }

  async function sendQuestion(questionText: string, autoSpeak: boolean) {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setError("");
    const userMsg: Message = { id: `u-${Date.now()}`, role: "user", content: trimmed };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          cart: cartItems.map((c) => ({
            slug: c.slug,
            name: c.name,
            quantity: c.quantity,
            price: c.price,
          })),
          currentSlug,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        recommendations?: Recommendation[];
        executedCartActions?: CartActionResult[];
        navigateToSlug?: string | null;
        openCart?: boolean;
        redirectToWhatsapp?: boolean;
        customerNote?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || "Unable to reach Customer Care Agent right now.");
      }

      const appliedActions = Array.isArray(data.executedCartActions) ? data.executedCartActions : [];
      for (const act of appliedActions) {
        if (act.action === "clear") {
          clearCart();
        } else if (act.action === "remove" && act.product) {
          removeItem(act.product.slug);
        } else if (act.action === "set" && act.product) {
          updateQuantity(act.product.slug, act.quantity);
        } else if (act.action === "add" && act.product) {
          addItem(act.product, act.quantity);
        }
      }

      const assistantMsg: Message = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: data.reply,
        recommendations: data.recommendations,
        appliedActions,
        redirectedSlug: data.navigateToSlug || null,
        whatsappTriggered: Boolean(data.redirectToWhatsapp),
      };
      setMessages((curr) => [...curr, assistantMsg]);

      if (autoSpeak && voiceOutputEnabled) {
        void speakText(assistantMsg.id, assistantMsg.content);
      }

      if (data.redirectToWhatsapp) {
        window.setTimeout(() => {
          triggerWhatsappRedirect(data.customerNote || "", 2);
        }, 450);
      } else if (data.navigateToSlug) {
        const target = `/products/${data.navigateToSlug}`;
        window.setTimeout(() => {
          router.push(target);
        }, 400);
      } else if (data.openCart) {
        setCartOpen(true);
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Assistant request failed.");
    } finally {
      setLoading(false);
    }
  }

  async function startVoiceCapture() {
    setError("");
    stopAudio();

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError("Microphone capture is not supported in this browser. Please type your question below.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
          ? "audio/webm"
          : "";
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        setRecording(false);

        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (blob.size < 400) {
          setError("No voice audio captured. Please speak clearly and tap again.");
          return;
        }

        setTranscribing(true);
        try {
          const formData = new FormData();
          formData.append("audio", blob, "voice-query.webm");
          const response = await fetch("/api/assist/speech", {
            method: "POST",
            body: formData,
          });
          const data = (await response.json().catch(() => ({}))) as {
            transcript?: string;
            error?: string;
          };
          if (!response.ok || !data.transcript) {
            throw new Error(data.error || "Could not transcribe speech.");
          }
          setTranscribing(false);
          await sendQuestion(data.transcript, true);
        } catch (caught) {
          setTranscribing(false);
          setError(caught instanceof Error ? caught.message : "Speech recognition failed.");
        }
      };

      recorder.start();
      setRecording(true);
    } catch {
      setError("Microphone access was blocked. Allow microphone access or use Text Chat.");
    }
  }

  function stopVoiceCapture() {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendQuestion(input, mode === "voice");
  };

  const toggleMode = (target: "text" | "voice") => {
    setError("");
    setMode((curr) => (curr === target ? "closed" : target));
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex flex-col items-center px-3 sm:bottom-5">
      <AnimatePresence>
        {mode !== "closed" ? (
          <motion.section
            key="assist-drawer"
            aria-label="AM Safe & Works AI Customer Care Agent"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mb-3 flex max-h-[min(75vh,580px)] w-full max-w-[460px] flex-col overflow-hidden rounded-3xl border border-steel-300 bg-steel-50 shadow-[0_24px_65px_-16px_rgba(8,19,41,0.5)] dark:border-navy-700 dark:bg-obsidian-900"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-navy-800 bg-navy-950 px-4 py-3 text-steel-100 dark:bg-obsidian-950">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-brass-300 to-brass-500 text-navy-950 shadow-md">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold tracking-wide text-white">
                    AM Safe Customer Care Agent
                  </p>
                  <p className="text-[11px] text-steel-300">
                    Best-fit guidance · Cart &amp; Details · WhatsApp Checkout
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  aria-label={`View cart (${totalItems})`}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 bg-navy-900 px-2 text-[11px] font-bold text-brass-300 transition hover:border-brass-400"
                >
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">{totalItems}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (voiceOutputEnabled) stopAudio();
                    setVoiceOutputEnabled((v) => !v);
                  }}
                  aria-label={voiceOutputEnabled ? "Mute voice replies" : "Enable voice replies"}
                  title={voiceOutputEnabled ? "Voice replies on" : "Voice replies muted"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-steel-300 transition hover:border-brass-400/50 hover:text-brass-300"
                >
                  {voiceOutputEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopAudio();
                    if (recording) stopVoiceCapture();
                    setMode("closed");
                  }}
                  aria-label="Close assistant"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-steel-300 transition hover:border-white/30 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Mode switcher */}
            <div className="grid grid-cols-2 gap-1 border-b border-steel-300 bg-steel-200/80 p-1.5 dark:border-navy-800 dark:bg-navy-950">
              <button
                type="button"
                onClick={() => setMode("text")}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-bold transition ${
                  mode === "text"
                    ? "bg-navy-950 text-steel-50 shadow-sm dark:bg-brass-400 dark:text-navy-950"
                    : "text-navy-950/70 hover:text-navy-950 dark:text-steel-300 dark:hover:text-white"
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5 text-brass-400 dark:text-current" aria-hidden="true" />
                Text Chat
              </button>
              <button
                type="button"
                onClick={() => setMode("voice")}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-bold transition ${
                  mode === "voice"
                    ? "bg-navy-950 text-steel-50 shadow-sm dark:bg-brass-400 dark:text-navy-950"
                    : "text-navy-950/70 hover:text-navy-950 dark:text-steel-300 dark:hover:text-white"
                }`}
              >
                <Mic className="h-3.5 w-3.5 text-brass-400 dark:text-current" aria-hidden="true" />
                Voice Assist
              </button>
            </div>

            {/* Conversation Stream */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-steel-100/90 p-4 dark:bg-obsidian-950"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      msg.role === "user"
                        ? "bg-navy-950 text-steel-50 dark:bg-brass-400 dark:font-semibold dark:text-navy-950"
                        : "border border-steel-300 bg-white text-navy-950 shadow-sm dark:border-navy-800 dark:bg-obsidian-900 dark:text-steel-100"
                    }`}
                  >
                    <p>{msg.content}</p>

                    {msg.appliedActions?.length ? (
                      <div className="mt-2.5 space-y-1.5 border-t border-steel-200 pt-2 dark:border-navy-800">
                        {msg.appliedActions.map((act, idx) => (
                          <div
                            key={`${msg.id}-act-${idx}`}
                            className="flex items-center justify-between gap-2 rounded-xl bg-brass-300/25 px-2.5 py-1.5 text-[11px] font-bold text-navy-950 dark:bg-brass-400/15 dark:text-brass-200"
                          >
                            <span className="truncate">
                              {act.action === "add" && act.product
                                ? `Added ${act.quantity} × ${act.product.name} to cart`
                                : act.action === "set" && act.product
                                  ? `Updated ${act.product.name} qty to ${act.quantity}`
                                  : act.action === "remove" && act.product
                                    ? `Removed ${act.product.name} from cart`
                                    : "Cleared cart"}
                            </span>
                            <button
                              type="button"
                              onClick={() => setCartOpen(true)}
                              className="shrink-0 underline decoration-brass-600 hover:text-brass-700 dark:decoration-brass-400 dark:hover:text-white"
                            >
                              Cart
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {msg.redirectedSlug ? (
                      <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-steel-100 px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 dark:bg-navy-950 dark:text-steel-200">
                        <span>Opened product details page</span>
                        <Link
                          href={`/products/${msg.redirectedSlug}`}
                          className="font-bold text-brass-700 hover:underline dark:text-brass-300"
                        >
                          View
                        </Link>
                      </div>
                    ) : null}

                    {msg.whatsappTriggered ? (
                      <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-navy-950 px-2.5 py-1.5 text-[11px] font-bold text-brass-300">
                        <span>Redirecting order to WhatsApp...</span>
                        <button
                          type="button"
                          onClick={() => triggerWhatsappRedirect("", 0)}
                          className="underline hover:text-white"
                        >
                          Open Now
                        </button>
                      </div>
                    ) : null}

                    {msg.role === "assistant" && msg.id !== "welcome" ? (
                      <button
                        type="button"
                        onClick={() =>
                          speakingId === msg.id ? stopAudio() : void speakText(msg.id, msg.content)
                        }
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-brass-700 hover:text-navy-950 dark:text-brass-300 dark:hover:text-white"
                      >
                        <Volume2 className="h-3 w-3" aria-hidden="true" />
                        {speakingId === msg.id ? "Stop voice" : "Listen"}
                      </button>
                    ) : null}
                  </div>

                  {msg.recommendations?.length ? (
                    <div className="mt-2 w-full max-w-[94%] space-y-2">
                      {msg.recommendations.map((rec) => {
                        const isAdded = Boolean(addedSlugs[rec.slug]);
                        return (
                          <div
                            key={rec.slug}
                            className="rounded-2xl border border-steel-300 bg-white p-3 shadow-sm dark:border-navy-800 dark:bg-obsidian-900"
                          >
                            <div className="flex items-start gap-3">
                              <Link
                                href={`/products/${rec.slug}`}
                                onClick={() => setMode("closed")}
                                className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-steel-200 bg-white p-1"
                              >
                                <ProductImage
                                  src={rec.image}
                                  alt={rec.name}
                                  width={80}
                                  height={80}
                                  className="h-full w-full object-contain"
                                />
                              </Link>
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-[10px] font-bold uppercase tracking-[0.12em] text-steel-600 dark:text-steel-300">
                                  {rec.categoryName}
                                </p>
                                <Link
                                  href={`/products/${rec.slug}`}
                                  onClick={() => setMode("closed")}
                                  className="line-clamp-1 font-display text-xs font-bold text-navy-950 hover:text-brass-700 dark:text-steel-50 dark:hover:text-brass-300"
                                >
                                  {rec.name}
                                </Link>
                                {rec.shortDescription ? (
                                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-steel-700 dark:text-steel-300">
                                    {rec.shortDescription}
                                  </p>
                                ) : null}
                                <p className="mt-1 text-[11px] font-bold text-navy-950 dark:text-brass-300">
                                  {rec.price ? `PKR ${rec.price.toLocaleString()}` : "Custom Quote"}
                                </p>
                              </div>
                            </div>

                            <div className="mt-2.5 flex items-center gap-2 border-t border-steel-200 pt-2 dark:border-navy-800">
                              <button
                                type="button"
                                onClick={() => handleQuickAdd(rec)}
                                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition ${
                                  isAdded
                                    ? "bg-brass-400 text-navy-950"
                                    : "bg-navy-950 text-steel-50 hover:bg-navy-800 dark:bg-brass-400 dark:text-navy-950 dark:hover:bg-brass-300"
                                }`}
                              >
                                {isAdded ? (
                                  <>
                                    <Check className="h-3 w-3" aria-hidden="true" />
                                    Added to Cart
                                  </>
                                ) : (
                                  <>
                                    <ShoppingBag className="h-3 w-3 text-brass-400 dark:text-navy-950" aria-hidden="true" />
                                    Add to Cart
                                  </>
                                )}
                              </button>
                              <Link
                                href={`/products/${rec.slug}`}
                                onClick={() => setMode("closed")}
                                className="inline-flex items-center justify-center gap-1 rounded-xl border border-steel-300 bg-steel-50 px-2.5 py-1.5 text-[11px] font-bold text-navy-950 hover:border-brass-500 hover:bg-white dark:border-navy-700 dark:bg-navy-950 dark:text-steel-100 dark:hover:border-brass-400"
                              >
                                Details
                                <ArrowUpRight className="h-3 w-3 text-brass-700 dark:text-brass-400" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              ))}

              {messages.length === 1 ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {starterPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendQuestion(prompt, mode === "voice")}
                      className="rounded-xl border border-steel-300 bg-steel-50 px-3 py-2 text-left text-[11px] font-semibold text-navy-950 transition hover:border-brass-500 hover:bg-white dark:border-navy-700 dark:bg-obsidian-900 dark:text-steel-100 dark:hover:border-brass-400"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              ) : null}

              {transcribing ? (
                <div className="inline-flex items-center gap-2 rounded-2xl border border-steel-300 bg-white px-3 py-2 text-xs font-semibold text-navy-950 dark:border-navy-700 dark:bg-obsidian-900 dark:text-steel-100">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-brass-600 dark:text-brass-400" aria-hidden="true" />
                  Transcribing your voice...
                </div>
              ) : null}

              {loading ? (
                <div className="inline-flex items-center gap-2 rounded-2xl border border-steel-300 bg-white px-3 py-2 text-xs font-semibold text-navy-950 dark:border-navy-700 dark:bg-obsidian-900 dark:text-steel-100">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-brass-600 dark:text-brass-400" aria-hidden="true" />
                  Finding best match &amp; specs...
                </div>
              ) : null}

              {error ? (
                <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300">
                  {error}
                </div>
              ) : null}
            </div>

            {/* Cart Quick Checkout Bar */}
            {totalItems > 0 ? (
              <div className="flex items-center justify-between gap-2 border-t border-steel-300 bg-steel-200/90 px-3.5 py-2.5 dark:border-navy-800 dark:bg-navy-950">
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="text-xs font-bold text-navy-950 hover:text-brass-700 dark:text-steel-100 dark:hover:text-brass-300"
                >
                  {totalItems} item{totalItems === 1 ? "" : "s"} in cart · Review
                </button>
                <button
                  type="button"
                  onClick={() => triggerWhatsappRedirect("", 2)}
                  className="inline-flex items-center gap-1 rounded-xl bg-brass-400 px-3 py-1.5 text-[11px] font-bold text-navy-950 transition hover:bg-brass-300"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Finish on WhatsApp
                </button>
              </div>
            ) : null}

            {/* Voice Capture Bar */}
            {mode === "voice" ? (
              <div className="flex items-center justify-between gap-3 border-t border-steel-300 bg-navy-900 px-4 py-3 text-steel-100">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white">
                    {recording
                      ? "Listening — speak your request..."
                      : transcribing
                        ? "Processing voice..."
                        : speakingId
                          ? "Speaking reply..."
                          : "Tap microphone to speak"}
                  </p>
                  <p className="text-[11px] text-steel-300">
                    Ask to recommend, add to cart, or send to WhatsApp
                  </p>
                </div>

                <button
                  type="button"
                  disabled={loading || transcribing}
                  onClick={() => (recording ? stopVoiceCapture() : void startVoiceCapture())}
                  className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-bold transition disabled:opacity-50 ${
                    recording
                      ? "animate-pulse bg-red-500 text-white"
                      : "bg-brass-400 text-navy-950 hover:bg-brass-300"
                  }`}
                >
                  {recording ? (
                    <>
                      <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4" aria-hidden="true" />
                      Speak
                    </>
                  )}
                </button>
              </div>
            ) : null}

            {/* Text Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-steel-300 bg-steel-50 p-2.5 dark:border-navy-800 dark:bg-obsidian-900"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask to compare, add to cart, view specs, or checkout..."
                aria-label="Ask AM Safe & Works Customer Care Agent"
                disabled={loading || transcribing}
                className="flex-1 rounded-2xl border border-steel-300 bg-white px-3.5 py-2.5 text-xs text-navy-950 outline-none transition placeholder:text-steel-500 focus:border-brass-500 dark:border-navy-700 dark:bg-navy-950 dark:text-steel-100 dark:placeholder:text-steel-400 sm:text-sm"
              />
              <button
                type="submit"
                disabled={loading || transcribing || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-brass-400 transition hover:bg-navy-800 disabled:opacity-45 dark:bg-brass-400 dark:text-navy-950 dark:hover:bg-brass-300"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        ) : null}
      </AnimatePresence>

      {/* Mobile Floating Emotional Support Companion Icon */}
      <div
        ref={pillRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="pointer-events-auto fixed bottom-5 right-5 z-40 lg:hidden flex flex-col items-end gap-1.5"
      >
        <div className="rounded-xl bg-navy-950/90 dark:bg-obsidian-900 px-2.5 py-1 text-[10px] font-extrabold text-brass-300 shadow-lg border border-brass-500/40 backdrop-blur-md animate-pulse">
          {loading ? "Thinking..." : "Here to help!"}
        </div>
        <div
          onClick={() => setMode((curr) => (curr === "closed" ? "text" : "closed"))}
          className={`group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br ${gradients[gradientIndex]} shadow-2xl transition-transform hover:scale-110 active:scale-95 border-2 border-white/25`}
          title="Emotional Support Companion"
        >
          {/* Eyes tracking mouse/gyro */}
          <div className="flex items-center gap-2 z-10">
            <div className="h-3 w-3 rounded-full bg-navy-950 flex items-center justify-center p-0.5">
              <div
                className="h-1.5 w-1.5 rounded-full bg-white transition-transform duration-75"
                style={{
                  transform: `translate(${tiltStyle.rotateY * 0.15}px, ${tiltStyle.rotateX * 0.15}px)`,
                }}
              />
            </div>
            <div className="h-3 w-3 rounded-full bg-navy-950 flex items-center justify-center p-0.5">
              <div
                className="h-1.5 w-1.5 rounded-full bg-white transition-transform duration-75"
                style={{
                  transform: `translate(${tiltStyle.rotateY * 0.15}px, ${tiltStyle.rotateX * 0.15}px)`,
                }}
              />
            </div>
          </div>
          {/* Cute Smile / Mouth */}
          <div className="absolute bottom-3.5 h-1 w-3 rounded-b-full bg-navy-950 z-10" />

          {/* Support Heart Badge */}
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass-400 opacity-75" />
            <span className="relative inline-flex h-4 w-4 rounded-full bg-brass-500 text-[9px] font-extrabold text-navy-950 items-center justify-center">♥</span>
          </span>
        </div>
      </div>
    </div>
  );
}
