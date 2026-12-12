"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

const CODE_RAMP = " .:-=+*#%@";

const FLOATING_GLYPHS = [
  { text: "whisper.cpp", x: "8%", y: "22%", rot: -8 },
  { text: "27.35M+ views", x: "78%", y: "20%", rot: 6 },
  { text: "Ollama // 7B", x: "11%", y: "52%", rot: 4 },
  { text: "Suno AI · 20+ langs", x: "76%", y: "48%", rot: -5 },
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
 * - Floating radial-masked code glyphs
 * - Bricolage Grotesque headline (#141414 + #8c8c87)
 * - Portrait drawn in black-ink-on-white code characters with an interactive
 *   liquid-glass visor lens revealing the optical photograph underneath
 * - Tilted "Hi, I'm LS" speech sticker & formal handwritten arrow callout
 */
export function HeroStage({ onScrollDown }: HeroStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stippleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [portraitIdx, setPortraitIdx] = useState(0);
  const [lensPos, setLensPos] = useState({ x: 50, y: 42, active: false });
  const [saidHi, setSaidHi] = useState(false);

  const portraitSrc = PORTRAITS[portraitIdx].src;

  useEffect(() => {
    const canvas = stippleCanvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    const img = new Image();
    img.src = portraitSrc;

    const drawStipple = () => {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(260, Math.floor(rect.width));
      const h = Math.max(360, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!img.complete || img.naturalWidth === 0) return;

      const cellW = 7;
      const cellH = 9;
      const cols = Math.floor(w / cellW);
      const rows = Math.floor(h / cellH);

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
        sy = (img.naturalHeight - sh) * 0.28;
      }

      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const data = offCtx.getImageData(0, 0, cols, rows).data;

      ctx.fillStyle = "#F5F5F3";
      ctx.fillRect(0, 0, w, h);

      ctx.font = `600 8px "JetBrains Mono", monospace`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = (r * cols + c) * 4;
          const lum = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
          // Invert so darker regions get denser code glyphs on bright studio paper
          const darkness = 1 - lum;
          const charIdx = Math.min(
            CODE_RAMP.length - 1,
            Math.max(0, Math.floor(darkness * (CODE_RAMP.length - 1)))
          );
          const ch = CODE_RAMP[charIdx];
          if (ch !== " ") {
            ctx.fillStyle =
              darkness > 0.72 && (c + r) % 13 === 0
                ? "#1F3DFF"
                : `rgba(20, 20, 20, ${(0.25 + darkness * 0.75).toFixed(2)})`;
            ctx.fillText(ch, c * cellW + cellW * 0.5, r * cellH + cellH * 0.5);
          }
        }
      }
    };

    img.onload = drawStipple;
    const ro = new ResizeObserver(drawStipple);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [portraitSrc]);

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(92, Math.max(8, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(90, Math.max(10, ((e.clientY - rect.top) / rect.height) * 100));
    setLensPos({ x, y, active: true });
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
        <h1 className="font-display text-[clamp(36px,5.2vw,66px)] leading-[0.98] font-extrabold tracking-[-0.035em] text-[#141414]">
          I build AI systems,
          <br />
          <span className="text-[#8C8C87]">ship code &amp; scale sound.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#6B6B66] sm:text-base">
          Full-Stack Developer at <strong className="font-semibold text-[#141414]">APEX Fashion Lab</strong>{" "}
          · AI Audio Producer (<strong className="font-semibold text-[#141414]">27.35M+</strong> views), still hands-on.
        </p>
      </div>

      {/* Centered Portrait Stage with Stipple Code Canvas + Liquid Glass Lens */}
      <div className="relative z-10 mx-auto mt-6 flex w-full max-w-4xl flex-col items-center px-4">
        <div className="relative flex w-full items-center justify-center">
          {/* Interactive "Hi, I'm LS" Sticker */}
          <button
            type="button"
            onClick={() => setSaidHi((prev) => !prev)}
            style={{ ["--kr" as string]: "-6deg" }}
            className="kick-pill say absolute -top-3 left-3 z-30 cursor-pointer text-sm sm:left-16 md:left-28"
          >
            {saidHi ? "BLR · Open to UAE ✦" : "Hi, I'm LS"}
          </button>

          {/* Handwritten Formal Name Callout */}
          <div className="pointer-events-none absolute top-8 right-2 z-30 hidden rotate-3 text-left sm:right-12 md:block lg:right-24">
            <div className="font-display text-lg leading-tight font-bold text-[#141414]">
              Lakshya Saxena
              <span className="block text-xs font-medium text-[#8C8C87]">
                , if we&apos;re being formal
              </span>
            </div>
            <svg viewBox="0 0 108 44" className="mt-1 h-8 w-20 stroke-[#141414]" fill="none" strokeWidth="2.2">
              <path d="M98 6C82 26 48 34 8 24m0 0 10-7m-10 7 8 9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Portrait Container */}
          <div
            ref={stageRef}
            onPointerMove={handleStageMove}
            onPointerLeave={() => setLensPos((p) => ({ ...p, active: false }))}
            className="relative aspect-[1120/1520] w-[min(78vw,340px)] cursor-crosshair overflow-hidden rounded-[36px] border-2 border-[#141414] bg-[#F5F5F3] shadow-[0_14px_0_#141414,0_28px_60px_rgba(0,0,0,0.12)] sm:w-[360px]"
          >
            {/* Base ASCII / Code Stipple Portrait */}
            <canvas
              ref={stippleCanvasRef}
              aria-label="Portrait of Lakshya Saxena drawn in code characters"
              className="absolute inset-0 h-full w-full"
            />

            {/* Optical Photo Revealed Inside the Liquid Glass Lens */}
            <div
              className="pointer-events-none absolute inset-0 transition-[clip-path] duration-150"
              style={{
                clipPath: lensPos.active
                  ? `ellipse(86px 52px at ${lensPos.x}% ${lensPos.y}%)`
                  : `ellipse(72px 42px at 50% 40%)`,
              }}
            >
              <img
                src={portraitSrc}
                alt="Lakshya Saxena"
                className="h-full w-full scale-[1.03] object-cover object-top"
              />
            </div>

            {/* Liquid Glass Visor Lens Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#141414] bg-white/10 shadow-[inset_0_2px_8px_rgba(255,255,255,0.75),0_10px_28px_rgba(31,61,255,0.22)] transition-all duration-150"
              style={{
                left: `${lensPos.active ? lensPos.x : 50}%`,
                top: `${lensPos.active ? lensPos.y : 40}%`,
                width: lensPos.active ? 174 : 146,
                height: lensPos.active ? 104 : 84,
              }}
            >
              <div className="absolute inset-x-4 top-1.5 h-3 rounded-full bg-gradient-to-b from-white/75 to-transparent" />
            </div>

            {/* Portrait Switch Pill at Bottom */}
            <button
              type="button"
              onClick={() => setPortraitIdx((i) => (i + 1) % PORTRAITS.length)}
              className="keycap keycap-dark absolute right-3 bottom-3 z-20 px-3 py-1 font-mono-tech text-[10px] tracking-wider uppercase"
            >
              {PORTRAITS[portraitIdx].label} · Swap
            </button>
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
          <span>Move cursor over portrait · Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
