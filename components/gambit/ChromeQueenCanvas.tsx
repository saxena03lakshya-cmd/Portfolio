"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * Shared procedural Chrome Chess Queen geometry (Lathe body + 8 crown spires + finial orb).
 */
export function QueenModel({
  scale = 1,
  pointerFollow = true,
  faceFront = false,
}: {
  scale?: number;
  pointerFollow?: boolean;
  faceFront?: boolean;
}) {
  const groupRef = useRef<THREE.Group | null>(null);

  const { latheGeo, spireGeo, orbGeo, collarGeo, material } = useMemo(() => {
    // Classic Staunton-inspired Queen silhouette profile
    const points = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.62, 0.0),
      new THREE.Vector2(0.64, 0.1),
      new THREE.Vector2(0.56, 0.16),
      new THREE.Vector2(0.54, 0.24),
      new THREE.Vector2(0.42, 0.36),
      new THREE.Vector2(0.32, 0.65),
      new THREE.Vector2(0.24, 1.05),
      new THREE.Vector2(0.2, 1.42),
      new THREE.Vector2(0.29, 1.5),
      new THREE.Vector2(0.21, 1.56),
      new THREE.Vector2(0.34, 1.88),
      new THREE.Vector2(0.38, 1.98),
      new THREE.Vector2(0.26, 2.02),
      new THREE.Vector2(0.18, 2.08),
      new THREE.Vector2(0.0, 2.1),
    ];

    const lathe = new THREE.LatheGeometry(points, 48);
    lathe.computeVertexNormals();

    const spire = new THREE.ConeGeometry(0.055, 0.22, 12);
    const orb = new THREE.SphereGeometry(0.095, 24, 24);
    const collar = new THREE.TorusGeometry(0.28, 0.032, 16, 48);

    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#D9DCE1"),
      metalness: 0.96,
      roughness: 0.09,
      iridescence: 0.72,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [120, 480],
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.65,
    });

    return {
      latheGeo: lathe,
      spireGeo: spire,
      orbGeo: orb,
      collarGeo: collar,
      material: mat,
    };
  }, []);

  useEffect(() => {
    return () => {
      latheGeo.dispose();
      spireGeo.dispose();
      orbGeo.dispose();
      collarGeo.dispose();
      material.dispose();
    };
  }, [latheGeo, spireGeo, orbGeo, collarGeo, material]);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    if (faceFront) {
      g.rotation.y += (0 - g.rotation.y) * 0.08;
      g.rotation.x += (0.06 - g.rotation.x) * 0.08;
      return;
    }
    g.rotation.y += delta * 0.34;
    if (pointerFollow) {
      const tx = state.pointer.y * 0.16;
      const tz = -state.pointer.x * 0.14;
      g.rotation.x += (tx - g.rotation.x) * 0.06;
      g.rotation.z += (tz - g.rotation.z) * 0.06;
    }
  });

  const crownAngles = useMemo(
    () => Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2),
    []
  );

  return (
    <group ref={groupRef} scale={scale} position={[0, -1.05, 0]}>
      <mesh geometry={latheGeo} material={material} castShadow receiveShadow />
      <mesh
        geometry={collarGeo}
        material={material}
        position={[0, 1.5, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <mesh geometry={orbGeo} material={material} position={[0, 2.2, 0]} />
      {crownAngles.map((ang) => (
        <mesh
          key={ang}
          geometry={spireGeo}
          material={material}
          position={[Math.cos(ang) * 0.3, 2.04, Math.sin(ang) * 0.3]}
          rotation={[Math.sin(ang) * 0.22, 0, -Math.cos(ang) * 0.22]}
        />
      ))}
    </group>
  );
}

interface ChromeQueenCanvasProps {
  faceFront?: boolean;
  className?: string;
}

/**
 * Hero & Endgame 3D Chrome Chess Queen with studio HDRI Lightformers + electric rim light.
 * Automatically degrades to a crisp static SVG chrome render on mobile (<768px) or reduced motion.
 */
export function ChromeQueenCanvas({ faceFront = false, className = "" }: ChromeQueenCanvasProps) {
  const [useStatic, setUseStatic] = useState(false);

  useEffect(() => {
    const check = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mobile = window.innerWidth < 768;
      setUseStatic(reduced || mobile);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (useStatic) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 240 340" className="h-full max-h-[420px] w-auto drop-shadow-[0_0_45px_rgba(43,75,255,0.28)]">
          <defs>
            <linearGradient id="chromeQueenGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F2F2F2" />
              <stop offset="45%" stopColor="#8A8D93" />
              <stop offset="75%" stopColor="#D9DCE1" />
              <stop offset="100%" stopColor="#2B4BFF" />
            </linearGradient>
          </defs>
          <circle cx="120" cy="40" r="11" fill="url(#chromeQueenGrad)" />
          <path
            d="M84 96 L72 68 L98 84 L120 56 L142 84 L168 68 L156 96 Z"
            fill="url(#chromeQueenGrad)"
          />
          <path
            d="M90 96 C96 146 98 205 68 272 L172 272 C142 205 144 146 150 96 Z"
            fill="url(#chromeQueenGrad)"
          />
          <rect x="52" y="274" width="136" height="22" rx="11" fill="url(#chromeQueenGrad)" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} data-cursor="STIR">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.35, 4.3], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.25} />
        <spotLight position={[4, 6, 4]} intensity={55} angle={0.4} penumbra={0.8} color="#F2F2F2" />
        <pointLight position={[-3.5, 2.2, -2.5]} intensity={28} color="#2B4BFF" />
        <pointLight position={[3, -1.5, -2]} intensity={14} color="#D9DCE1" />

        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={3.5}
            position={[0, 4, 2]}
            scale={[6, 2, 1]}
            color="#FFFFFF"
          />
          <Lightformer
            form="rect"
            intensity={4.5}
            position={[-4, 1, -1]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[5, 2, 1]}
            color="#2B4BFF"
          />
          <Lightformer
            form="ring"
            intensity={2.2}
            position={[3.5, 2, 1]}
            scale={3}
            color="#D9DCE1"
          />
        </Environment>

        <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.28}>
          <QueenModel scale={1.08} faceFront={faceFront} />
        </Float>
      </Canvas>
    </div>
  );
}
