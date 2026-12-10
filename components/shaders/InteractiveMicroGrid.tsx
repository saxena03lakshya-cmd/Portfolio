"use client";

import { useEffect, useRef } from "react";

interface InteractiveMicroGridProps {
  /** Tracks scroll velocity (px/frame) to pulse grid brightness subtly */
  velocityRef?: React.MutableRefObject<number>;
}

/**
 * Lightweight 60fps 2D Canvas micro-dot grid that subtly illuminates
 * dots in Electric Cobalt (#0044FF) near the pointer without layout thrash.
 */
export function InteractiveMicroGrid({ velocityRef }: InteractiveMicroGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -1000, y: -1000, tx: -1000, ty: -1000 };
    const spacing = 28;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };

    const onPointerLeave = () => {
      pointer.tx = -1000;
      pointer.ty = -1000;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let lastFrame = 0;
    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      // Throttle to ~30fps when pointer is idle for battery efficiency
      const isIdle = pointer.tx < 0 && Math.abs(pointer.x - pointer.tx) < 1;
      if (isIdle && now - lastFrame < 120) return;
      lastFrame = now;

      pointer.x += (pointer.tx - pointer.x) * 0.16;
      pointer.y += (pointer.ty - pointer.y) * 0.16;

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const radius = 165;
      const velBoost = Math.min(Math.abs(velocityRef?.current ?? 0) * 0.015, 0.2);

      // Base subtle dots
      ctx.fillStyle = `rgba(244, 244, 240, ${0.11 + velBoost * 0.25})`;
      for (let r = 0; r <= rows; r++) {
        const y = r * spacing;
        for (let c = 0; c <= cols; c++) {
          const x = c * spacing;
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radius * radius) {
            const falloff = 1 - Math.sqrt(distSq) / radius;
            ctx.fillStyle = `rgba(0, 68, 255, ${(0.22 + falloff * 0.72).toFixed(3)})`;
            const size = 1.2 + falloff * 2.1;
            ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
            ctx.fillStyle = `rgba(244, 244, 240, ${0.11 + velBoost * 0.25})`;
          } else {
            ctx.fillRect(x - 0.6, y - 0.6, 1.2, 1.2);
          }
        }
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [velocityRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
    />
  );
}
