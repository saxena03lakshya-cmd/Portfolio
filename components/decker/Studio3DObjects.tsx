"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function SculptedTotem({ wireframe = false, boost = false }: { wireframe?: boolean; boost?: boolean }) {
  const groupRef = useRef<THREE.Group | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);

  const coreGeo = useMemo(() => new THREE.TorusKnotGeometry(0.62, 0.21, 140, 24), []);
  const ringGeo = useMemo(() => new THREE.TorusGeometry(1.18, 0.045, 20, 72), []);

  const coreMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#1F3DFF"),
        metalness: 0.45,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        iridescence: 0.9,
        iridescenceIOR: 1.4,
        wireframe,
      }),
    [wireframe]
  );

  const chromeMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#D9DCE1"),
        metalness: 0.95,
        roughness: 0.08,
        clearcoat: 1.0,
        iridescence: 0.6,
      }),
    []
  );

  useEffect(() => {
    return () => {
      coreGeo.dispose();
      ringGeo.dispose();
      coreMat.dispose();
      chromeMat.dispose();
    };
  }, [coreGeo, ringGeo, coreMat, chromeMat]);

  useFrame((state, delta) => {
    const g = groupRef.current;
    const r = ringRef.current;
    if (g) {
      const speed = boost ? 1.8 : 0.48;
      g.rotation.y += delta * speed;
      g.rotation.x += (state.pointer.y * 0.35 - g.rotation.x) * 0.08;
      g.rotation.z += (-state.pointer.x * 0.25 - g.rotation.z) * 0.08;
    }
    if (r) {
      r.rotation.x += delta * 0.65;
      r.rotation.z -= delta * 0.35;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={coreGeo} material={coreMat} />
      <mesh ref={ringRef} geometry={ringGeo} material={chromeMat} rotation={[0.6, 0.4, 0]} />
    </group>
  );
}

function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#FFFFFF" />
      <pointLight position={[-4, -2, 3]} intensity={14} color="#1F3DFF" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3.2} position={[0, 4, 2]} scale={[6, 2, 1]} color="#FFFFFF" />
        <Lightformer form="rect" intensity={4} position={[-4, 1, -1]} scale={[4, 2, 1]} color="#1F3DFF" />
        <Lightformer form="ring" intensity={2.5} position={[3, -2, 1]} scale={3} color="#D9DCE1" />
      </Environment>
    </>
  );
}

/**
 * Interactive 3D Floating Studio Totem for the Hero stage.
 */
export function Hero3DTotem() {
  const [boost, setBoost] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduced) return null;

  return (
    <div
      onClick={() => setBoost((b) => !b)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setBoost((b) => !b);
        }
      }}
      title="Click to boost 3D spin"
      className="group relative flex h-44 w-44 cursor-pointer flex-col items-center justify-center rounded-[28px] border-2 border-[#141414] bg-[#F5F5F3]/90 shadow-[0_6px_0_#141414] backdrop-blur-sm transition-transform hover:-translate-y-1 dark:border-[#2B4BFF] dark:bg-[#131620]/90 dark:shadow-[0_6px_0_#2B4BFF]"
    >
      <div className="h-36 w-36">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.3], fov: 40 }} gl={{ alpha: true, antialias: true }}>
          <StudioLights />
          <Float speed={2} rotationIntensity={0.25} floatIntensity={0.4}>
            <SculptedTotem boost={boost} />
          </Float>
        </Canvas>
      </div>
      <span className="font-mono-tech absolute bottom-2 rounded-full border border-[#141414]/15 bg-white px-2.5 py-0.5 text-[9px] font-semibold text-[#141414] uppercase dark:border-white/15 dark:bg-[#1E2333] dark:text-white">
        {boost ? "3D BOOST: ON" : "3D · CLICK ME"}
      </span>
    </div>
  );
}

/**
 * Interactive 3D Viewport inside AiCraftBento Card 02 (Three.js & GLSL).
 */
export function Craft3DViewport({ wireframe }: { wireframe: boolean }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduced) {
    return (
      <div className="flex h-36 w-full items-center justify-center rounded-2xl border border-[#E8E8E4] bg-[#F5F5F3] font-mono-tech text-xs text-[#1F3DFF]">
        3D WEBGL OBJECT ({wireframe ? "WIREFRAME" : "SHADER"})
      </div>
    );
  }

  return (
    <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-[#E8E8E4] bg-[#FAFAF9] dark:border-white/10 dark:bg-[#141824]">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.2], fov: 38 }} gl={{ alpha: true, antialias: true }}>
        <StudioLights />
        <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.35}>
          <SculptedTotem wireframe={wireframe} />
        </Float>
      </Canvas>
    </div>
  );
}

function SpinningKeycapMesh() {
  const ref = useRef<THREE.Mesh | null>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.9;
    ref.current.rotation.x = Math.sin(performance.now() * 0.0012) * 0.25;
  });

  return (
    <RoundedBox ref={ref} args={[1.25, 1.25, 1.25]} radius={0.22} smoothness={4}>
      <meshPhysicalMaterial
        color="#1F3DFF"
        metalness={0.35}
        roughness={0.12}
        clearcoat={1}
        iridescence={0.65}
      />
    </RoundedBox>
  );
}

/**
 * Compact spinning 3D keycap cube emblem for ProcessStage heading.
 */
export function Process3DCube() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduced) return null;

  return (
    <span className="inline-block h-14 w-14 align-middle sm:h-16 sm:w-16">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.1], fov: 36 }} gl={{ alpha: true, antialias: true }}>
        <StudioLights />
        <SpinningKeycapMesh />
      </Canvas>
    </span>
  );
}
