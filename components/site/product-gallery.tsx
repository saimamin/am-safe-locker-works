"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const gallery = Array.from(new Set(images.filter(Boolean)));
  const safeGallery = gallery.length ? gallery : ["/products/studio-fireproof-safe.jpg"];
  const [active, setActive] = useState(0);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative aspect-square overflow-hidden rounded-3xl bg-transparent shadow-[0_24px_60px_-24px_rgba(15,35,71,0.28)] dark:shadow-[0_24px_64px_-22px_rgba(0,0,0,0.85)]"
      >
        <motion.img
          key={safeGallery[active] ?? safeGallery[0]}
          src={safeGallery[active] ?? safeGallery[0]}
          alt={name}
          width={1200}
          height={1200}
          draggable={false}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="h-full w-full object-cover"
        />
        {safeGallery.length > 1 ? (
          <span className="absolute left-5 top-5 rounded-full bg-surface/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-muted backdrop-blur">
            Product view {active + 1} / {safeGallery.length}
          </span>
        ) : null}
      </motion.div>
      {safeGallery.length > 1 ? (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {safeGallery.map((image, index) => (
            <motion.button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              whileTap={{ scale: 0.96 }}
              aria-label={`View product image ${index + 1}`}
              aria-current={active === index}
              className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-[#dfe4ea] transition-all sm:h-24 sm:w-24 ${
                active === index
                  ? "border-gold-500 shadow-glow"
                  : "border-border hover:border-muted"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" width={80} height={80} className="h-full w-full object-cover" />
            </motion.button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
