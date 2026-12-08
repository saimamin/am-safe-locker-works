"use client";

import { MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type MoodId = "steady" | "thinking" | "yes" | "no" | "breathe";

interface MoodState {
  id: MoodId;
  label: string;
  reply: string;
}

const MOODS: MoodState[] = [
  {
    id: "steady",
    label: "Steady",
    reply: "I am right here with you. Take a calm second whenever you need one.",
  },
  {
    id: "thinking",
    label: "Thinking",
    reply: "Weighing options carefully — every safe or vault choice can go at your pace.",
  },
  {
    id: "yes",
    label: "Yes",
    reply: "Yes, we can match steel gauge, locks, and dimensions to your exact room.",
  },
  {
    id: "no",
    label: "No",
    reply: "No rush and no pressure — browse at your comfort or step back anytime.",
  },
  {
    id: "breathe",
    label: "Breathe",
    reply: "Slow breath in… slow breath out. Everything important stays protected.",
  },
];

// Cycles cleanly across Navy Blue, Steel Grey, Brass Gold & Pitch Black gradients
const GRADIENT_CLASSES = [
  "bg-gradient-to-br from-[#0f2347] via-[#4b5563] to-[#c89422]",
  "bg-gradient-to-br from-[#000000] via-[#0f2347] to-[#e09f1d]",
  "bg-gradient-to-br from-[#4b5563] via-[#111827] to-[#eeb93e]",
  "bg-gradient-to-br from-[#c89422] via-[#0f2347] to-[#000000]",
];

export function SupportCompanion({ variant }: { variant: "header" | "floating" }) {
  const [open, setOpen] = useState(false);
  const [moodIdx, setMoodIdx] = useState(0);
  const [gradIdx, setGradIdx] = useState(0);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);

  const mood = MOODS[moodIdx];

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const btn = btnRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      if (rect.width === 0) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const mag = Math.min(dist / 120, 1);
      setGaze({
        x: (dx / dist) * mag * 3.1,
        y: (dy / dist) * mag * 2.6,
      });
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 30));
      const ny = Math.max(-1, Math.min(1, (e.beta - 35) / 30));
      setGaze({ x: nx * 3.1, y: ny * 2.6 });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, []);

  const handleToggleClick = () => {
    setGradIdx((prev) => (prev + 1) % GRADIENT_CLASSES.length);
    setOpen((prev) => !prev);
  };

  const handleSelectMood = (index: number) => {
    setMoodIdx(index);
    setGradIdx((prev) => (prev + 1) % GRADIENT_CLASSES.length);
  };

  // Strict eye expressions (no ears, no hearts, no dots, no "AI" text)
  const leftEyeOffset =
    mood.id === "thinking" ? { x: gaze.x + 1.4, y: gaze.y - 1.2, ry: 3.1 } :
    mood.id === "breathe" ? { x: gaze.x * 0.4, y: 0.6, ry: 1.5 } :
    mood.id === "no" ? { x: -1.8, y: gaze.y * 0.3, ry: 2.7 } :
    { x: gaze.x, y: gaze.y, ry: 3.1 };

  const rightEyeOffset =
    mood.id === "thinking" ? { x: gaze.x + 1.4, y: gaze.y - 1.2, ry: 2.2 } :
    mood.id === "breathe" ? { x: gaze.x * 0.4, y: 0.6, ry: 1.5 } :
    mood.id === "no" ? { x: -1.8, y: gaze.y * 0.3, ry: 2.7 } :
    { x: gaze.x, y: gaze.y, ry: 3.1 };

  const containerClass =
    variant === "header"
      ? "relative hidden md:inline-flex"
      : "fixed bottom-5 right-4 z-50 md:hidden";

  const panelPosition =
    variant === "header"
      ? "right-0 top-14 w-80"
      : "bottom-16 right-0 w-[min(calc(100vw-2rem),21rem)]";

  return (
    <div className={containerClass}>
      <button
        ref={btnRef}
        type="button"
        onClick={handleToggleClick}
        aria-expanded={open}
        aria-label={variant === "header" ? "Open support companion" : "Open quick support companion"}
        className={`group relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95 ${GRADIENT_CLASSES[gradIdx]}`}
      >
        <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
          <ellipse cx="12.5" cy="18" rx="4.1" ry="4.4" fill="#ffffff" />
          <ellipse cx="23.5" cy="18" rx="4.1" ry="4.4" fill="#ffffff" />
          <ellipse
            cx={12.5 + leftEyeOffset.x}
            cy={18 + leftEyeOffset.y}
            rx="2.1"
            ry={leftEyeOffset.ry}
            fill="#071124"
          />
          <ellipse
            cx={23.5 + rightEyeOffset.x}
            cy={18 + rightEyeOffset.y}
            rx="2.1"
            ry={rightEyeOffset.ry}
            fill="#071124"
          />
        </svg>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label="Workshop care companion"
          className={`absolute ${panelPosition} z-50 overflow-hidden rounded-3xl border border-border bg-surface p-5 text-left text-foreground shadow-2xl`}
        >
          <div className="flex items-center justify-between gap-3 border-b border-border/80 pb-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 ${GRADIENT_CLASSES[gradIdx]}`}
                aria-hidden="true"
              >
                <svg viewBox="0 0 36 36" className="h-6 w-6">
                  <circle cx="12.5" cy="18" r="3.4" fill="#ffffff" />
                  <circle cx="23.5" cy="18" r="3.4" fill="#ffffff" />
                  <circle cx={12.5 + leftEyeOffset.x * 0.6} cy={18 + leftEyeOffset.y * 0.6} r="1.7" fill="#071124" />
                  <circle cx={23.5 + rightEyeOffset.x * 0.6} cy={18 + rightEyeOffset.y * 0.6} r="1.7" fill="#071124" />
                </svg>
              </span>
              <div>
                <p className="font-display text-sm font-bold text-foreground">Care Companion</p>
                <p className="text-[11px] font-medium text-muted">Mood: {mood.label}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close companion"
              className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-foreground">{mood.reply}</p>

          <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Select mood">
            {MOODS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectMood(idx)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                  moodIdx === idx
                    ? "bg-navy-900 text-white dark:bg-accent dark:text-[#071124]"
                    : "border border-border bg-background text-muted hover:border-accent hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border/80 pt-3.5">
            <a
              href="https://wa.me/923071724246"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-xs font-bold text-[#071124] transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-xs font-bold text-foreground transition-colors hover:border-accent"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Workshop
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
