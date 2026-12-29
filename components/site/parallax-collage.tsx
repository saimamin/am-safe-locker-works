"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function ParallaxCollage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduce ? [1, 1, 1] : [1.1, 1, 1.1],
  );

  return (
    <section className="relative" ref={sectionRef}>
      <div className="relative h-[440px] overflow-hidden sm:h-[560px] lg:h-[640px]">
        <motion.img
          src="/assets/collage.jpg"
          alt="AM Safe & Locker Works products manufactured in our Gujranwala workshop"
          style={{ y: imageY, scale: imageScale }}
          className="absolute -top-[10%] left-0 h-[120%] w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#030712]/96 via-[#071124]/84 to-[#030712]/28"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#030712]/55 via-transparent to-[#030712]/30"
          aria-hidden="true"
        />

        <div className="container-x relative flex h-full items-center">
          <div className="max-w-2xl">
            <span className="eyebrow !text-gold-300">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              Gujranwala Manufacturing Floor
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] text-white text-balance sm:text-5xl">
              Made in our workshop.{" "}
              <span className="text-gold-400">Built for yours.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-steel-200 sm:text-lg">
              From bank locker cabinets and strong room doors to fireproof safes, jewellery vaults,
              and steel racking — fabricated to your dimensions with our own machinery and lock shop.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary">
                Browse Equipment
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 bg-black/50 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-gold-400 hover:bg-black/80"
              >
                Talk to Our Engineers
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold-500" aria-hidden="true" />
      </div>
    </section>
  );
}
