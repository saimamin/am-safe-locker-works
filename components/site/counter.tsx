"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

export function Counter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      motionValue.set(value);
      return;
    }
    const controls = animate(motionValue, value, { duration: 1.5, ease: "easeOut" });
    return () => controls.stop();
  }, [inView, reduce, motionValue, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-5xl font-bold text-foreground sm:text-6xl">
        {reduce ? value : <motion.span>{rounded}</motion.span>}
        <span className="text-accent-text">{suffix}</span>
      </div>
      <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-muted/70">{label}</p>
    </div>
  );
}
