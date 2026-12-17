"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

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

/**
 * Interactive 3D Floating Studio Totem for the Hero stage (Left).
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
        <Canvas dpr={[1, 1.5]} camera={{ position: [2.1, 1.75, 2.8], fov: 38 }} gl={{ alpha: true, antialias: true }}>
          <StudioLights />
          <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.07} />
          <Float speed={2} rotationIntensity={0.25} floatIntensity={0.4}>
            <SculptedTotem boost={boost} />
          </Float>
        </Canvas>
      </div>
      <span className="font-mono-tech absolute bottom-2 rounded-full border border-[#141414]/15 bg-white px-2.5 py-0.5 text-[9px] font-semibold text-[#141414] uppercase dark:border-white/15 dark:bg-[#1E2333] dark:text-white">
        {boost ? "ORBIT · BOOST ON" : "DRAG 3D · CLICK"}
      </span>
    </div>
  );
}

const SHAPE_MODES = ["GYRO RINGS", "CRYSTAL", "KEYCAP STACK"] as const;

function MorphingGyroMesh({ mode }: { mode: number }) {
  const gRef = useRef<THREE.Group | null>(null);
  const r1 = useRef<THREE.Mesh | null>(null);
  const r2 = useRef<THREE.Mesh | null>(null);

  useFrame((state, delta) => {
    if (gRef.current) {
      gRef.current.rotation.y += delta * 0.55;
      gRef.current.rotation.x += (state.pointer.y * 0.35 - gRef.current.rotation.x) * 0.08;
    }
    if (r1.current) r1.current.rotation.x += delta * 1.1;
    if (r2.current) r2.current.rotation.z -= delta * 0.9;
  });

  return (
    <group ref={gRef}>
      {mode === 0 && (
        <>
          <mesh ref={r1}>
            <torusGeometry args={[0.92, 0.08, 20, 64]} />
            <meshPhysicalMaterial color="#1F3DFF" metalness={0.5} roughness={0.12} clearcoat={1} />
          </mesh>
          <mesh ref={r2} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[0.66, 0.07, 20, 64]} />
            <meshPhysicalMaterial color="#D9DCE1" metalness={0.95} roughness={0.08} iridescence={0.7} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.28, 24, 24]} />
            <meshPhysicalMaterial color="#141414" metalness={0.8} roughness={0.15} clearcoat={1} />
          </mesh>
        </>
      )}

      {mode === 1 && (
        <>
          <mesh>
            <icosahedronGeometry args={[0.82, 0]} />
            <meshPhysicalMaterial
              color="#1F3DFF"
              metalness={0.35}
              roughness={0.08}
              clearcoat={1}
              iridescence={0.9}
            />
          </mesh>
          <mesh scale={1.18}>
            <icosahedronGeometry args={[0.82, 0]} />
            <meshBasicMaterial color="#8C8C87" wireframe transparent opacity={0.45} />
          </mesh>
        </>
      )}

      {mode === 2 && (
        <group position={[0, -0.1, 0]}>
          <RoundedBox args={[1.15, 0.36, 1.15]} radius={0.1} smoothness={3} position={[0, -0.35, 0]}>
            <meshPhysicalMaterial color="#141414" metalness={0.6} roughness={0.2} clearcoat={1} />
          </RoundedBox>
          <RoundedBox args={[0.92, 0.36, 0.92]} radius={0.1} smoothness={3} position={[0, 0.05, 0]}>
            <meshPhysicalMaterial color="#1F3DFF" metalness={0.45} roughness={0.12} clearcoat={1} />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.34, 0.66]} radius={0.1} smoothness={3} position={[0, 0.44, 0]}>
            <meshPhysicalMaterial color="#D9DCE1" metalness={0.92} roughness={0.08} />
          </RoundedBox>
        </group>
      )}
    </group>
  );
}

/**
 * Interactive 3D Shape Switcher for the Hero stage (Right).
 */
export function Hero3DShapeSwitcher() {
  const [mode, setMode] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduced) return null;

  return (
    <div
      onClick={() => setMode((m) => (m + 1) % SHAPE_MODES.length)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setMode((m) => (m + 1) % SHAPE_MODES.length);
        }
      }}
      title="Click to cycle 3D object"
      className="group relative flex h-44 w-44 cursor-pointer flex-col items-center justify-center rounded-[28px] border-2 border-[#141414] bg-[#F5F5F3]/90 shadow-[0_6px_0_#141414] backdrop-blur-sm transition-transform hover:-translate-y-1 dark:border-[#2B4BFF] dark:bg-[#131620]/90 dark:shadow-[0_6px_0_#2B4BFF]"
    >
      <div className="h-36 w-36">
        <Canvas dpr={[1, 1.5]} camera={{ position: [-1.95, 1.65, 2.7], fov: 38 }} gl={{ alpha: true, antialias: true }}>
          <StudioLights />
          <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.07} />
          <Float speed={2.1} rotationIntensity={0.25} floatIntensity={0.35}>
            <MorphingGyroMesh mode={mode} />
          </Float>
        </Canvas>
      </div>
      <span className="font-mono-tech absolute bottom-2 rounded-full border border-[#141414]/15 bg-white px-2.5 py-0.5 text-[9px] font-semibold text-[#141414] uppercase dark:border-white/15 dark:bg-[#1E2333] dark:text-white">
        {SHAPE_MODES[mode]}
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
      <div className="flex h-36 w-full items-center justify-center rounded-2xl border border-[#E8E8E4] bg-[#F5F5F3] font-mono-tech text-xs text-[#1F3DFF] dark:border-white/10 dark:bg-[#141824]">
        3D WEBGL OBJECT ({wireframe ? "WIREFRAME" : "SHADER"})
      </div>
    );
  }

  return (
    <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-[#E8E8E4] bg-[#FAFAF9] dark:border-white/10 dark:bg-[#141824]">
      <Canvas dpr={[1, 1.5]} camera={{ position: [1.85, 1.5, 2.7], fov: 38 }} gl={{ alpha: true, antialias: true }}>
        <StudioLights />
        <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} />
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

const BAR_HEIGHTS = [0.7, 1.15, 1.55, 2.05];

function GrowthPillarsScene({
  activeIdx,
  onSelect,
}: {
  activeIdx: number;
  onSelect: (idx: number) => void;
}) {
  const groupRef = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (state.pointer.x * 0.22 - groupRef.current.rotation.y) * 0.06;
  });

  return (
    <group ref={groupRef} position={[0, -0.85, 0]}>
      {BAR_HEIGHTS.map((h, idx) => {
        const isActive = idx === activeIdx;
        const x = (idx - 1.5) * 1.05;
        return (
          <group key={idx} position={[x, h * 0.5, 0]}>
            <RoundedBox
              args={[0.68, h, 0.68]}
              radius={0.12}
              smoothness={3}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(idx);
              }}
            >
              <meshPhysicalMaterial
                color={isActive ? "#1F3DFF" : "#D9DCE1"}
                emissive={isActive ? "#1F3DFF" : "#000000"}
                emissiveIntensity={isActive ? 0.3 : 0}
                metalness={isActive ? 0.45 : 0.75}
                roughness={0.14}
                clearcoat={1}
              />
            </RoundedBox>
          </group>
        );
      })}
    </group>
  );
}

