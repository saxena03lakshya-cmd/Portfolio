"use client";

import { useEffect, useRef, useState } from "react";

const ASCII_RAMP = " .:-=+*#%@";

type RenderMode = "hybrid" | "ascii" | "optical";

interface AsciiDitherCanvasProps {
  imageSrc: string;
  alt: string;
  className?: string;
}

/**
 * Interactive ASCII & Dither Engine:
 * Samples portrait luminance into shifting ASCII glyphs (` .:-=+*#%@`)
 * and sharp #2B4BFF geometric pixel blocks reactive to cursor proximity and time.
 */
export function AsciiDitherCanvas({ imageSrc, alt, className = "" }: AsciiDitherCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<RenderMode>("hybrid");
  const [cursorInfo, setCursorInfo] = useState<{ x: number; y: number; lum: number }>({
    x: 0.5,
    y: 0.5,
    lum: 0.42,
  });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reducedMotion || mode === "optical") return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    let rafId = 0;
    let isVisible = true;
    let isLoaded = false;
    let imgData: ImageData | null = null;
    let cols = 0;
    let rows = 0;
    const cellW = 10;
    const cellH = 12;

    const pointer = { nx: 0.5, ny: 0.45, active: false, tx: 0.5, ty: 0.45 };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    const sampleImage = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(240, Math.floor(rect.width));
      const h = Math.max(300, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(20, Math.floor(w / cellW));
      rows = Math.max(24, Math.floor(h / cellH));

      if (!img.complete || img.naturalWidth === 0) return;

      offscreen.width = cols;
      offscreen.height = rows;

      // Cover-crop calculation matching object-cover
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
        sy = (img.naturalHeight - sh) * 0.35;
      }

      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      imgData = offCtx.getImageData(0, 0, cols, rows);
      isLoaded = true;
    };

    img.onload = sampleImage;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObs = new ResizeObserver(sampleImage);
    resizeObs.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointer.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let lastTick = 0;
    let lastHudUpdate = 0;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!isVisible || !isLoaded || !imgData) return;

      // Throttle canvas glyph pass to ~30fps for silky 60fps page scroll
      if (now - lastTick < 32) return;
      lastTick = now;

      pointer.nx += (pointer.tx - pointer.nx) * 0.18;
      pointer.ny += (pointer.ty - pointer.ny) * 0.18;

      const t = now * 0.0014;
      const w = cols * cellW;
      const h = rows * cellH;
      const data = imgData.data;

      ctx.fillStyle = "#08090C";
      ctx.fillRect(0, 0, w, h);

      // In hybrid mode, render low-opacity contrast-graded base photo underneath
      if (mode === "hybrid") {
        ctx.save();
        ctx.globalAlpha = 0.38;
        ctx.filter = "contrast(1.18) saturate(0.45)";
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const boxRatio = w / h;
        let sx = 0;
        let sy = 0;
        let sw = img.naturalWidth;
        let sh = img.naturalHeight;
        if (imgRatio > boxRatio) {
          sw = img.naturalHeight * boxRatio;
          sx = (img.naturalWidth - sw) * 0.5;
        } else {
          sh = img.naturalWidth / boxRatio;
          sy = (img.naturalHeight - sh) * 0.35;
        }
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
        ctx.restore();
      }

      ctx.font = `600 10px "JetBrains Mono", monospace`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      let hoveredLum = 0.4;
      const pCol = pointer.nx * cols;
      const pRow = pointer.ny * rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = (r * cols + c) * 4;
          const R = data[idx];
          const G = data[idx + 1];
          const B = data[idx + 2];
          const rawLum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;

          const dx = c - pCol;
          const dy = r - pRow;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 1.2) hoveredLum = rawLum;

          const wave = Math.sin(c * 0.24 + t * 1.9) * Math.cos(r * 0.21 - t * 1.3) * 0.08;
          // Ordered 2x2 Bayer-like dither threshold
          const bayer = (((c & 1) * 2 + (r & 1)) / 4 - 0.375) * 0.14;
          const cursorBoost = pointer.active ? Math.max(0, 1 - dist / 11) : Math.max(0, 1 - Math.hypot(c - cols * (0.5 + 0.18 * Math.sin(t * 0.6)), r - rows * 0.45) / 10);

          const lum = Math.min(1, Math.max(0, rawLum + wave + bayer));
          const x = c * cellW;
          const y = r * cellH;

          // Electric Cobalt rectangular mask blocks inside cursor influence or high-contrast ridges
          const blockTrigger =
            (cursorBoost > 0.38 && ((c + r + Math.floor(t * 6)) % 3 === 0 || rawLum > 0.52)) ||
            (cursorBoost > 0.18 && rawLum > 0.72 && (c * 7 + r * 13) % 11 === 0);

          if (blockTrigger) {
            ctx.fillStyle = cursorBoost > 0.6 ? "#2B4BFF" : "rgba(43, 75, 255, 0.72)";
            ctx.fillRect(x + 1, y + 1, cellW - 2, cellH - 2);
            ctx.fillStyle = "#F4F4F0";
            const charIndex = Math.min(
              ASCII_RAMP.length - 1,
              Math.floor((lum + cursorBoost * 0.25) * (ASCII_RAMP.length - 1))
            );
            ctx.fillText(ASCII_RAMP[charIndex], x + cellW * 0.5, y + cellH * 0.5);
          } else {
            const shiftedLum = Math.min(1, Math.max(0, lum + cursorBoost * 0.28));
            const charIndex = Math.min(
              ASCII_RAMP.length - 1,
              Math.floor(shiftedLum * (ASCII_RAMP.length - 1))
            );
            const glyph = ASCII_RAMP[charIndex];
            if (glyph !== " ") {
              const alpha = mode === "ascii" ? 0.28 + shiftedLum * 0.72 : 0.2 + shiftedLum * 0.62;
              ctx.fillStyle =
                cursorBoost > 0.25
                  ? `rgba(110, 155, 255, ${Math.min(1, alpha + 0.25).toFixed(2)})`
                  : `rgba(244, 244, 240, ${alpha.toFixed(2)})`;
              ctx.fillText(glyph, x + cellW * 0.5, y + cellH * 0.5);
            }
          }
        }
      }

      if (now - lastHudUpdate > 90) {
        lastHudUpdate = now;
        setCursorInfo({
          x: Number(pointer.nx.toFixed(2)),
          y: Number(pointer.ny.toFixed(2)),
          lum: Number(hoveredLum.toFixed(2)),
        });
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObs.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [imageSrc, mode, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`group relative overflow-hidden border border-white/15 bg-[#08090C] ${className}`}
    >
      {/* Fallback / Optical layer */}
      <img
        src={imageSrc}
        alt={alt}
        className={`h-full w-full object-cover object-center transition-opacity duration-500 ${
          mode === "optical" || reducedMotion ? "opacity-100 grayscale-[18%] contrast-110" : "opacity-0"
        }`}
      />

      {/* Interactive ASCII & Dither Canvas */}
      {!reducedMotion && mode !== "optical" && (
        <canvas
          ref={canvasRef}
          aria-label={alt}
          className="absolute inset-0 h-full w-full cursor-crosshair"
        />
      )}

      {/* Corner registration marks */}
      <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#2B4BFF]" />
      <span className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-[#2B4BFF]" />
      <span className="pointer-events-none absolute bottom-10 left-2 h-2.5 w-2.5 border-b border-l border-[#2B4BFF]" />
      <span className="pointer-events-none absolute bottom-10 right-2 h-2.5 w-2.5 border-b border-r border-[#2B4BFF]" />

      {/* Telemetry & Mode Switcher Strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-[#08090C]/90 px-3 py-2 backdrop-blur-md">
        <div className="font-mono-tech flex items-center gap-2 text-[10px] tracking-widest text-[#9A9AA6] uppercase">
          <span className="inline-block h-2 w-2 bg-[#2B4BFF]" />
          <span>
            LUM:{cursorInfo.lum.toFixed(2)} · XY({cursorInfo.x.toFixed(2)},{cursorInfo.y.toFixed(2)})
          </span>
        </div>

        <div className="flex items-center gap-1">
          {(["hybrid", "ascii", "optical"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`font-mono-tech px-2 py-0.5 text-[10px] tracking-wider uppercase transition-colors ${
                mode === m
                  ? "bg-[#2B4BFF] text-white"
                  : "border border-white/15 text-[#9A9AA6] hover:border-white/40 hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
