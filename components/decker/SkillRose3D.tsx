"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Search, Sparkles } from "lucide-react";
import { ScatterItem } from "@/components/decker/ScatterItem";

const SKILL_PHRASES = [
  { text: "FRIDAY · Offline OS", cat: "AI & Voice", color: "#4660FF" },
  { text: "WardGuard · FHIR", cat: "Privacy AI", color: "#FF4D8D" },
  { text: "Next.js 16", cat: "Full-Stack", color: "#60A5FA" },
  { text: "Three.js · GLSL", cat: "3D WebGL", color: "#4660FF" },
  { text: "Ollama · 7B", cat: "Local LLM", color: "#FF5C9A" },
  { text: "whisper.cpp", cat: "Voice STT", color: "#818CF8" },
  { text: "Kokoro ONNX", cat: "Neural TTS", color: "#F472B6" },
  { text: "TypeScript", cat: "Full-Stack", color: "#3B82F6" },
  { text: "Shopify Liquid", cat: "D2C Commerce", color: "#34D399" },
  { text: "Java · Tomcat", cat: "Backend", color: "#FB7185" },
  { text: "MySQL · JDBC", cat: "Database", color: "#60A5FA" },
  { text: "PeerJS WebRTC", cat: "Multiplayer", color: "#818CF8" },
  { text: "Eclipse LLM", cat: "IDE Plugin", color: "#F472B6" },
  { text: "FileGuard SQL", cat: "Diagnostics", color: "#38BDF8" },
  { text: "APEX Core Tech", cat: "Production", color: "#4660FF" },
  { text: "PWIOI · 8.0 CGPA", cat: "B.Tech CSE", color: "#A78BFA" },
  { text: "Google Ambassador", cat: "Leadership", color: "#60A5FA" },
  { text: "Zod · Vitest", cat: "5,000+ Tests", color: "#34D399" },
  { text: "Verhoeff Guard", cat: "Zero-Leak", color: "#FB7185" },
  { text: "HMAC-SHA256", cat: "Security", color: "#F472B6" },
  { text: "CONTRACT OK", cat: "Yugaantar", color: "#34D399" },
  { text: "0% Cloud", cat: "Local-First", color: "#60A5FA" },
  { text: "60fps P2P", cat: "Skate Arena", color: "#818CF8" },
  { text: "React Fiber", cat: "3D Engine", color: "#4660FF" },
];

const ROSE_VERT = /* glsl */ `
  attribute vec4 aUvRect;
  attribute vec4 aScatterPosScale;
  attribute vec4 aBudPosAspect;
  attribute vec4 aBudRot;
  attribute vec4 aBloomPosLayer;
  attribute vec4 aBloomRot;
  attribute vec4 aColorId;
  attribute vec2 aTiming;

  uniform float uTime;
  uniform float uGather;
  uniform float uBloom;
  uniform float uHighlightId;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHighlight;

  float quintic(float t) {
    t = clamp(t, 0.0, 1.0);
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  }

  vec3 rotateByQuat(vec3 v, vec4 q) {
    vec3 t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
  }

  vec4 slerpQuat(vec4 q1, vec4 q2, float t) {
    float dotVal = dot(q1, q2);
    vec4 q2Adj = dotVal < 0.0 ? -q2 : q2;
    dotVal = abs(dotVal);
    if (dotVal > 0.9995) {
      return normalize(mix(q1, q2Adj, t));
    }
    float theta0 = acos(clamp(dotVal, -1.0, 1.0));
    float theta = theta0 * t;
    float sinTheta = sin(theta);
    float sinTheta0 = sin(theta0);
    float s0 = cos(theta) - dotVal * sinTheta / sinTheta0;
    float s1 = sinTheta / sinTheta0;
    return normalize(s0 * q1 + s1 * q2Adj);
  }

  void main() {
    float id = aColorId.w;
    float isMatch = uHighlightId < -0.5 ? 1.0 : (abs(id - uHighlightId) < 0.25 ? 1.0 : 0.14);
    vHighlight = uHighlightId >= -0.5 && abs(id - uHighlightId) < 0.25 ? 1.0 : 0.0;

    vUv = vec2(mix(aUvRect.x, aUvRect.z, uv.x), mix(aUvRect.y, aUvRect.w, uv.y));
    vColor = aColorId.rgb;

    float gatherT = quintic((uGather - aTiming.x * 0.65) / 0.35);
    float bloomT = quintic((uBloom - aTiming.y * 0.55) / 0.45);

    vec3 targetPos = mix(aBudPosAspect.xyz, aBloomPosLayer.xyz, bloomT);
    vec4 targetQuat = slerpQuat(aBudRot, aBloomRot, bloomT);

    // Orbital swirl during scatter -> gather transition (rose-of-117-languages mechanic)
    float swirlAngle = (1.0 - gatherT) * (1.8 + aTiming.x * 2.2);
    float cS = cos(swirlAngle);
    float sS = sin(swirlAngle);
    vec3 scatter = aScatterPosScale.xyz;
    vec3 swirledScatter = vec3(
      scatter.x * cS - scatter.z * sS,
      scatter.y + sin(uTime * 0.8 + aTiming.x * 6.28) * 0.15 * (1.0 - gatherT),
      scatter.x * sS + scatter.z * cS
    );

    vec3 centerPos = mix(swirledScatter, targetPos, gatherT);
    // Gentle living petal breath
    centerPos.y += sin(uTime * 1.4 + aBloomPosLayer.w * 4.0) * 0.025 * bloomT;

    float qScale = aScatterPosScale.w * (0.85 + 0.3 * vHighlight);
    vec3 localVert = vec3(position.x * aBudPosAspect.w * qScale, position.y * qScale, 0.0);
    vec3 worldOffset = rotateByQuat(localVert, targetQuat);

    vec4 mvPos = modelViewMatrix * vec4(centerPos + worldOffset, 1.0);
    gl_Position = projectionMatrix * mvPos;
    vAlpha = (0.35 + 0.65 * gatherT) * isMatch;
  }
`;

