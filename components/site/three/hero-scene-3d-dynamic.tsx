"use client";

import dynamic from "next/dynamic";

function SceneFallback() {
  return (
    <div
      className="flex h-[460px] w-full flex-col items-center justify-center rounded-2xl border border-navy-800 bg-navy-950 text-center"
      aria-hidden="true"
    >
      <div className="h-12 w-12 animate-pulse rounded-xl border border-brass-400/40 bg-navy-900" />
      <span className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-brass-300">
        Initializing 3D Vault Stage…
      </span>
    </div>
  );
}

export const HeroScene3DDynamic = dynamic(
  () => import("./hero-scene-3d").then((m) => m.HeroScene3D),
  { ssr: false, loading: () => <SceneFallback /> },
);
