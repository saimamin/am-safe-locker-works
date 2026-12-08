"use client";

import dynamic from "next/dynamic";

function SceneFallback() {
  return (
    <div
      className="flex h-[300px] w-full flex-col items-center justify-center rounded-2xl border border-border bg-[#071124] text-center sm:h-[380px]"
      aria-hidden="true"
    >
      <div className="h-12 w-12 animate-pulse rounded-xl border border-gold-400/50 bg-[#0f2347]" />
      <span className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-300">
        Initializing 3D Vault Stage…
      </span>
    </div>
  );
}

export const HeroScene3DDynamic = dynamic(
  () => import("./hero-scene-3d").then((m) => m.HeroScene3D),
  { ssr: false, loading: () => <SceneFallback /> },
);
