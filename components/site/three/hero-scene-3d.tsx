"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import type { Group } from "three";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  return reduced;
}

function useIsSmallScreen() {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () => setSmall(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);
  return small;
}

const steel = { color: "#aab4c6", metalness: 0.92, roughness: 0.34 } as const;
const steelDark = { color: "#8c97ab", metalness: 0.95, roughness: 0.28 } as const;
const gold = { color: "#e09f1d", metalness: 1, roughness: 0.22 } as const;

function SafeModel({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    if (reducedMotion) {
      g.rotation.set(0.18, -0.5, 0);
      g.position.y = 0;
      return;
    }
    const t = state.clock.elapsedTime;
    const px = state.pointer.x * 0.25;
    const py = state.pointer.y * 0.18;
    // slow cinematic drift + subtle mouse parallax
    g.rotation.y = -0.5 + Math.sin(t * 0.22) * 0.14 + px;
    g.rotation.x = 0.18 + py + Math.sin(t * 0.5) * 0.02;
    g.position.y = Math.sin(t * 0.6) * 0.05;
    // gentle breathing on roll
    g.rotation.z = Math.sin(t * 0.4) * 0.01;
    void delta;
  });

  return (
    <group ref={group} rotation={[0.18, -0.5, 0]}>
      {/* safe body */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 1.7, 1.1]} />
        <meshStandardMaterial {...steel} />
      </mesh>

      {/* reinforcing frame edges */}
      {[
        [0.75, 0.85, 0.55],
        [-0.75, 0.85, 0.55],
        [0.75, -0.85, 0.55],
        [-0.75, -0.85, 0.55],
      ].map((pos, i) => (
        <mesh key={i} castShadow position={pos as [number, number, number]}>
          <boxGeometry args={[0.12, 0.12, 1.12]} />
          <meshStandardMaterial {...steelDark} />
        </mesh>
      ))}

      {/* door */}
      <mesh castShadow receiveShadow position={[0, 0, 0.58]}>
        <boxGeometry args={[1.24, 1.42, 0.09]} />
        <meshStandardMaterial {...steelDark} />
      </mesh>

      {/* door seam ring */}
      <mesh position={[0, 0, 0.63]} castShadow>
        <boxGeometry args={[1.3, 1.48, 0.02]} />
        <meshStandardMaterial {...steel} />
      </mesh>

      {/* gold accent trim on door */}
      <mesh position={[0, 0, 0.645]} castShadow>
        <boxGeometry args={[1.32, 1.5, 0.008]} />
        <meshStandardMaterial {...gold} />
      </mesh>

      {/* lock plate */}
      <mesh position={[0.34, 0.06, 0.66]} castShadow receiveShadow>
        <boxGeometry args={[0.32, 0.4, 0.06]} />
        <meshStandardMaterial {...steelDark} />
      </mesh>

      {/* combination dial (gold) */}
      <mesh position={[0.34, 0.06, 0.71]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.06, 48]} />
        <meshStandardMaterial {...gold} />
      </mesh>
      {/* dial markings ring */}
      <mesh position={[0.34, 0.06, 0.73]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.16, 0.012, 16, 48]} />
        <meshStandardMaterial {...steelDark} />
      </mesh>

      {/* handle */}
      <mesh position={[-0.36, 0.06, 0.7]} castShadow receiveShadow>
        <boxGeometry args={[0.28, 0.09, 0.07]} />
        <meshStandardMaterial {...steelDark} />
      </mesh>
      <mesh position={[-0.36, 0.06, 0.74]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.09, 24]} />
        <meshStandardMaterial {...gold} />
      </mesh>

      {/* hinges on left edge */}
      {[0.5, 0, -0.5].map((y, i) => (
        <mesh key={i} position={[-0.75, y, 0.52]} castShadow>
          <boxGeometry args={[0.1, 0.18, 0.07]} />
          <meshStandardMaterial {...steelDark} />
        </mesh>
      ))}

      {/* bottom ventilation slots */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[-0.4 + i * 0.2, -0.78, 0.56]} castShadow>
          <boxGeometry args={[0.1, 0.03, 0.04]} />
          <meshStandardMaterial {...steelDark} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Reusable, accessible 3D canvas wrapper.
 * Renders nothing on the server; caller supplies a fallback.
 */
export function ThreeCanvas({ children, reducedMotion, small }: { children: React.ReactNode; reducedMotion: boolean; small: boolean }) {
  return (
    <Canvas
      shadows={!small}
      dpr={small ? 1 : [1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: false }}
      camera={{ position: [0, 0.4, 3.4], fov: 38 }}
      frameloop={reducedMotion ? "demand" : "always"}
      style={{ width: "100%", height: "100%", display: "block" }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}

/** Premium interactive 3D safe hero scene. */
export function HeroScene3D() {
  const reducedMotion = usePrefersReducedMotion();
  const small = useIsSmallScreen();

  return (
    <ThreeCanvas reducedMotion={reducedMotion} small={small}>
      <ambientLight intensity={0.55} />
      <hemisphereLight intensity={0.35} color="#eef3fb" groundColor="#0a1626" />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.5}
        color="#eef3fb"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[-5, 2, 2]} intensity={0.5} color="#f0b429" />
      <pointLight position={[-3, 2, 4]} intensity={0.55} color="#f0b429" distance={12} />
      <pointLight position={[3, -1, 3]} intensity={0.3} color="#8fb8ff" distance={10} />

      {reducedMotion ? (
        <SafeModel reducedMotion />
      ) : (
        <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.35}>
          <SafeModel reducedMotion={false} />
        </Float>
      )}

      <ContactShadows position={[0, -1.05, 0]} opacity={0.55} scale={7} blur={2.8} far={3.5} resolution={small ? 256 : 512} />
    </ThreeCanvas>
  );
}
