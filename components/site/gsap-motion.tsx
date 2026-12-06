"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GsapHomeChoreography({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Hero initial subtle 3D settle without hiding content on slow devices
      const heroItems = gsap.utils.toArray<HTMLElement>(".gsap-hero-item", root);
      if (heroItems.length) {
        gsap.from(heroItems, {
          y: 18,
          rotateX: -4,
          transformPerspective: 1100,
          duration: 0.55,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // 3D depth card entrances triggered cleanly by section batches
      const depthSections = gsap.utils.toArray<HTMLElement>(".gsap-depth-group", root);
      for (const section of depthSections) {
        const cards = gsap.utils.toArray<HTMLElement>(".gsap-depth-card", section);
        if (!cards.length) continue;

        gsap.from(cards, {
          y: 28,
          rotateX: -7,
          scale: 0.97,
          transformPerspective: 1200,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            once: true,
          },
        });
      }

      // Scrubbed 3D depth parallax for workshop gallery panels
      const parallaxPanels = gsap.utils.toArray<HTMLElement>(".gsap-parallax-panel", root);
      for (const panel of parallaxPanels) {
        gsap.fromTo(
          panel,
          { y: 18, rotateX: 3, transformPerspective: 1100 },
          {
            y: -18,
            rotateX: -3,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          },
        );
      }

      // Scrubbed brass progress rail across the 5-step manufacturing workflow
      const workflowSection = root.querySelector<HTMLElement>(".gsap-workflow-section");
      const workflowProgress = root.querySelector<HTMLElement>(".gsap-workflow-progress");
      if (workflowSection && workflowProgress) {
        gsap.fromTo(
          workflowProgress,
          { scaleX: 0.12, transformOrigin: "left center" },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: workflowSection,
              start: "top 82%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          },
        );
      }
    }, root);

    // Pointer 3D tilt via GSAP quickTo on fine-pointer desktops
    const cleanups: (() => void)[] = [];
    const hasFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches;

    if (hasFinePointer) {
      const tiltCards = root.querySelectorAll<HTMLElement>(".gsap-tilt-card");
      tiltCards.forEach((card) => {
        const rotX = gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power2.out" });
        const rotY = gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power2.out" });
        gsap.set(card, { transformPerspective: 1000, transformStyle: "preserve-3d" });

        const onMove = (e: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
          const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
          rotX(-ny * 6.5);
          rotY(nx * 6.5);
        };
        const onLeave = () => {
          rotX(0);
          rotY(0);
        };
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
