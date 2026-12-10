"use client";

import dynamic from "next/dynamic";
import { ProjectCaseStudy } from "@/data/portfolio";

const AuroraScreenShader = dynamic(
  () => import("@/components/shaders/AuroraScreenShader").then((m) => m.AuroraScreenShader),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-gradient-to-br from-[#08080A] via-[#0B1E5B] to-[#0044FF]/60" />
    ),
  }
);

interface HardwareMockupProps {
  project: ProjectCaseStudy;
  cadMode?: boolean;
  onInspect: () => void;
}

/**
 * Minimalist Studio Hardware Mockup resting on a sculptural dark-chrome/matte pedestal,
 * with live GLSL Aurora Mesh inside the screen and CAD wireframe-to-render switch.
 */
export function HardwareMockup({ project, cadMode = false, onInspect }: HardwareMockupProps) {
  const isMobile = project.deviceType === "mobile";

  return (
    <div className="relative flex flex-col items-center justify-end pt-4">
      {/* Device Chassis */}
      <div
        onClick={onInspect}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onInspect();
          }
        }}
        className={`group relative cursor-pointer border transition-all duration-500 ${
          isMobile ? "w-[240px] rounded-[24px] p-2.5" : "w-full rounded-[14px] p-2.5"
        } ${
          cadMode
            ? "border-[#0044FF]/70 bg-[#08080A] shadow-[0_0_40px_rgba(0,68,255,0.2)]"
            : "border-white/15 bg-gradient-to-b from-[#1c1c23] via-[#111116] to-[#0b0b0f] shadow-[0_28px_70px_rgba(0,0,0,0.75)] hover:border-[#0044FF]/65"
        }`}
      >
        {/* Top Hardware Bezel Micro-Camera / Notch */}
        <div className="mb-2 flex items-center justify-between px-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#0044FF]" />
          </div>
          <span className="font-mono-tech text-[9px] tracking-[0.2em] text-[#9A9AA6] uppercase">
            {project.indexCode} {project.deviceType.toUpperCase()}
          </span>
        </div>

        {/* Screen Viewport */}
        <div
          className={`relative overflow-hidden border border-white/10 bg-[#08080A] ${
            isMobile ? "aspect-[9/15] rounded-[16px]" : "aspect-[16/10] rounded-[8px]"
          }`}
        >
          {/* Live GLSL Aurora Mesh or CAD Wireframe Mode */}
          {!cadMode ? (
            <AuroraScreenShader accentHue={project.accentHue} className="absolute inset-0" />
          ) : (
            <div className="cad-blueprint-grid absolute inset-0 bg-[#08080A]">
              <svg
                viewBox="0 0 400 250"
                className="h-full w-full stroke-[#0044FF]/65"
                fill="none"
                strokeWidth="1"
              >
                <rect x="18" y="18" width="364" height="214" strokeDasharray="4 4" />
                <line x1="18" y1="62" x2="382" y2="62" />
                <line x1="140" y1="62" x2="140" y2="232" strokeDasharray="2 3" />
                <circle cx="260" cy="145" r="54" />
                <circle cx="260" cy="145" r="28" stroke="#F4F4F0" strokeOpacity="0.45" />
                <path d="M140 145 L206 145 M314 145 L382 145" />
              </svg>
            </div>
          )}

          {/* Screen UI Overlay Content */}
          <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <span className="font-mono-tech border border-white/25 bg-[#08080A]/65 px-2 py-0.5 text-[10px] tracking-widest text-white backdrop-blur-md">
                {cadMode ? project.cadSpec.wireframeLabel : project.status}
              </span>
              <span className="font-mono-tech text-[10px] text-white/75">{project.year}</span>
            </div>

            <div className="space-y-2">
              <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#9BB8FF] uppercase">
                {cadMode ? project.cadSpec.nodes : project.coordinates}
              </div>
              <h4 className="font-editorial text-2xl leading-[1.02] text-white sm:text-3xl">
                {project.title}
              </h4>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.metrics.map((m) => (
                  <span
                    key={m.label}
                    className="font-mono-tech border border-white/15 bg-[#08080A]/70 px-2 py-1 text-[10px] text-white/90 backdrop-blur-sm"
                  >
                    <span className="text-[#9A9AA6]">{m.label}: </span>
                    <span className="font-semibold text-white">{m.value}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-2.5">
              <span className="font-mono-tech text-[10px] tracking-wider text-white/75 uppercase">
                {cadMode ? project.cadSpec.latency : "OPEN CASE DOSSIER"}
              </span>
              <span className="font-mono-tech bg-[#0044FF] px-2 py-0.5 text-[10px] font-medium text-white transition-transform group-hover:translate-x-0.5">
                INSPECT →
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sculptural Dark-Chrome / Matte Studio Pedestal */}
      <div className="relative flex w-full flex-col items-center">
        {!isMobile && (
          <div className="h-3 w-[82%] rounded-b-lg border-x border-b border-white/15 bg-gradient-to-b from-[#202028] to-[#0d0d11]" />
        )}
        <div className="h-5 w-16 border-x border-white/10 bg-gradient-to-b from-[#17171d] to-[#08080A]" />
        <div className="h-2.5 w-44 rounded-t-sm border border-white/15 bg-gradient-to-r from-[#0e0e13] via-[#262630] to-[#0e0e13] shadow-[0_12px_30px_rgba(0,0,0,0.9)]" />
      </div>
    </div>
  );
}
