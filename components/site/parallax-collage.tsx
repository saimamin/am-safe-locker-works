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
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/60 to-navy-950/20" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" aria-hidden="true" />

        <div className="container-x relative flex h-full items-center">
          <div className="max-w-2xl">
            <span className="eyebrow !text-ember-400">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              Our manufacturing range
            </span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] text-white text-balance sm:text-5xl lg:text-6xl">
              Made in our workshop.{" "}
              <span className="text-ember-400">Built for yours.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              From bank locker cabinets and cash safes to strong room doors, fireproof safes
              and steel furniture — every product is manufactured to customer specifications
              with our own machinery and in-house lock shop.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary">
                Browse all products
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn-ghost">
                Request a custom build
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-ember-500" aria-hidden="true" />
      </div>
    </section>
  );
}