const ROSE_FRAG = /* glsl */ `
  uniform sampler2D uAtlas;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHighlight;

  void main() {
    vec4 tex = texture2D(uAtlas, vUv);
    if (tex.a < 0.12) discard;
    vec3 col = mix(vColor, vec3(1.0, 0.96, 1.0), vHighlight * 0.45);
    gl_FragColor = vec4(col, tex.a * vAlpha);
  }
`;

type PhaseMode = "scatter" | "bud" | "bloom" | "macro";

const CAMERA_PRESETS: Record<PhaseMode, { pos: [number, number, number]; target: [number, number, number]; gather: number; bloom: number }> = {
  scatter: { pos: [0.0, 1.4, 7.2], target: [0, 0.1, 0], gather: 0.05, bloom: 0.0 },
  bud: { pos: [2.2, 1.8, 4.6], target: [0, 0.05, 0], gather: 1.0, bloom: 0.05 },
  bloom: { pos: [2.35, 3.35, 4.8], target: [0, 0.15, 0], gather: 1.0, bloom: 1.0 },
  macro: { pos: [-0.4, 3.1, 1.45], target: [0.1, 0.45, 0.1], gather: 1.0, bloom: 1.0 },
};

/**
 * Inspired by RohitN22595/rose-of-117-languages:
 * Instanced 3D text-atlas blooming rose where every petal & leaf is built from
 * Lakshya's verified engineering skills, with custom GLSL slerp morph & OrbitControls.
 */
