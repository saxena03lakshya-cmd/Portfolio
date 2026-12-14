"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

const CODE_CHARS = ".:-=+*#%@";

const FLOATING_GLYPHS = [
  { text: "5,000+ Vitest", x: "8%", y: "22%", rot: -8 },
  { text: "Ollama // 7B", x: "78%", y: "20%", rot: 6 },
  { text: "whisper.cpp", x: "11%", y: "52%", rot: 4 },
  { text: "PeerJS · WebRTC", x: "76%", y: "48%", rot: -5 },
  { text: "Next.js 16", x: "14%", y: "78%", rot: -6 },
  { text: "Three.js · GLSL", x: "74%", y: "76%", rot: 7 },
  { text: "Shopify Liquid", x: "24%", y: "34%", rot: 3 },
  { text: "CONTRACT OK", x: "66%", y: "32%", rot: -4 },
];

const PORTRAITS = [
  { id: "beach", src: "/images/portrait-beach.jpg", label: "Coast" },
  { id: "horizon", src: "/images/portrait-horizon.jpg", label: "Horizon" },
];

interface HeroStageProps {
  onScrollDown: () => void;
}

/**
 * deckerj.com-inspired Hero Stage:
 * - Portrait rendered in crisp pixelated mosaic + #1F3DFF accent pixel blocks
 * - On hover: cursor drives a pixel-dissolve & liquid-glass spotlight making the
 *   sharp optical portrait clearly visible inside the hovered region
 * - Tilted "Hi, I'm LS" speech sticker with tactile waving-hand SVG & formal arrow callout
 */
