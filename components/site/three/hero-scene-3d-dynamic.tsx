"use client";

import dynamic from "next/dynamic";

function SceneFallback() {
  return (
    <div className="grid h-full w-full place-items-center" aria-hidden="true">
      <div className="flex flex-col items-center gap-3">
        <div className="h-12 w-12 animate-pulse rounded-2xl border border-border bg-surface/40" />
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Loading 3D scene…</span>
      </div>
    </div>
  );
}

export const HeroScene3DDynamic = dynamic(
  () => import("./hero-scene-3d").then((m) => m.HeroScene3D),
  { ssr: false, loading: () => <SceneFallback /> },
);