export function SkillRose3D() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<PhaseMode>("scatter");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number>(-1);
  const [reducedMotion, setReducedMotion] = useState(false);

  const phaseRef = useRef<PhaseMode>("scatter");
  const highlightRef = useRef<number>(-1);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    highlightRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const matchedSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SKILL_PHRASES.slice(0, 8);
    return SKILL_PHRASES.filter(
      (s) => s.text.toLowerCase().includes(q) || s.cat.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!query.trim()) {
      setSelectedId(-1);
      return;
    }
    const q = query.trim().toLowerCase();
    const idx = SKILL_PHRASES.findIndex(
      (s) => s.text.toLowerCase().includes(q) || s.cat.toLowerCase().includes(q)
    );
    setSelectedId(idx);
  }, [query]);

  useEffect(() => {
    if (reducedMotion) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#07080F");

    const rect = host.getBoundingClientRect();
    const W = Math.max(300, rect.width);
    const H = Math.max(380, rect.height);

    const camera = new THREE.PerspectiveCamera(42, W / H, 0.05, 60);
    camera.position.set(...CAMERA_PRESETS.scatter.pos);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 1.3;
    controls.maxDistance = 9.5;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.65;

    // 1. Build 2048x1024 glyph atlas
    const atlasCanvas = document.createElement("canvas");
    atlasCanvas.width = 2048;
    atlasCanvas.height = 1024;
    const actx = atlasCanvas.getContext("2d")!;
    actx.clearRect(0, 0, 2048, 1024);

    const cols = 4;
    const rows = 6;
    const cellW = 2048 / cols;
    const cellH = 1024 / rows;

    const uvRects: [number, number, number, number, number][] = [];
    actx.font = `600 44px "JetBrains Mono", monospace`;
    actx.textAlign = "center";
    actx.textBaseline = "middle";

    SKILL_PHRASES.forEach((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = col * cellW + cellW * 0.5;
      const cy = row * cellH + cellH * 0.5;

      actx.fillStyle = "#FFFFFF";
      actx.fillText(item.text, cx, cy);

      const u0 = (col * cellW + 8) / 2048;
      const u1 = ((col + 1) * cellW - 8) / 2048;
      const v0 = 1 - ((row + 1) * cellH - 8) / 1024;
      const v1 = 1 - (row * cellH + 8) / 1024;
      const aspect = Math.min(3.6, Math.max(1.8, actx.measureText(item.text).width / 48));
      uvRects.push([u0, v0, u1, v1, aspect]);
    });

    const atlasTex = new THREE.CanvasTexture(atlasCanvas);
    atlasTex.colorSpace = THREE.SRGBColorSpace;
    atlasTex.minFilter = THREE.LinearFilter;
    atlasTex.magFilter = THREE.LinearFilter;

    // 2. Build 1,500 instanced text quads arranged as phyllotaxis rose petals + stem
    const COUNT = 1500;
    const basePlane = new THREE.PlaneGeometry(1, 1);
    const instGeo = new THREE.InstancedBufferGeometry();
    instGeo.index = basePlane.index;
    instGeo.setAttribute("position", basePlane.getAttribute("position"));
    instGeo.setAttribute("uv", basePlane.getAttribute("uv"));
    instGeo.instanceCount = COUNT;

    const aUvRect = new Float32Array(COUNT * 4);
    const aScatterPosScale = new Float32Array(COUNT * 4);
    const aBudPosAspect = new Float32Array(COUNT * 4);
    const aBudRot = new Float32Array(COUNT * 4);
    const aBloomPosLayer = new Float32Array(COUNT * 4);
    const aBloomRot = new Float32Array(COUNT * 4);
    const aColorId = new Float32Array(COUNT * 4);
    const aTiming = new Float32Array(COUNT * 2);

    const dummyObj = new THREE.Object3D();
    const qBud = new THREE.Quaternion();
    const qBloom = new THREE.Quaternion();
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const tmpCol = new THREE.Color();

    for (let i = 0; i < COUNT; i++) {
      const phraseIdx = i % SKILL_PHRASES.length;
      const phrase = SKILL_PHRASES[phraseIdx];
      const [u0, v0, u1, v1, aspect] = uvRects[phraseIdx];

      aUvRect.set([u0, v0, u1, v1], i * 4);

      // Scatter cloud
      const sTheta = Math.random() * Math.PI * 2;
      const sPhi = Math.acos(2 * Math.random() - 1);
      const sR = 2.6 + Math.random() * 2.8;
      aScatterPosScale.set(
        [
          sR * Math.sin(sPhi) * Math.cos(sTheta),
          sR * Math.cos(sPhi) * 0.65,
          sR * Math.sin(sPhi) * Math.sin(sTheta),
          0.11 + Math.random() * 0.05,
        ],
        i * 4
      );

      const isStem = i < 240;
      if (isStem) {
        // Stem + arched sepal leaves
        const st = i / 240;
        const sy = -1.65 + st * 1.65;
        const sx = Math.sin(st * 3.1) * 0.14;
        const sz = Math.cos(st * 2.2) * 0.08;
        const leafOffset = i % 5 === 0 ? (i % 2 === 0 ? 0.55 : -0.55) * (1 - st * 0.4) : 0;

        aBudPosAspect.set([sx + leafOffset, sy, sz, aspect], i * 4);
        aBloomPosLayer.set([sx + leafOffset * 1.25, sy, sz, 0.1], i * 4);

        dummyObj.position.set(sx + leafOffset, sy, sz);
        dummyObj.lookAt(sx + leafOffset * 2, sy + 0.4, sz + 1.5);
        qBud.copy(dummyObj.quaternion);
        qBloom.copy(dummyObj.quaternion);
        tmpCol.set(i % 2 === 0 ? "#22C55E" : "#10B981");
      } else {
        // Phyllotaxis rose petals
        const pIdx = i - 240;
        const pNorm = pIdx / (COUNT - 240); // 0 inner -> 1 outer
        const angle = pIdx * goldenAngle;

        // Tightly wrapped bud position
        const budR = 0.12 + pNorm * 0.52;
        const budY = 0.15 + Math.sin(pNorm * Math.PI) * 0.52;
        const bx = Math.cos(angle) * budR;
        const bz = Math.sin(angle) * budR;
        aBudPosAspect.set([bx, budY, bz, aspect], i * 4);

        dummyObj.position.set(bx, budY, bz);
        dummyObj.lookAt(bx * 2.2, budY + 0.35, bz * 2.2);
        qBud.copy(dummyObj.quaternion);

        // Unfurled blooming rose petal cup
        const bloomR = 0.18 + Math.pow(pNorm, 0.72) * 1.85;
        const cupCurl = Math.sin(pNorm * Math.PI * 0.92) * 0.65 - pNorm * 0.18;
        const petalWave = Math.sin(angle * 5.0 + pNorm * 4.0) * 0.11 * pNorm;
        const fx = Math.cos(angle) * bloomR;
        const fz = Math.sin(angle) * bloomR;
        const fy = 0.1 + cupCurl + petalWave;
        aBloomPosLayer.set([fx, fy, fz, pNorm], i * 4);

        dummyObj.position.set(fx, fy, fz);
        dummyObj.lookAt(fx * 1.4, fy + 1.45 - pNorm * 0.6, fz * 1.4);
        qBloom.copy(dummyObj.quaternion);

        tmpCol.set(phrase.color);
      }

      aBudRot.set([qBud.x, qBud.y, qBud.z, qBud.w], i * 4);
      aBloomRot.set([qBloom.x, qBloom.y, qBloom.z, qBloom.w], i * 4);
      aColorId.set([tmpCol.r, tmpCol.g, tmpCol.b, phraseIdx], i * 4);
      aTiming.set([i / COUNT, isStem ? 0 : (i - 240) / (COUNT - 240)], i * 2);
    }

    instGeo.setAttribute("aUvRect", new THREE.InstancedBufferAttribute(aUvRect, 4));
    instGeo.setAttribute("aScatterPosScale", new THREE.InstancedBufferAttribute(aScatterPosScale, 4));
    instGeo.setAttribute("aBudPosAspect", new THREE.InstancedBufferAttribute(aBudPosAspect, 4));
    instGeo.setAttribute("aBudRot", new THREE.InstancedBufferAttribute(aBudRot, 4));
    instGeo.setAttribute("aBloomPosLayer", new THREE.InstancedBufferAttribute(aBloomPosLayer, 4));
    instGeo.setAttribute("aBloomRot", new THREE.InstancedBufferAttribute(aBloomRot, 4));
    instGeo.setAttribute("aColorId", new THREE.InstancedBufferAttribute(aColorId, 4));
    instGeo.setAttribute("aTiming", new THREE.InstancedBufferAttribute(aTiming, 2));

    const uniforms = {
      uAtlas: { value: atlasTex },
      uTime: { value: 0 },
      uGather: { value: 0.05 },
      uBloom: { value: 0.0 },
      uHighlightId: { value: -1.0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: ROSE_VERT,
      fragmentShader: ROSE_FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(instGeo, material);
    mesh.frustumCulled = false;
    scene.add(mesh);

    const onResize = () => {
      const r = host.getBoundingClientRect();
      if (!r.width || !r.height) return;
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
      renderer.setSize(r.width, r.height, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(host);

    let isVisible = true;
    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    io.observe(host);

    let userDragging = false;
    controls.addEventListener("start", () => {
      userDragging = true;
    });

    let lastPhase = phaseRef.current;
    let tweenCamera = false;
    const desiredCamPos = new THREE.Vector3(...CAMERA_PRESETS.scatter.pos);
    const desiredTarget = new THREE.Vector3(...CAMERA_PRESETS.scatter.target);

    let rafId = 0;
    let prev = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;

      const curPhase = phaseRef.current;
      if (curPhase !== lastPhase) {
        lastPhase = curPhase;
        userDragging = false;
        tweenCamera = true;
        desiredCamPos.set(...CAMERA_PRESETS[curPhase].pos);
        desiredTarget.set(...CAMERA_PRESETS[curPhase].target);
      }

      const preset = CAMERA_PRESETS[curPhase];
      uniforms.uTime.value += dt;
      uniforms.uGather.value += (preset.gather - uniforms.uGather.value) * 0.06;
      uniforms.uBloom.value += (preset.bloom - uniforms.uBloom.value) * 0.05;
      uniforms.uHighlightId.value = highlightRef.current;

      if (tweenCamera && !userDragging) {
        camera.position.lerp(desiredCamPos, 0.06);
        controls.target.lerp(desiredTarget, 0.06);
        if (camera.position.distanceTo(desiredCamPos) < 0.04) {
          tweenCamera = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      basePlane.dispose();
      instGeo.dispose();
      material.dispose();
      atlasTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  const activeSkill = selectedId >= 0 ? SKILL_PHRASES[selectedId] : null;

  return (
    <section
      id="rose-3d"
      className="scroll-mt-24 border-t border-[#E8E8E4] bg-transparent py-24 transition-colors duration-300 sm:py-32 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header */}
        <ScatterItem index={0} className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="kick-pill h-8 px-3.5 text-xs" style={{ ["--kr" as string]: "-2deg" }}>
              <Sparkles className="mr-1.5 h-3.5 w-3.5 text-[#1F3DFF]" />
              3D Stack Constellation
            </span>
            <h2 className="font-display mt-4 text-[clamp(38px,5.2vw,68px)] leading-[0.98] font-normal tracking-[-0.025em] text-[#141414] dark:text-[#F3F4F6]">
              1,500 stack quads, <em className="italic text-[#1F3DFF] dark:text-[#5B78FF]">blooming in 3D.</em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#63635E] dark:text-[#A1A6B3]">
            Built with a custom Three.js instanced glyph atlas and quaternion-slerp GLSL bloom shader.
            Drag to orbit 360°, zoom into petals, or search any skill to spotlight it.
          </p>
        </ScatterItem>

        {/* 3D Rose Canvas Card */}
        <ScatterItem index={1} className="mt-10 overflow-hidden rounded-[32px] border-2 border-[#141414] bg-[#07080F] shadow-[0_10px_0_#141414] dark:border-[#2B4BFF] dark:shadow-[0_10px_0_#2B4BFF]">
          {/* Top Phase & Search HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B0D18] px-5 py-3.5">
            {/* Phase Buttons */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "scatter", label: "01 Scatter" },
                  { id: "bud", label: "02 Bud" },
                  { id: "bloom", label: "03 Bloom" },
                  { id: "macro", label: "04 Macro Dive" },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPhase(p.id)}
                  className={`rounded-full px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase transition-colors ${
                    phase === p.id
                      ? "bg-[#1F3DFF] text-white"
                      : "border border-white/15 text-[#989CA8] hover:text-white"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#989CA8]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search skill (e.g. FRIDAY, Three.js)..."
                aria-label="Search skill in 3D rose"
                className="w-60 rounded-full border border-white/15 bg-white/5 py-1.5 pr-3 pl-8 font-mono-tech text-xs text-white placeholder-[#989CA8] focus:border-[#1F3DFF] focus:outline-none sm:w-68"
              />
            </div>
          </div>

          {/* WebGL Viewport */}
          <div className="relative h-[440px] w-full sm:h-[540px]">
            {!reducedMotion ? (
              <div ref={hostRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
            ) : (
              <div className="flex h-full items-center justify-center p-8 text-center font-mono-tech text-xs text-[#989CA8]">
                3D Instanced Rose (reduced-motion fallback active)
              </div>
            )}

            {/* Floating "NOW READING" Card */}
            <div className="pointer-events-none absolute bottom-4 left-4 z-10 rounded-2xl border border-white/15 bg-[#07080F]/85 px-4 py-3 backdrop-blur-md">
              <div className="font-mono-tech text-[10px] tracking-widest text-[#60A5FA] uppercase">
                {activeSkill ? `SPOTLIGHTING · ${activeSkill.cat}` : "ORBIT TO EXPLORE · 24 CORE SKILLS"}
              </div>
              <div className="font-display mt-0.5 text-2xl text-white">
                {activeSkill ? activeSkill.text : "Drag petals or tap a skill below"}
              </div>
            </div>
          </div>

          {/* Clickable Skill Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 bg-[#0B0D18] px-5 py-3.5">
            <button
              type="button"
              onClick={() => {
                setSelectedId(-1);
                setQuery("");
              }}
              className={`rounded-full px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase ${
                selectedId === -1
                  ? "bg-white text-[#141414]"
                  : "border border-white/15 text-[#989CA8] hover:text-white"
              }`}
            >
              All
            </button>
            {matchedSkills.map((sk) => {
              const id = SKILL_PHRASES.findIndex((x) => x.text === sk.text);
              const isSel = selectedId === id;
              return (
                <button
                  key={sk.text}
                  type="button"
                  onClick={() => setSelectedId(isSel ? -1 : id)}
                  className={`rounded-full px-3 py-1 font-mono-tech text-[10px] font-semibold transition-colors ${
                    isSel
                      ? "bg-[#1F3DFF] text-white"
                      : "border border-white/15 text-[#D9DCE1] hover:border-[#1F3DFF]"
                  }`}
                >
                  {sk.text}
                </button>
              );
            })}
          </div>
        </ScatterItem>
      </div>
    </section>
  );
}
