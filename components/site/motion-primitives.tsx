"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export function ScrollProgressBar() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-brass-600 via-brass-400 to-cobalt-400"
    />
  );
}

export function TiltScrollCard3D({
  children,
  className = "",
  intensity = 6,
  scrollTilt = true,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  scrollTilt?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawScrollRotateX = useTransform(
    scrollYProgress,
    [0, 0.32, 0.72, 1],
    scrollTilt && !reduce ? [11, 0, 0, -6] : [0, 0, 0, 0],
  );
  const rawScrollScale = useTransform(
    scrollYProgress,
    [0, 0.32, 0.85, 1],
    scrollTilt && !reduce ? [0.94, 1, 1, 0.97] : [1, 1, 1, 1],
  );
  const rawScrollY = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    scrollTilt && !reduce ? [20, 0, -8] : [0, 0, 0],
  );

  const scrollRotateX = useSpring(rawScrollRotateX, { stiffness: 160, damping: 24 });
  const scrollScale = useSpring(rawScrollScale, { stiffness: 170, damping: 26 });
  const scrollY = useSpring(rawScrollY, { stiffness: 160, damping: 26 });

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const hoverOpacity = useMotionValue(0);

  const rawHoverRotateX = useTransform(mouseY, [0, 1], [intensity, -intensity]);
  const rawHoverRotateY = useTransform(mouseX, [0, 1], [-intensity, intensity]);
  const hoverRotateX = useSpring(rawHoverRotateX, { stiffness: 260, damping: 24 });
  const hoverRotateY = useSpring(rawHoverRotateY, { stiffness: 260, damping: 24 });
  const sheenOpacity = useSpring(hoverOpacity, { stiffness: 260, damping: 28 });

  const combinedRotateX = useTransform(
    [scrollRotateX, hoverRotateX],
    ([s, h]) => (reduce ? 0 : Number(s) + Number(h)),
  );

  const glowX = useTransform(mouseX, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(mouseY, [0, 1], ["0%", "100%"]);
  const sheenBackground = useMotionTemplate`radial-gradient(380px circle at ${glowX} ${glowY}, rgba(226, 178, 81, 0.22), transparent 65%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
    hoverOpacity.set(1);
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
    hoverOpacity.set(0);
  }

  return (
    <div
      ref={containerRef}
      style={{ perspective: 1100 }}
      className={`relative h-full ${className}`}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: combinedRotateX,
          rotateY: reduce ? 0 : hoverRotateY,
          scale: scrollScale,
          y: scrollY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full will-change-transform"
      >
        {children}
        {!reduce ? (
          <motion.div
            aria-hidden="true"
            style={{
              opacity: sheenOpacity,
              background: sheenBackground,
            }}
            className="pointer-events-none absolute inset-0 rounded-xl"
          />
        ) : null}
      </motion.div>
    </div>
  );
}

export function ParallaxStage3D({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const rawRotateX = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    reduce ? [0, 0, 0] : [7, 0, -4],
  );
  const rawY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [20, -16]);
  const rawScale = useTransform(scrollYProgress, [0, 0.45, 1], reduce ? [1, 1, 1] : [0.96, 1, 0.985]);

  const rotateX = useSpring(rawRotateX, { stiffness: 140, damping: 24 });
  const y = useSpring(rawY, { stiffness: 140, damping: 26 });
  const scale = useSpring(rawScale, { stiffness: 160, damping: 26 });

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const hoverRotateY = useSpring(
    useTransform(mouseX, [0, 1], [-3.5, 3.5]),
    { stiffness: 220, damping: 26 },
  );
  const hoverRotateX = useSpring(
    useTransform(mouseY, [0, 1], [3.5, -3.5]),
    { stiffness: 220, damping: 26 },
  );

  const combinedRotateX = useTransform([rotateX, hoverRotateX], ([s, h]) =>
    reduce ? 0 : Number(s) + Number(h),
  );

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  function onLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return (
    <div ref={stageRef} style={{ perspective: 1200 }} className={className}>
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          rotateX: combinedRotateX,
          rotateY: reduce ? 0 : hoverRotateY,
          y,
          scale,
          transformStyle: "preserve-3d",
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