/**
 * Interactive 3D Extruded Pillar Chart for GrowthSection:
 * Clicking any 3D pillar selects that growth stage.
 */
export function Growth3DBars({
  activeIdx,
  onSelect,
}: {
  activeIdx: number;
  onSelect: (idx: number) => void;
}) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduced) return null;

  return (
    <div className="relative h-56 w-full cursor-grab overflow-hidden rounded-2xl border border-[#E8E8E4] bg-[#FAFAF9] active:cursor-grabbing dark:border-white/10 dark:bg-[#0D1018]">
      <Canvas dpr={[1, 1.5]} camera={{ position: [2.2, 2.1, 3.85], fov: 38 }} gl={{ alpha: true, antialias: true }}>
        <StudioLights />
        <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.07} minPolarAngle={0.4} maxPolarAngle={1.45} />
        <GrowthPillarsScene activeIdx={activeIdx} onSelect={onSelect} />
      </Canvas>
      <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-[#141414]/15 bg-white/85 px-2.5 py-0.5 font-mono-tech text-[9px] font-semibold text-[#141414] uppercase backdrop-blur-sm dark:border-white/15 dark:bg-[#171B26]/85 dark:text-white">
        3D ORBIT PILLARS · DRAG OR CLICK BAR
      </span>
    </div>
  );
}

/**
 * Interactive 3D Hardware/Orbital Stage inside WorkShowcase Drawer.
 */
export function Work3DHologram({ tabIndex }: { tabIndex: number }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduced) return null;

  return (
    <div className="relative h-40 w-full cursor-grab overflow-hidden rounded-2xl border-2 border-[#141414] bg-[#F5F5F3] active:cursor-grabbing dark:border-[#2B4BFF] dark:bg-[#131620]">
      <Canvas dpr={[1, 1.5]} camera={{ position: [1.9, 1.55, 2.55], fov: 38 }} gl={{ alpha: true, antialias: true }}>
        <StudioLights />
        <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} />
        <Float speed={2} rotationIntensity={0.25} floatIntensity={0.35}>
          <MorphingGyroMesh mode={tabIndex % 3} />
        </Float>
      </Canvas>
      <span className="pointer-events-none absolute right-3 bottom-2 font-mono-tech text-[9px] font-semibold text-[#6B6B66] uppercase dark:text-[#989CA8]">
        3D VIEW {tabIndex + 1} / 3
      </span>
    </div>
  );
}

/**
 * Interactive 3D Floating Chrome & Glass Ring for ContactFooter.
 */
export function Footer3DRing() {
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
      title="Click to boost 3D ring"
      className="h-32 w-32 cursor-pointer"
    >
      <Canvas dpr={[1, 1.5]} camera={{ position: [1.85, 1.55, 2.6], fov: 38 }} gl={{ alpha: true, antialias: true }}>
        <StudioLights />
        <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} />
        <Float speed={1.9} rotationIntensity={0.35} floatIntensity={0.4}>
          <SculptedTotem boost={boost} />
        </Float>
      </Canvas>
    </div>
  );
}

function CrystalMesh() {
  const ref = useRef<THREE.Mesh | null>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 1.3;
    ref.current.rotation.x += delta * 0.45;
  });
  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[0.92, 0]} />
      <meshPhysicalMaterial
        color="#1F3DFF"
        metalness={0.5}
        roughness={0.08}
        clearcoat={1}
        iridescence={0.9}
      />
    </mesh>
  );
}

/**
 * Tiny live spinning 3D crystal badge inside StickyPillNav.
 */
export function Nav3DCrystal() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduced) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1F3DFF] font-mono-tech text-[11px] font-bold text-white">
        LS
      </span>
    );
  }

  return (
    <span className="inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-[#1F3DFF]/10">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 2.7], fov: 36 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 4, 4]} intensity={2.2} color="#FFFFFF" />
        <CrystalMesh />
      </Canvas>
    </span>
  );
}
