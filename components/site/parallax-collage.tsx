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
    reduce ? [1, 1, 1] : [1.08, 1, 1.08],
  );

  return (
    <section className="relative" ref={sectionRef}>
      <div className="relative h-[420px] overflow-hidden sm:h-[520px] lg:h-[560px]">
        <motion.img
          src="/assets/collage.jpg"
          alt="AM Safe & Works products manufactured in our Gujranwala workshop"
          style={{ y: imageY, scale: imageScale }}
          className="absolute -top-[10%] left-0 h-[120%] w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/70 to-navy-950/30"
          aria-hidden="true"
        />

        <div className="container-x relative flex h-full items-center">
          <div className="max-w-2xl">
            <p className="eyebrow !text-brass-400">
              <span className="h-2.5 w-1 bg-brass-400" aria-hidden="true" />
              Manufacturing Facility · Gujranwala
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.08] text-white text-balance sm:text-5xl">
              Made in our workshop.{" "}
              <span className="text-brass-400">Built for yours.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-steel-200 sm:text-lg">
              From bank locker cabinets and cash safes to strong room doors, fireproof safes
              and steel furniture — every product is fabricated to specification with our own
              machinery and in-house lock shop.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary">
                Browse All Products
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/services" className="btn-ghost">
                Explore Fabrication Services
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-brass-400" aria-hidden="true" />
      </div>
    </section>
  );
}
