"use client";

import React, { useRef, useState } from "react";

interface Tilt3DCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
}

/**
 * Pointer-driven 3D perspective card tilt with subtle specular sheen.
 */
export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 5.5,
  style,
  ...rest
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * maxTilt * 2;
    const rx = (0.5 - py) * maxTilt * 2;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100, active: true });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        ...style,
        transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(
          2
        )}deg) translateY(${tilt.active ? -4 : 0}px)`,
        transition: tilt.active
          ? "transform 120ms ease-out, box-shadow 200ms ease"
          : "transform 420ms cubic-bezier(0.2,0.8,0.2,1), box-shadow 250ms ease",
      }}
      className={`relative ${className}`}
      {...rest}
    >
      {tilt.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(31,61,255,0.11), transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
