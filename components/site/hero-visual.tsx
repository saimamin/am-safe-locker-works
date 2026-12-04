"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { HeroScene3DDynamic } from "./three/hero-scene-3d-dynamic";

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

      <motion.div style={{ y: stageY }} className="absolute inset-0">
        <div className="relative h-full w-full px-6">
          <HeroScene3DDynamic />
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