export function HeroStage({ onScrollDown }: HeroStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pixelCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.42, active: false, tx: 0.5, ty: 0.42 });

  const [portraitIdx, setPortraitIdx] = useState(0);
  const [lensPos, setLensPos] = useState({ x: 50, y: 42, active: false });
  const [fullReveal, setFullReveal] = useState(false);
  const [saidHi, setSaidHi] = useState(false);

  const portraitSrc = PORTRAITS[portraitIdx].src;

  useEffect(() => {
    const canvas = pixelCanvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    const img = new Image();
    img.src = portraitSrc;

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    const blockSize = 11;
    let pixels: Uint8ClampedArray | null = null;
    let rafId = 0;

    const samplePortrait = () => {
      const rect = stage.getBoundingClientRect();
      w = Math.max(260, Math.floor(rect.width));
      h = Math.max(360, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!img.complete || img.naturalWidth === 0) return;

      cols = Math.max(18, Math.floor(w / blockSize));
      rows = Math.max(24, Math.floor(h / blockSize));
      offscreen.width = cols;
      offscreen.height = rows;

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = cols / rows;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (imgRatio > boxRatio) {
        sw = img.naturalHeight * boxRatio;
        sx = (img.naturalWidth - sw) * 0.5;
      } else {
        sh = img.naturalWidth / boxRatio;
        sy = (img.naturalHeight - sh) * 0.25;
      }

      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      pixels = offCtx.getImageData(0, 0, cols, rows).data;
    };

    img.onload = samplePortrait;
    const ro = new ResizeObserver(samplePortrait);
    ro.observe(stage);

    let lastTick = 0;
    const drawLoop = (now: number) => {
      rafId = requestAnimationFrame(drawLoop);
      if (!pixels || !cols || !rows) return;
      if (now - lastTick < 32) return;
      lastTick = now;

      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.2;
      ptr.y += (ptr.ty - ptr.y) * 0.2;

      ctx.fillStyle = "#F5F5F3";
      ctx.fillRect(0, 0, w, h);

      const pCol = ptr.x * cols;
      const pRow = ptr.y * rows;
      const t = now * 0.002;

      ctx.font = `600 8px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 4;
          const R = pixels[i];
          const G = pixels[i + 1];
          const B = pixels[i + 2];
          const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;

          const dist = Math.hypot(c - pCol, r - pRow);
          const nearRing = ptr.active && dist >= 4.5 && dist <= 9.5;
          const x = c * blockSize;
          const y = r * blockSize;

          // Edge pixels around hover ring flicker in Electric Blue (#1F3DFF) + code glyphs
          if (nearRing && ((c * 7 + r * 11 + Math.floor(t * 4)) % 5 === 0)) {
            ctx.fillStyle = "#1F3DFF";
            ctx.fillRect(x + 0.5, y + 0.5, blockSize - 1.5, blockSize - 1.5);
            const ch = CODE_CHARS[Math.floor((1 - lum) * (CODE_CHARS.length - 1))];
            ctx.fillStyle = "#FFFFFF";
            ctx.fillText(ch, x + blockSize * 0.5, y + blockSize * 0.5);
          } else {
            // Crisp mosaic pixel tile with subtle 1px gap
            ctx.fillStyle = `rgb(${R},${G},${B})`;
            ctx.fillRect(x + 0.5, y + 0.5, blockSize - 1.2, blockSize - 1.2);
          }
        }
      }
    };

    rafId = requestAnimationFrame(drawLoop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [portraitSrc]);

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.min(0.95, Math.max(0.05, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(0.95, Math.max(0.05, (e.clientY - rect.top) / rect.height));
    pointerRef.current.tx = nx;
    pointerRef.current.ty = ny;
    pointerRef.current.active = true;
    setLensPos({ x: nx * 100, y: ny * 100, active: true });
  };

  const handleStageLeave = () => {
    pointerRef.current.active = false;
    setLensPos((p) => ({ ...p, active: false }));
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-white pt-24 pb-8 sm:pt-28"
    >
      {/* Floating radial-masked background code glyphs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          maskImage:
            "radial-gradient(ellipse 30% 42% at 50% 60%, transparent 45%, rgba(0,0,0,0.45) 75%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 30% 42% at 50% 60%, transparent 45%, rgba(0,0,0,0.45) 75%, #000 100%)",
        }}
      >
        {FLOATING_GLYPHS.map((g) => (
          <span
            key={g.text}
            style={{ left: g.x, top: g.y, transform: `rotate(${g.rot}deg)` }}
            className="font-mono-tech absolute text-xs font-medium text-[#C8C8C2]"
          >
            {g.text}
          </span>
        ))}
      </div>

      {/* Centered Display Headline */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <h1 className="font-display text-[clamp(44px,6.4vw,84px)] leading-[0.95] font-normal tracking-[-0.025em] text-[#141414]">
          I build <em className="italic text-[#1F3DFF]">AI systems</em>,
          <br />
          <span className="text-[#7A7A75]">
            ship code &amp; <em className="italic text-[#141414]">3D web</em>.
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#6B6B66] sm:text-base">
          Full-Stack Developer at <strong className="font-semibold text-[#141414]">APEX Fashion Lab</strong>{" "}
          · Offline AI &amp; WebGL Engineer, still hands-on.
        </p>
      </div>

      {/* Centered Portrait Stage: Pixelated Mosaic Base + Hover Sharp Reveal Spotlight */}
      <div className="relative z-10 mx-auto mt-6 flex w-full max-w-4xl flex-col items-center px-4">
        <div className="relative flex w-full items-center justify-center">
          {/* Interactive "Hi, I'm LS" Sticker with Waving Hand SVG */}
          <button
            type="button"
            onClick={() => setSaidHi((prev) => !prev)}
            style={{ ["--kr" as string]: "-6deg" }}
            className="kick-pill say absolute -top-3 left-3 z-30 cursor-pointer gap-2 text-sm sm:left-16 md:left-28"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
              <path
                d="M7 13V6.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V11m0-3.5a1.5 1.5 0 0 1 3 0V12m0-2a1.5 1.5 0 0 1 3 0v5.5a5.5 5.5 0 0 1-5.5 5.5h-1.2a5.5 5.5 0 0 1-4.8-2.8L4.5 13a1.5 1.5 0 0 1 2.6-1.5L7 13Z"
                fill="#FFD24C"
                stroke="#141414"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span>{saidHi ? "BLR · Open to UAE ✦" : "Hi, I'm LS"}</span>
          </button>

          {/* Handwritten Formal Name Callout */}
          <div className="pointer-events-none absolute top-8 right-2 z-30 hidden rotate-3 text-left sm:right-12 md:block lg:right-24">
            <div className="font-display text-2xl leading-tight text-[#141414]">
              Lakshya Saxena
              <span className="font-ui block text-xs font-medium text-[#7A7A75]">
                , if we&apos;re being formal
              </span>
            </div>
            <svg viewBox="0 0 108 44" className="mt-1 h-8 w-20 stroke-[#141414]" fill="none" strokeWidth="2.2">
              <path d="M98 6C82 26 48 34 8 24m0 0 10-7m9 7 8 9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Portrait Container */}
          <div
            ref={stageRef}
            onPointerMove={handleStageMove}
            onPointerLeave={handleStageLeave}
            className="group relative aspect-[1120/1520] w-[min(78vw,340px)] cursor-crosshair overflow-hidden rounded-[36px] border-2 border-[#141414] bg-[#F5F5F3] shadow-[0_14px_0_#141414,0_28px_60px_rgba(0,0,0,0.12)] sm:w-[360px]"
          >
            {/* Base Pixelated Portrait Canvas */}
            <canvas
              ref={pixelCanvasRef}
              aria-label="Pixelated portrait of Lakshya Saxena"
              className="absolute inset-0 h-full w-full"
            />

            {/* Sharp Optical Portrait Revealed on Hover (or Full Toggle) */}
            <div
              className="pointer-events-none absolute inset-0 transition-[clip-path,opacity] duration-200 ease-out"
              style={{
                opacity: fullReveal || lensPos.active ? 1 : 0,
                clipPath: fullReveal
                  ? "circle(120% at 50% 50%)"
                  : lensPos.active
                  ? `circle(92px at ${lensPos.x}% ${lensPos.y}%)`
                  : `circle(0px at ${lensPos.x}% ${lensPos.y}%)`,
              }}
            >
              <img
                src={portraitSrc}
                alt="Lakshya Saxena"
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Liquid Glass Hover Lens Ring */}
            {!fullReveal && lensPos.active && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#141414] bg-white/10 shadow-[inset_0_2px_10px_rgba(255,255,255,0.75),0_12px_30px_rgba(31,61,255,0.28)]"
                style={{
                  left: `${lensPos.x}%`,
                  top: `${lensPos.y}%`,
                  width: 184,
                  height: 184,
                }}
              >
                <div className="absolute inset-x-6 top-2 h-4 rounded-full bg-gradient-to-b from-white/65 to-transparent" />
              </div>
            )}

            {/* Top-left Mode Status Pill */}
            <span className="pointer-events-none absolute top-3 left-3 z-20 rounded-full border border-[#141414]/20 bg-white/85 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#141414] backdrop-blur-sm">
              {fullReveal ? "OPTICAL" : lensPos.active ? "REVEALING" : "PIXELATED · HOVER"}
            </span>

            {/* Bottom Controls: Toggle Full Reveal + Swap Photo */}
            <div className="absolute right-3 bottom-3 left-3 z-20 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setFullReveal((v) => !v)}
                className="keycap px-3 py-1 font-mono-tech text-[10px] font-bold text-[#141414] uppercase"
              >
                {fullReveal ? "Pixelate" : "Reveal"}
              </button>
              <button
                type="button"
                onClick={() => setPortraitIdx((i) => (i + 1) % PORTRAITS.length)}
                className="keycap keycap-dark px-3 py-1 font-mono-tech text-[10px] uppercase"
              >
                {PORTRAITS[portraitIdx].label} · Swap
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Prompt */}
      <div className="relative z-10 mt-6 flex flex-col items-center gap-1.5">
        <button
          type="button"
          onClick={onScrollDown}
          className="font-mono-tech inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-[#6B6B66] uppercase transition-colors hover:text-[#1F3DFF]"
        >
          <span>Hover pixelated portrait to reveal · Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
