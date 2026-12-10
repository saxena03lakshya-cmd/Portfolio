"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const AURORA_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const AURORA_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec3 uAccent;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 ptr = (uPointer - 0.5) * 0.35;

    float q = fbm(uv * 2.2 + vec2(uTime * 0.14, -uTime * 0.11) + ptr);
    float r = fbm(uv * 3.1 + q * 1.4 + vec2(-uTime * 0.18, uTime * 0.12));

    vec3 obsidian = vec3(0.031, 0.031, 0.039);
    vec3 deepBlue = vec3(0.03, 0.12, 0.38);
    vec3 cobalt = uAccent;
    vec3 ice = vec3(0.45, 0.68, 1.0);

    vec3 col = mix(obsidian, deepBlue, smoothstep(0.18, 0.72, q));
    col = mix(col, cobalt, smoothstep(0.42, 0.88, r) * 0.85);
    col += ice * pow(smoothstep(0.68, 0.98, r), 2.0) * 0.45;

    // Subtle scanline & grain texture
    float scan = sin(uv.y * 180.0) * 0.015;
    col += scan;

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface AuroraPlaneProps {
  accentHue: [number, number, number];
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function AuroraPlane({ accentHue, pointerRef }: AuroraPlaneProps) {
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(2, 2), []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uAccent: { value: new THREE.Color(accentHue[0], accentHue[1], accentHue[2]) },
    }),
    []
  );

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uAccent.value.setRGB(
        accentHue[0],
        accentHue[1],
        accentHue[2]
      );
    }
  }, [accentHue]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      materialRef.current?.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    const mat = materialRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value += Math.min(delta, 0.05);
    mat.uniforms.uPointer.value.lerp(
      new THREE.Vector2(pointerRef.current.x, pointerRef.current.y),
      0.08
    );
  });

  return (
    <mesh geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={AURORA_VERTEX}
        fragmentShader={AURORA_FRAGMENT}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

interface AuroraScreenShaderProps {
  accentHue?: [number, number, number];
  className?: string;
}

/**
 * Custom React Three Fiber GLSL Aurora Mesh background for Studio Hardware Mockups.
 * Automatically disposes GPU resources and falls back gracefully on reduced motion.
 */
export function AuroraScreenShader({
  accentHue = [0.0, 0.27, 1.0],
  className = "",
}: AuroraScreenShaderProps) {
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reducedMotion) {
    return (
      <div
        className={`h-full w-full bg-gradient-to-br from-[#08080A] via-[#0B1E5B] to-[#0044FF]/70 ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative h-full w-full ${className}`}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = (e.clientX - rect.left) / rect.width;
        pointerRef.current.y = 1 - (e.clientY - rect.top) / rect.height;
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        orthographic
        camera={{ left: -1, right: 1, top: 1, bottom: -1, near: 0.1, far: 10, position: [0, 0, 1] }}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
      >
        <AuroraPlane accentHue={accentHue} pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
