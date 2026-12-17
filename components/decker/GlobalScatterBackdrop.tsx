"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "@/components/decker/ThemeProvider";

const SCATTER_WORDS = [
  { text: "FRIDAY · Offline OS", color: "#4660FF" },
  { text: "WardGuard · FHIR", color: "#FF4D8D" },
  { text: "Next.js 16", color: "#60A5FA" },
  { text: "Three.js · GLSL", color: "#4660FF" },
  { text: "Ollama · 7B", color: "#FF5C9A" },
  { text: "whisper.cpp", color: "#818CF8" },
  { text: "Kokoro ONNX", color: "#F472B6" },
  { text: "TypeScript", color: "#3B82F6" },
  { text: "Shopify Liquid", color: "#34D399" },
  { text: "Java · Tomcat", color: "#FB7185" },
  { text: "MySQL · JDBC", color: "#60A5FA" },
  { text: "PeerJS WebRTC", color: "#818CF8" },
  { text: "CONTRACT OK", color: "#34D399" },
  { text: "0% Cloud", color: "#60A5FA" },
  { text: "60fps P2P", color: "#818CF8" },
  { text: "APEX Core Tech", color: "#4660FF" },
];

const VERT = /* glsl */ `
  attribute vec4 aUvRect;
  attribute vec4 aPosScale;
  attribute vec4 aQuat;
  attribute vec4 aColorSeed;

  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;

  vec3 rotateByQuat(vec3 v, vec4 q) {
    vec3 t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
  }

  void main() {
    vUv = vec2(mix(aUvRect.x, aUvRect.z, uv.x), mix(aUvRect.y, aUvRect.w, uv.y));
    vColor = aColorSeed.rgb;
    float seed = aColorSeed.w;

    vec3 pos = aPosScale.xyz;
    // Gentle 3D orbital drift + vertical scroll parallax
    pos.x += sin(uTime * 0.28 + seed * 12.0) * 0.35 + uPointer.x * 0.45;
    pos.y += cos(uTime * 0.22 + seed * 9.0) * 0.28 + uScroll * 4.2 - uPointer.y * 0.35;
    pos.y = mod(pos.y + 9.0, 18.0) - 9.0;

    vec3 localVert = vec3(position.x * 2.4 * aPosScale.w, position.y * aPosScale.w, 0.0);
    vec3 worldOffset = rotateByQuat(localVert, aQuat);

    vec4 mvPos = modelViewMatrix * vec4(pos + worldOffset, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float depthFade = smoothstep(-24.0, -4.0, mvPos.z);
    vAlpha = (0.16 + 0.34 * seed) * depthFade;
  }
`;

const FRAG = /* glsl */ `
  uniform sampler2D uAtlas;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uAtlas, vUv);
    if (tex.a < 0.1) discard;
    gl_FragColor = vec4(vColor, tex.a * vAlpha);
  }
`;

/**
 * Full-viewport fixed 3D scattered word constellation backdrop
 * inspired by the 01 SCATTER space field in rose-of-117-languages.
 */
export function GlobalScatterBackdrop() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 60);
    camera.position.set(0, 0, 10);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    // Build glyph atlas
    const atlas = document.createElement("canvas");
    atlas.width = 1024;
    atlas.height = 1024;
    const ctx = atlas.getContext("2d")!;
    ctx.font = `600 40px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const cols = 2;
    const rows = 8;
    const cw = 1024 / cols;
    const ch = 1024 / rows;
    const rects: [number, number, number, number][] = [];

    SCATTER_WORDS.forEach((w, idx) => {
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(w.text, c * cw + cw * 0.5, r * ch + ch * 0.5);
      rects.push([
        (c * cw + 6) / 1024,
        1 - ((r + 1) * ch - 6) / 1024,
        ((c + 1) * cw - 6) / 1024,
        1 - (r * ch + 6) / 1024,
      ]);
    });

    const tex = new THREE.CanvasTexture(atlas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;

    const COUNT = 650;
    const plane = new THREE.PlaneGeometry(1, 1);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = plane.index;
    geo.setAttribute("position", plane.getAttribute("position"));
    geo.setAttribute("uv", plane.getAttribute("uv"));
    geo.instanceCount = COUNT;

    const aUvRect = new Float32Array(COUNT * 4);
    const aPosScale = new Float32Array(COUNT * 4);
    const aQuat = new Float32Array(COUNT * 4);
    const aColorSeed = new Float32Array(COUNT * 4);

    const euler = new THREE.Euler();
    const q = new THREE.Quaternion();
    const col = new THREE.Color();

    for (let i = 0; i < COUNT; i++) {
      const wIdx = i % SCATTER_WORDS.length;
      aUvRect.set(rects[wIdx], i * 4);
      aPosScale.set(
        [
          (Math.random() - 0.5) * 22,
          (Math.random() - 0.5) * 18,
          -14 + Math.random() * 14,
          0.22 + Math.random() * 0.24,
        ],
        i * 4
      );
      euler.set(
        (Math.random() - 0.5) * 0.55,
        (Math.random() - 0.5) * 0.75,
        (Math.random() - 0.5) * 0.45
      );
      q.setFromEuler(euler);
      aQuat.set([q.x, q.y, q.z, q.w], i * 4);
      col.set(SCATTER_WORDS[wIdx].color);
      aColorSeed.set([col.r, col.g, col.b, 0.3 + Math.random() * 0.7], i * 4);
    }

    geo.setAttribute("aUvRect", new THREE.InstancedBufferAttribute(aUvRect, 4));
    geo.setAttribute("aPosScale", new THREE.InstancedBufferAttribute(aPosScale, 4));
    geo.setAttribute("aQuat", new THREE.InstancedBufferAttribute(aQuat, 4));
    geo.setAttribute("aColorSeed", new THREE.InstancedBufferAttribute(aColorSeed, 4));

    const uniforms = {
      uAtlas: { value: tex },
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    scene.add(mesh);

    const targetPtr = new THREE.Vector2(0, 0);
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight, false);
    };
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      uniforms.uScroll.value = window.scrollY / max;
    };
    const onMove = (e: PointerEvent) => {
      targetPtr.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPtr.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });

    let rafId = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      uniforms.uTime.value += dt;
      uniforms.uPointer.value.lerp(targetPtr, 0.05);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      plane.dispose();
      geo.dispose();
      mat.dispose();
      tex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ${
        theme === "dark" ? "opacity-90" : "opacity-25"
      }`}
    />
  );
}
