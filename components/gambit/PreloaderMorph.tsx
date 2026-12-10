"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useSound } from "@/components/gambit/SoundEngine";

interface PreloaderMorphProps {
  onComplete: () => void;
}

const PARTICLE_VERT = /* glsl */ `
  attribute vec3 aMonogram;
  attribute vec3 aQueen;
  attribute float aSeed;
  uniform float uTime;
  uniform float uAssemble;
  uniform float uMorph;
  varying float vAlpha;

  void main() {
    vec3 target = mix(aMonogram, aQueen, uMorph);
    // Curl-like orbital drift before settling
    float scatter = (1.0 - uAssemble) * 3.4;
    vec3 swirl = vec3(
      sin(uTime * 1.9 + aSeed * 19.0) * scatter,
      cos(uTime * 1.5 + aSeed * 27.0) * scatter,
      sin(uTime * 1.3 + aSeed * 13.0) * scatter
    );

    vec3 pos = mix(target + swirl, target, uAssemble);
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = (2.1 + aSeed * 1.4) * (2.6 / max(0.8, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
    vAlpha = 0.35 + 0.65 * uAssemble;
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  uniform float uMorph;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    vec3 chrome = vec3(0.85, 0.87, 0.92);
    vec3 electric = vec3(0.17, 0.29, 1.0);
    vec3 col = mix(chrome, electric, uMorph * 0.42);
    gl_FragColor = vec4(col, vAlpha * smoothstep(0.5, 0.1, d));
  }
`;

function sampleCanvasPoints(drawFn: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, count: number): Float32Array {
  const size = 240;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  const out = new Float32Array(count * 3);
  if (!ctx) return out;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, size, size);
  drawFn(ctx, size, size);

  const img = ctx.getImageData(0, 0, size, size).data;
  const coords: [number, number][] = [];
  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const idx = (y * size + x) * 4;
      if (img[idx] > 80) {
        coords.push([(x / size - 0.5) * 3.2, (0.5 - y / size) * 3.2]);
      }
    }
  }

  for (let i = 0; i < count; i++) {
    const p = coords.length > 0 ? coords[i % coords.length] : [0, 0];
    out[i * 3] = p[0] + (Math.random() - 0.5) * 0.025;
    out[i * 3 + 1] = p[1] + (Math.random() - 0.5) * 0.025;
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.14;
  }
  return out;
}

/**
 * 00 SETUP Preloader:
 * GPU particles converge into "LS" monogram then morph into a Chess Queen silhouette.
 */
export function PreloaderMorph({ onComplete }: PreloaderMorphProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);
  const { soundOn, toggleSound } = useSound();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDone(true);
      onComplete();
      return;
    }

    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: "high-performance" });
    } catch {
      setDone(true);
      onComplete();
      return;
    }

    const count = 9000;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#08090C");
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 20);
    camera.position.z = 4.2;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    host.appendChild(renderer.domElement);

    const monogramPts = sampleCanvasPoints((ctx, w, h) => {
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 118px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("LS", w / 2, h / 2);
    }, count);

    const queenPts = sampleCanvasPoints((ctx, w, h) => {
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      // Stylized chess queen silhouette
      ctx.ellipse(w / 2, h * 0.82, 54, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w / 2 - 42, h * 0.8);
      ctx.quadraticCurveTo(w / 2 - 16, h * 0.54, w / 2 - 22, h * 0.34);
      ctx.lineTo(w / 2 + 22, h * 0.34);
      ctx.quadraticCurveTo(w / 2 + 16, h * 0.54, w / 2 + 42, h * 0.8);
      ctx.closePath();
      ctx.fill();
      // Crown spikes
      ctx.beginPath();
      ctx.moveTo(w / 2 - 28, h * 0.34);
      ctx.lineTo(w / 2 - 36, h * 0.2);
      ctx.lineTo(w / 2 - 14, h * 0.28);
      ctx.lineTo(w / 2, h * 0.15);
      ctx.lineTo(w / 2 + 14, h * 0.28);
      ctx.lineTo(w / 2 + 36, h * 0.2);
      ctx.lineTo(w / 2 + 28, h * 0.34);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.12, 8, 0, Math.PI * 2);
      ctx.fill();
    }, count);

    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) seeds[i] = Math.random();

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(monogramPts, 3));
    geometry.setAttribute("aMonogram", new THREE.BufferAttribute(monogramPts, 3));
    geometry.setAttribute("aQueen", new THREE.BufferAttribute(queenPts, 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

    const uniforms = {
      uTime: { value: 0 },
      uAssemble: { value: 0 },
      uMorph: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    const start = performance.now();
    const totalMs = 2400;
    let rafId = 0;
    let finished = false;

    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / totalMs);

      uniforms.uTime.value = elapsed * 0.001;
      uniforms.uAssemble.value = Math.min(1, p / 0.42);
      uniforms.uMorph.value = p < 0.45 ? 0 : Math.min(1, (p - 0.45) / 0.45);
      points.rotation.y = Math.sin(elapsed * 0.001) * 0.14;

      setPercent(Math.round(p * 100));
      renderer.render(scene, camera);

      if (p < 1 && !finished) {
        rafId = requestAnimationFrame(tick);
      } else if (!finished) {
        finished = true;
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      finished = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#08090C] p-6 sm:p-10"
        >
          <div ref={hostRef} className="pointer-events-none absolute inset-0" />

          <div className="relative z-10 flex items-center justify-between font-mono-tech text-[11px] tracking-[0.22em] text-[#8A8D93] uppercase">
            <span>00 // SETUP · PARTICLE MORPH</span>
            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-[10px] text-[#F2F2F2] hover:border-[#2B4BFF]"
            >
              {soundOn ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
              {soundOn ? "SOUND ON" : "SOUND OFF"}
            </button>
          </div>

          <div className="relative z-10 flex items-end justify-between">
            <div>
              <div className="font-mono-tech text-[10px] tracking-[0.24em] text-[#2B4BFF] uppercase">
                INITIALIZING THE GAMBIT
              </div>
              <div className="font-mono-tech mt-1 text-4xl font-semibold tracking-tight text-[#F2F2F2] sm:text-5xl">
                {String(percent).padStart(3, "0")}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDone(true);
                onComplete();
              }}
              className="font-mono-tech border border-white/20 bg-[#08090C]/80 px-4 py-2 text-[11px] tracking-[0.2em] text-[#D9DCE1] uppercase backdrop-blur-md hover:border-[#2B4BFF] hover:text-white"
            >
              SKIP INTRO →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
