"use client";

import { useEffect, useRef, useState } from "react";

const CODE_CHARS = ".:-=+*#%@";

interface PixelPortraitProps {
  src: string;
  alt: string;
  blockSize?: number;
  fullReveal?: boolean;
  className?: string;
  showBadge?: boolean;
  children?: React.ReactNode;
}

/**
 * Renders an image in crisp quantized pixel blocks with subtle 1.5px grid lines
 * and Electric Blue (#1F3DFF) edge pixel glints. On hover, a liquid-glass
 * spotlight reveals the sharp optical photograph underneath.
 */
export function PixelPortrait({
  src,
  alt,
  blockSize = 16,
  fullReveal = false,
  className = "",
  showBadge = true,
  children,
}: PixelPortraitProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ptrRef = useRef({ x: 0.5, y: 0.42, active: false, tx: 0.5, ty: 0.42 });
  const [lens, setLens] = useState({ x: 50, y: 42, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    const img = new Image();
    img.src = src;

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let pixels: Uint8ClampedArray | null = null;
    let rafId = 0;

    const sample = () => {
      const rect = host.getBoundingClientRect();
      w = Math.max(180, Math.floor(rect.width));
      h = Math.max(180, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!img.complete || img.naturalWidth === 0) return;

      cols = Math.max(12, Math.floor(w / blockSize));
      rows = Math.max(14, Math.floor(h / blockSize));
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
        sy = (img.naturalHeight - sh) * 0.24;
      }

      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      pixels = offCtx.getImageData(0, 0, cols, rows).data;
    };

    img.onload = sample;
    const ro = new ResizeObserver(sample);
    ro.observe(host);

    let lastTick = 0;
    const drawLoop = (now: number) => {
      rafId = requestAnimationFrame(drawLoop);
      if (!pixels || !cols || !rows) return;
      if (now - lastTick < 32) return;
      lastTick = now;

      const ptr = ptrRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.22;
      ptr.y += (ptr.ty - ptr.y) * 0.22;

      ctx.fillStyle = document.documentElement.classList.contains("dark") ? "#111520" : "#EAEAE6";
      ctx.fillRect(0, 0, w, h);

      const pCol = ptr.x * cols;
      const pRow = ptr.y * rows;
      const t = now * 0.0022;
      const radiusBlocks = 96 / blockSize;

      ctx.font = `600 ${Math.max(8, Math.floor(blockSize * 0.56))}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 4;
          // Quantize RGB slightly for crisp retro-mosaic pixel character
          const R = Math.round(pixels[i] / 24) * 24;
          const G = Math.round(pixels[i + 1] / 24) * 24;
          const B = Math.round(pixels[i + 2] / 24) * 24;
          const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;

          const dist = Math.hypot(c - pCol, r - pRow);
          const nearRing = ptr.active && dist >= radiusBlocks * 0.72 && dist <= radiusBlocks * 1.42;

          const x = c * blockSize;
          const y = r * blockSize;

          if (nearRing && ((c * 7 + r * 13 + Math.floor(t * 4)) % 4 === 0)) {
            ctx.fillStyle = "#1F3DFF";
            ctx.fillRect(x + 0.75, y + 0.75, blockSize - 1.5, blockSize - 1.5);
            const ch = CODE_CHARS[Math.floor((1 - lum) * (CODE_CHARS.length - 1))];
            ctx.fillStyle = "#FFFFFF";
            ctx.fillText(ch, x + blockSize * 0.5, y + blockSize * 0.5);
          } else {
            ctx.fillStyle = `rgb(${R},${G},${B})`;
            ctx.fillRect(x + 0.75, y + 0.75, blockSize - 1.5, blockSize - 1.5);
          }
        }
      }
    };

    rafId = requestAnimationFrame(drawLoop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [src, blockSize]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.min(0.95, Math.max(0.05, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(0.95, Math.max(0.05, (e.clientY - rect.top) / rect.height));
    ptrRef.current.tx = nx;
    ptrRef.current.ty = ny;
    ptrRef.current.active = true;
    setLens({ x: nx * 100, y: ny * 100, active: true });
  };

  const handleLeave = () => {
    ptrRef.current.active = false;
    setLens((p) => ({ ...p, active: false }));
  };

  return (
    <div
      ref={hostRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative cursor-crosshair overflow-hidden bg-[#F5F5F3] ${className}`}
    >
      <canvas ref={canvasRef} aria-label={alt} className="absolute inset-0 h-full w-full" />

      {/* Optical Photo Revealed on Hover */}
      <div
        className="pointer-events-none absolute inset-0 transition-[clip-path,opacity] duration-200 ease-out"
        style={{
          opacity: fullReveal || lens.active ? 1 : 0,
          clipPath: fullReveal
            ? "circle(130% at 50% 50%)"
            : lens.active
            ? `circle(98px at ${lens.x}% ${lens.y}%)`
            : `circle(0px at ${lens.x}% ${lens.y}%)`,
        }}
      >
        <img src={src} alt={alt} className="h-full w-full object-cover object-top" />
      </div>

      {/* Liquid Glass Hover Lens Ring */}
      {!fullReveal && lens.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#141414] bg-white/10 shadow-[inset_0_2px_10px_rgba(255,255,255,0.75),0_12px_30px_rgba(31,61,255,0.28)]"
          style={{
            left: `${lens.x}%`,
            top: `${lens.y}%`,
            width: 196,
            height: 196,
          }}
        >
          <div className="absolute inset-x-6 top-2 h-4 rounded-full bg-gradient-to-b from-white/65 to-transparent" />
        </div>
      )}

      {showBadge && (
        <span className="pointer-events-none absolute top-3 left-3 z-20 rounded-full border border-[#141414]/20 bg-white/85 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#141414] backdrop-blur-sm">
          {fullReveal ? "OPTICAL" : lens.active ? "DE-PIXELATING" : `PIXEL ${blockSize}PX · HOVER`}
        </span>
      )}

      {children}
    </div>
  );
}
