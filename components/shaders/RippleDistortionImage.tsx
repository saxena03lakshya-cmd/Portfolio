"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const RIPPLE_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const RIPPLE_FRAGMENT = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec2 uPointer;
  uniform float uStrength;
  uniform float uTime;
  uniform float uAspect;
  uniform float uTexAspect;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv, float boxAspect, float texAspect) {
    vec2 ratio = vec2(
      min(boxAspect / texAspect, 1.0),
      min(texAspect / boxAspect, 1.0)
    );
    return vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
      uv.y * ratio.y + (1.0 - ratio.y) * 0.5
    );
  }

  void main() {
    vec2 uv = coverUv(vUv, uAspect, uTexAspect);
    vec2 diff = vUv - uPointer;
    diff.x *= uAspect;
    float dist = length(diff);

    float wave = sin(dist * 28.0 - uTime * 6.5) * exp(-dist * 5.2);
    vec2 dir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
    vec2 offset = dir * wave * uStrength * 0.028;

    // Subtle chromatic dispersion along the ripple crest
    float r = texture2D(uTexture, uv + offset * 1.35).r;
    float g = texture2D(uTexture, uv + offset).g;
    float b = texture2D(uTexture, uv + offset * 0.65).b;

    vec3 col = vec3(r, g, b);
    // Slight editorial contrast tint
    col = mix(col, col * vec3(0.95, 0.98, 1.06), uStrength * 0.25);

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface RippleDistortionImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Fluid pointer-trail ripple distortion shader on project imagery.
 * Disposes Three.js renderer, geometry, material, and texture cleanly on unmount.
 */
export function RippleDistortionImage({ src, alt, className = "" }: RippleDistortionImageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: false, antialias: false, powerPreference: "high-performance" });
    } catch {
      setFallbackMode(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);

    const uniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uStrength: { value: 0.0 },
      uTime: { value: 0.0 },
      uAspect: { value: 1.0 },
      uTexAspect: { value: 0.75 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: RIPPLE_VERTEX,
      fragmentShader: RIPPLE_FRAGMENT,
      uniforms,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    let loadedTexture: THREE.Texture | null = null;
    let disposed = false;

    loader.load(
      src,
      (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        loadedTexture = tex;
        uniforms.uTexture.value = tex;
        const img = tex.image as HTMLImageElement | undefined;
        if (img && img.width && img.height) {
          uniforms.uTexAspect.value = img.width / img.height;
        }
      },
      undefined,
      () => setFallbackMode(true)
    );

    const resize = () => {
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      renderer.setSize(rect.width, rect.height, false);
      uniforms.uAspect.value = rect.width / rect.height;
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    let isVisible = true;
    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    io.observe(host);

    let targetStrength = 0;
    const targetPointer = new THREE.Vector2(0.5, 0.5);

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetPointer.x = (e.clientX - rect.left) / rect.width;
      targetPointer.y = 1 - (e.clientY - rect.top) / rect.height;
      targetStrength = 1.0;
    };

    const onPointerLeave = () => {
      targetStrength = 0.0;
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let rafId = 0;
    let prev = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || !loadedTexture) return;
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;

      uniforms.uTime.value += dt;
      uniforms.uPointer.value.lerp(targetPointer, 0.14);
      uniforms.uStrength.value += (targetStrength - uniforms.uStrength.value) * 0.1;
      targetStrength *= 0.96;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      geometry.dispose();
      material.dispose();
      loadedTexture?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [src]);

  return (
    <div ref={hostRef} className={`relative overflow-hidden bg-[#101014] ${className}`}>
      {fallbackMode && (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      )}
    </div>
  );
}
