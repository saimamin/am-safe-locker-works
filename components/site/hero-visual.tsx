"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const panels = [
  { src: "/assets/product-locker.svg", label: "Bank lockers", className: "left-2 top-2 h-24 w-24 sm:left-4 sm:top-4 sm:h-28 sm:w-28" },
  { src: "/assets/product-safe.svg", label: "Cash safes", className: "right-2 top-0 bottom-0 m-auto w-28 sm:m-auto sm:w-32", center: true },
  { src: "/assets/product-door.svg", label: "Strong room doors", className: "bottom-2 left-2 sm:bottom-4 sm:left-4" },
];

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -14]);
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 18]);

  return (
    <div ref={ref} className="relative mx-auto aspect-[4/5] w-full max-w-sm sm:aspect-[4/5]">
      <motion.div style={{ y: bgY }} className="absolute inset-0 overflow-hidden rounded-[2rem] border border-border/10 bg-gradient-to-br from-white/10 to-white/[0.02] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/collage.jpg" alt="" aria-hidden="true" className="h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-br from-surface/80 via-navy-950/40 to-navy-950/10" aria-hidden="true" />
      </motion.div>

      <motion.div style={{ y: stageY }} className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-full w-full px-6">
          {panels.map((panel) => (
            <motion.div
              key={panel.label}
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 5.5, repeat: reduce ? undefined : Infinity, ease: "easeInOut" }}
              className={`absolute ${panel.center ? "left-1/2 right-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" : panel.className}`}
            >
              <div className="relative grid place-items-center rounded-[1.75rem] border border-border/15 bg-surface/10 p-4 shadow-2xl backdrop-blur-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={panel.src} alt="" aria-hidden="true" className="h-16 w-16 object-contain sm:h-20 sm:w-20" />
              </div>
              <p className="mt-2 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-foreground/70">{panel.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="pointer-events-none absolute left-4 top-4 z-20 rounded-2xl border border-border/15 bg-surface/90 px-4 py-3 shadow-xl backdrop-blur sm:left-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-text">Certification</p>
        <p className="mt-1 text-sm font-bold text-foreground">ISO 9001:2008</p>
      </div>
      <div className="pointer-events-none absolute bottom-4 right-4 z-20 rounded-2xl border border-border/15 bg-surface/90 px-4 py-3 shadow-xl backdrop-blur sm:bottom-6 sm:right-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-text">Workshop</p>
        <p className="mt-1 text-sm font-bold text-foreground">Gujranwala</p>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500/70 to-transparent" aria-hidden="true" />
    </div>
  );
}
