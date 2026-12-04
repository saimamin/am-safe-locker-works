"use client";

import { useState } from "react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const gallery = Array.from(new Set(images.filter(Boolean)));
  const safeGallery = gallery.length ? gallery : ["/assets/product-safe.svg"];
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-navy-100 bg-gradient-to-br from-navy-50 via-white to-navy-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={safeGallery[active] ?? safeGallery[0]}
          alt={name}
          className="h-full w-full object-contain p-6 sm:p-10"
        />
        <span className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-navy-950/70 backdrop-blur">
          Product view {active + 1} / {safeGallery.length}
        </span>
      </div>
      {safeGallery.length > 1 ? (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {safeGallery.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View product image ${index + 1}`}
              aria-current={active === index}
              className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-navy-50 transition-all sm:h-24 sm:w-24 ${
                active === index
                  ? "border-ember-500 shadow-glow"
                  : "border-navy-100 hover:border-navy-300"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" className="h-full w-full object-contain p-2" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
