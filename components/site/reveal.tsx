"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  tilt?: number;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
  tilt = 7,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <div style={{ perspective: 950 }} className={className}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y, rotateX: tilt }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default Reveal;
