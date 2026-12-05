"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ProductImage } from "./product-image";
import { TiltScrollCard3D } from "./motion-primitives";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const gallery = Array.from(new Set(images.filter(Boolean)));
  const safeGallery = gallery.length ? gallery : [""];
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="lg:sticky lg:top-24">
      <TiltScrollCard3D intensity={4} scrollTilt>
        <div className="relative aspect-square overflow-hidden rounded-xl border border-steel-300 bg-white p-6 shadow-sm dark:border-navy-700 dark:bg-steel-50 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={safeGallery[active] ?? active}
              initial={reduce ? false : { opacity: 0, scale: 0.96, rotateY: -6 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.97, rotateY: 6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
              style={{ transform: "translateZ(20px)" }}
              className="h-full w-full"
            >
              <ProductImage
                src={safeGallery[active] ?? safeGallery[0]}
                alt={name}
                loading="eager"
                width={1200}
                height={1200}
                className="h-full w-full object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </TiltScrollCard3D>

      {safeGallery.length > 1 ? (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {safeGallery.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View product image ${index + 1}`}
              aria-current={active === index}
              className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border bg-white p-2 transition-all sm:h-24 sm:w-24 ${
                active === index
                  ? "border-brass-500 ring-2 ring-brass-400/35"
                  : "border-steel-300 hover:border-navy-700 dark:border-navy-700 dark:hover:border-brass-400"
              }`}
            >
              <ProductImage
                src={image}
                alt={`${name} angle ${index + 1}`}
                width={96}
                height={96}
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
