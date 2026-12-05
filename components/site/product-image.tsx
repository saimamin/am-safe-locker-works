"use client";

import { useState } from "react";
import { Shield } from "lucide-react";

type ProductImageProps = {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  width?: number;
  height?: number;
  showWatermark?: boolean;
};

export function ProductImage({
  src,
  alt,
  className = "h-full w-full object-contain",
  loading = "lazy",
  width,
  height,
  showWatermark = true,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 bg-navy-50 px-4 text-center text-navy-400 dark:bg-navy-950">
        <Shield className="h-8 w-8 stroke-[1.5] text-brass-500" aria-hidden="true" />
        <span className="line-clamp-2 text-xs font-medium text-navy-600 dark:text-navy-300">{alt || "Security Equipment"}</span>
        {showWatermark && (
          <div className="absolute bottom-2 right-2 pointer-events-none rounded-md bg-navy-950/75 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-brass-300 backdrop-blur-sm">
            AM SAFE & WORKS
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={loading}
        width={width}
        height={height}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
      {showWatermark && (
        <div className="absolute bottom-2 right-2 pointer-events-none rounded-md bg-navy-950/85 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.15em] text-brass-300 shadow-xl backdrop-blur-md border border-brass-500/40">
          AM SAFE & WORKS • CERTIFIED
        </div>
      )}
    </div>
  );
}
