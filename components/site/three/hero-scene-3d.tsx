"use client";

import { useEffect, useRef, useState } from "react";

export function HeroScene3D() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x: x * 20, y: y * 20 });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full items-center justify-center p-6 select-none"
      style={{
        perspective: "1000px",
      }}
    >
      <div
        className="relative w-full max-w-[440px] aspect-[4/3] rounded-3xl border border-brass-500/30 bg-gradient-to-br from-navy-950 via-obsidian-900 to-navy-900 p-8 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-transform duration-200 ease-out"
        style={{
          transform: `rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg) translateZ(30px)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Glow ambient light */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brass-400/20 via-blue-500/10 to-brass-400/20 opacity-75 blur-xl pointer-events-none" />

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-brass-400/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-brass-300 border border-brass-400/40">
              Vault Security Grade
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
          </div>

          <div className="my-auto flex items-center justify-center gap-6">
            {/* Safe Vault Body Illustration */}
            <div className="relative h-32 w-32 rounded-2xl bg-gradient-to-br from-steel-700 via-steel-800 to-navy-950 p-3 shadow-2xl border border-steel-500/40 flex items-center justify-center">
              {/* Combination Dial */}
              <div className="relative h-14 w-14 rounded-full bg-gradient-to-br from-brass-300 via-brass-500 to-amber-700 p-1 shadow-inner flex items-center justify-center">
                <div className="h-full w-full rounded-full bg-navy-950 flex items-center justify-center border border-brass-300">
                  <div className="h-3 w-3 rounded-full bg-brass-400 shadow-sm" />
                </div>
              </div>
              {/* Handle */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-3 rounded-md bg-steel-400 shadow-md border border-steel-300" />
            </div>

            <div className="space-y-2">
              <p className="font-display text-lg font-bold text-white tracking-wide">AM Safe Vault</p>
              <p className="text-xs text-steel-300 leading-relaxed">Certified fireproof construction &amp; precision lock shop mechanisms.</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] font-semibold text-steel-300">
            <span>Gujranwala Workshop</span>
            <span className="text-brass-400 font-bold">100% Secure</span>
          </div>
        </div>
      </div>
    </div>
  );
}
