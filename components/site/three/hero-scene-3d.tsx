"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Lock, LockOpen, Layers, RotateCw } from "lucide-react";
import { computeVaultKinematics, type ShowcaseModelId } from "@/lib/homepage-catalog";

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

const MODEL_OPTIONS: { id: ShowcaseModelId; label: string }[] = [
  { id: "cash-safe", label: "Cash Safe" },
  { id: "bank-locker", label: "Bank Lockers" },
  { id: "vault-door", label: "Vault Door" },
];

export function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [model, setModel] = useState<ShowcaseModelId>("cash-safe");
  const [doorOpen, setDoorOpen] = useState(false);
  const [exploded, setExploded] = useState(false);

  const stateRef = useRef({ model, doorOpen, exploded });
  stateRef.current = { model, doorOpen, exploded };

  const requestWakeRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    requestWakeRef.current();
  }, [model, doorOpen, exploded]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 300);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.domElement.className = "block h-full w-full";
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(0.22, 0.38, 4.15);
    camera.lookAt(0, 0, 0);

    // 4-color lighting: cool steel fill, warm brass key light, navy rim, dark floor bounce
    const hemi = new THREE.HemisphereLight("#e5e7eb", "#071124", 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#fff8eb", 2.0);
    keyLight.position.set(4, 6, 5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const brassRim = new THREE.DirectionalLight("#e09f1d", 1.15);
    brassRim.position.set(-4.5, 2.5, 2.5);
    scene.add(brassRim);

    const navyFill = new THREE.PointLight("#1e355c", 1.4, 12);
    navyFill.position.set(3, -1.2, 3);
    scene.add(navyFill);

    // Shared materials matching 4-color palette
    const matNavyArmour = new THREE.MeshStandardMaterial({
      color: "#0f2347",
      metalness: 0.78,
      roughness: 0.34,
    });
    const matSteel = new THREE.MeshStandardMaterial({
      color: "#6b7280",
      metalness: 0.88,
      roughness: 0.28,
    });
    const matChrome = new THREE.MeshStandardMaterial({
      color: "#d1d5db",
      metalness: 0.94,
      roughness: 0.18,
    });
    const matBrass = new THREE.MeshStandardMaterial({
      color: "#e09f1d",
      metalness: 0.92,
      roughness: 0.2,
    });
    const matDarkInterior = new THREE.MeshStandardMaterial({
      color: "#0a0a0b",
      metalness: 0.35,
      roughness: 0.72,
    });

    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext("2d");
    if (sctx) {
      const grad = sctx.createRadialGradient(64, 64, 6, 64, 64, 64);
      grad.addColorStop(0, "rgba(0,0,0,0.42)");
      grad.addColorStop(0.55, "rgba(0,0,0,0.18)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const matShadowDisc = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });

    const stage = new THREE.Group();
    scene.add(stage);

    const contactDisc = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), matShadowDisc);
    contactDisc.rotation.x = -Math.PI / 2;
    contactDisc.position.y = -1.14;
    stage.add(contactDisc);

    // 1. CASH SAFE MODEL
    const cashSafeGroup = new THREE.Group();
    const csShell = new THREE.Group();
    const csBack = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.66, 0.12), matNavyArmour);
    csBack.position.z = -0.49;
    const csTop = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.12, 1.1), matNavyArmour);
    csTop.position.y = 0.77;
    const csBottom = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.12, 1.1), matNavyArmour);
    csBottom.position.y = -0.77;
    const csLeft = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.42, 1.1), matNavyArmour);
    csLeft.position.x = -0.65;
    const csRight = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.42, 1.1), matNavyArmour);
    csRight.position.x = 0.65;
    const csCavity = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.4, 0.88), matDarkInterior);
    csCavity.position.z = -0.02;
    const csShelf = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.045, 0.8), matSteel);
    csShelf.position.set(0, 0.08, -0.02);
    const csDrawer = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.24, 0.74), matSteel);
    csDrawer.position.set(0, -0.48, 0.02);
    const csTrimRing = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.62, 0.03), matBrass);
    csTrimRing.position.z = 0.54;
    csShell.add(csBack, csTop, csBottom, csLeft, csRight, csCavity, csShelf, csDrawer, csTrimRing);

    const csDoorPivot = new THREE.Group();
    csDoorPivot.position.set(-0.62, 0, 0.58);
    const csDoorSlab = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.44, 0.1), matSteel);
    csDoorSlab.position.x = 0.62;
    const csDoorPlate = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.24, 0.03), matNavyArmour);
    csDoorPlate.position.set(0.62, 0, 0.055);
    const csDial = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 32), matBrass);
    csDial.rotation.x = Math.PI / 2;
    csDial.position.set(0.86, 0.1, 0.09);
    const csHandleGroup = new THREE.Group();
    csHandleGroup.position.set(0.32, 0.05, 0.1);
    const csHub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.07, 20), matBrass);
    csHub.rotation.x = Math.PI / 2;
    const csSpoke1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.045, 0.04), matChrome);
    const csSpoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.28, 0.04), matChrome);
    csHandleGroup.add(csHub, csSpoke1, csSpoke2);

    const csBolts = new THREE.Group();
    [-0.4, 0, 0.4].forEach((by) => {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.16, 16), matChrome);
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(1.25, by, -0.01);
      csBolts.add(bolt);
    });
    csDoorPivot.add(csDoorSlab, csDoorPlate, csDial, csHandleGroup, csBolts);
    cashSafeGroup.add(csShell, csDoorPivot);
    stage.add(cashSafeGroup);

    // 2. BANK LOCKER BANK MODEL
    const bankGroup = new THREE.Group();
    const bkFrame = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.72, 0.96), matNavyArmour);
    bkFrame.position.z = -0.06;
    const bkBacking = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.56, 0.08), matDarkInterior);
    bkBacking.position.z = 0.4;
    const bkLockers = new THREE.Group();
    let bkDoorLeaf: THREE.Group | null = null;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const cellX = (col - 1) * 0.44;
        const cellY = (1.5 - row) * 0.36;
        if (row === 1 && col === 1) {
          bkDoorLeaf = new THREE.Group();
          bkDoorLeaf.position.set(cellX - 0.19, cellY, 0.46);
          const leafMesh = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.31, 0.04), matChrome);
          leafMesh.position.x = 0.19;
          const keyKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.04, 14), matBrass);
          keyKnob.rotation.x = Math.PI / 2;
          keyKnob.position.set(0.3, 0, 0.025);
          bkDoorLeaf.add(leafMesh, keyKnob);
          bkLockers.add(bkDoorLeaf);
        } else {
          const tile = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.31, 0.04), matSteel);
          tile.position.set(cellX, cellY, 0.46);
          const lockDot = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.05, 12), matBrass);
          lockDot.rotation.x = Math.PI / 2;
          lockDot.position.set(cellX + 0.11, cellY, 0.475);
          bkLockers.add(tile, lockDot);
        }
      }
    }
    bankGroup.add(bkFrame, bkBacking, bkLockers);
    stage.add(bankGroup);

    // 3. STRONG ROOM VAULT DOOR MODEL
    const vaultGroup = new THREE.Group();
    const vdJamb = new THREE.Group();
    const vdTop = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.16, 0.56), matNavyArmour);
    vdTop.position.y = 0.86;
    const vdBottom = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.12, 0.56), matNavyArmour);
    vdBottom.position.y = -0.88;
    const vdLeft = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.62, 0.56), matNavyArmour);
    vdLeft.position.x = -0.75;
    const vdRight = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.62, 0.56), matNavyArmour);
    vdRight.position.x = 0.75;
    const vdThreshold = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.03, 0.62), matBrass);
    vdThreshold.position.y = -0.81;
    vdJamb.add(vdTop, vdBottom, vdLeft, vdRight, vdThreshold);

    const vdDoorPivot = new THREE.Group();
    vdDoorPivot.position.set(-0.64, 0, 0.24);
    const vdSlab = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.56, 0.16), matChrome);
    vdSlab.position.x = 0.64;
    const vdInlay = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.32, 0.03), matNavyArmour);
    vdInlay.position.set(0.64, 0, 0.09);
    const vdWheel = new THREE.Group();
    vdWheel.position.set(0.64, 0, 0.15);
    const vdRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.028, 14, 32), matBrass);
    const vdWheelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 20), matBrass);
    vdWheelCap.rotation.x = Math.PI / 2;
    const vdArm1 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.03, 0.03), matChrome);
    const vdArm2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.46, 0.03), matChrome);
    vdWheel.add(vdRing, vdWheelCap, vdArm1, vdArm2);
    const vdBolts = new THREE.Group();
    [-0.48, 0, 0.48].forEach((by) => {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.18, 16), matChrome);
      b.rotation.z = Math.PI / 2;
      b.position.set(1.32, by, 0);
      vdBolts.add(b);
    });
    vdDoorPivot.add(vdSlab, vdInlay, vdWheel, vdBolts);

    const vdGrillPivot = new THREE.Group();
    vdGrillPivot.position.set(0.64, 0, -0.18);
    [-0.45, -0.22, 0, 0.22, 0.45].forEach((gx) => {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 10), matSteel);
      bar.position.x = -0.64 + gx;
      vdGrillPivot.add(bar);
    });
    vaultGroup.add(vdJamb, vdDoorPivot, vdGrillPivot);
    stage.add(vaultGroup);

    // Interactive drag orbit + hover
    let dragActive = false;
    let lastX = 0;
    let targetYaw = -0.35;
    let targetPitch = 0.14;
    let currentYaw = targetYaw;
    let currentPitch = targetPitch;

    let currentDoor = 0;
    let currentGrill = 0;
    let currentHandle = 0;
    let currentBolts = 0;
    let currentDrawer = 0;
    let currentShellZ = 0;
    let currentDoorZ = 0;

    let lastTime = performance.now();
    let rafId = 0;
    let timerId = 0;
    let activeFrames = 90;

    const wake = (frames = 75) => {
      activeFrames = Math.max(activeFrames, frames);
      if (!rafId && !timerId) scheduleNext();
    };
    requestWakeRef.current = () => wake(90);

    const onPointerDown = (e: PointerEvent) => {
      dragActive = true;
      lastX = e.clientX;
      wake(120);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (dragActive) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        targetYaw += dx * 0.008;
        wake(90);
      } else {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
        targetYaw = -0.35 + nx * 0.45;
        targetPitch = 0.14 - ny * 0.2;
        wake(45);
      }
    };
    const onPointerUp = () => {
      dragActive = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const stepFrame = () => {
      rafId = 0;
      timerId = 0;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const s = stateRef.current;
      cashSafeGroup.visible = s.model === "cash-safe";
      bankGroup.visible = s.model === "bank-locker";
      vaultGroup.visible = s.model === "vault-door";

      const targets = computeVaultKinematics(s);
      const ease = 1 - Math.exp(-7 * dt);

      currentDoor += (targets.doorAngleRad - currentDoor) * ease;
      currentGrill += (targets.grillAngleRad - currentGrill) * ease;
      currentHandle += (targets.handleSpinRad - currentHandle) * ease;
      currentBolts += (targets.boltOffset - currentBolts) * ease;
      currentDrawer += (targets.drawerSlideZ - currentDrawer) * ease;
      currentShellZ += (targets.shellExplodeZ - currentShellZ) * ease;
      currentDoorZ += (targets.doorExplodeZ - currentDoorZ) * ease;

      currentYaw += (targetYaw - currentYaw) * ease;
      currentPitch += (targetPitch - currentPitch) * ease;

      stage.rotation.y =
        currentYaw + (prefersReduced || isSoftwareGl ? 0 : Math.sin(now * 0.0005) * 0.08);
      stage.rotation.x = currentPitch;

      // Apply Cash Safe kinematics
      csDoorPivot.rotation.y = currentDoor;
      csDoorPivot.position.z = 0.58 + currentDoorZ * 0.65;
      csHandleGroup.rotation.z = currentHandle;
      csBolts.position.x = currentBolts;
      csDrawer.position.z = 0.02 + currentDrawer;
      csShell.position.z = currentShellZ * 0.5;

      // Apply Bank Locker kinematics
      if (bkDoorLeaf) bkDoorLeaf.rotation.y = currentDoor;
      bkFrame.position.z = -0.06 + currentShellZ * 0.65;
      bkLockers.position.z = currentDoorZ * 0.55;

      // Apply Vault Door kinematics
      vdDoorPivot.rotation.y = currentDoor;
      vdDoorPivot.position.z = 0.24 + currentDoorZ * 0.65;
      vdWheel.rotation.z = currentHandle;
      vdBolts.position.x = currentBolts;
      vdGrillPivot.rotation.y = currentGrill;
      vdJamb.position.z = currentShellZ * 0.5;

      renderer.render(scene, camera);

      if (!prefersReduced) {
        if (!isSoftwareGl) {
          scheduleNext();
        } else if (activeFrames > 0) {
          activeFrames--;
          scheduleNext();
        }
      }
    };

    function scheduleNext() {
      if (isSoftwareGl) {
        timerId = window.setTimeout(() => {
          rafId = requestAnimationFrame(stepFrame);
        }, 40);
      } else {
        rafId = requestAnimationFrame(stepFrame);
      }
    }

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      wake(30);
    };
    window.addEventListener("resize", onResize);
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => onResize()) : null;
    resizeObserver?.observe(container);

    // Synchronous initial paint so 3D hardware appears immediately
    stepFrame();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (timerId) clearTimeout(timerId);
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      resizeObserver?.disconnect();
      shadowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative flex h-full w-full min-w-0 flex-col justify-between">
      <div
        ref={mountRef}
        data-testid="vault-canvas-stage"
        className="h-[300px] w-full min-w-0 cursor-grab overflow-hidden active:cursor-grabbing sm:h-[380px]"
        aria-label="Interactive 3D vault equipment stage"
      />

      <div className="relative z-20 flex flex-col gap-2.5 rounded-2xl border border-border bg-surface/95 p-3 shadow-lg">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select 3D security model">
          {MODEL_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setModel(opt.id)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                model === opt.id
                  ? "bg-navy-900 text-white dark:bg-accent dark:text-[#071124]"
                  : "border border-border bg-background text-muted hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setDoorOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                doorOpen
                  ? "bg-accent text-[#071124]"
                  : "border border-border bg-background text-foreground hover:border-accent"
              }`}
            >
              {doorOpen ? (
                <>
                  <LockOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Unlocked
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Unlock Door
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setExploded((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                exploded
                  ? "bg-navy-900 text-white dark:bg-steel-700"
                  : "border border-border bg-background text-foreground hover:border-accent"
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {exploded ? "Assemble" : "Explode"}
            </button>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
            <RotateCw className="h-3 w-3" aria-hidden="true" /> Drag 3D
          </span>
        </div>
      </div>
    </div>
  );
}
