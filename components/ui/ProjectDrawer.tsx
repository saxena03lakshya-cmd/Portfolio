"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Cpu, Layers, Sparkles, X } from "lucide-react";
import { ProjectCaseStudy } from "@/data/portfolio";
import { RippleDistortionImage } from "@/components/shaders/RippleDistortionImage";

interface ProjectDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

/**
 * Interactive Case-Study Detail Drawer with 3-part narrative
 * (Context/Problem, Architecture/Craft, Impact/Metrics) + Ripple Shader visual.
 */
export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md"
        >
          <motion.aside
            key={project.id}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-white/15 bg-[#08080A] p-6 text-[#F4F4F0] sm:p-10"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="font-mono-tech flex items-center gap-2 text-xs tracking-[0.2em] text-[#9A9AA6] uppercase">
                <span className="h-2.5 w-2.5 bg-[#0044FF]" />
                <span>{project.indexCode} DOSSIER</span>
                <span className="text-white/30">/</span>
                <span>{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="font-mono-tech inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-xs uppercase transition-colors hover:border-[#0044FF] hover:bg-[#0044FF] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                Close [ESC]
              </button>
            </div>

            {/* Title & Subtitle */}
            <div className="mt-6 space-y-3">
              <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#6E9BFF] uppercase">
                {project.coordinates}
              </div>
              <h3 className="font-editorial text-4xl leading-none tracking-tight sm:text-5xl">
                {project.title}
              </h3>
              <p className="text-base leading-relaxed text-[#9A9AA6]">{project.subtitle}</p>
            </div>

            {/* Fluid Pointer-Trail Ripple Shader Preview */}
            <div className="mt-6">
              <div className="font-mono-tech mb-2 flex items-center justify-between text-[10px] tracking-[0.18em] text-[#9A9AA6] uppercase">
                <span>INTERACTIVE SHADER SPECIMEN · MOVE POINTER TO DISTORT</span>
                <span>GLSL RIPPLE</span>
              </div>
              <RippleDistortionImage
                src={project.previewImage}
                alt={project.title}
                className="aspect-[16/9] w-full border border-white/15"
              />
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="border border-white/15 bg-[#101014] p-3.5">
                  <div className="font-mono-tech text-[10px] tracking-widest text-[#9A9AA6] uppercase">
                    {m.label}
                  </div>
                  <div className="font-editorial mt-1 text-2xl text-white sm:text-3xl">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* 3-Part Narrative */}
            <div className="mt-8 space-y-6">
              <div className="border-l-2 border-[#0044FF] pl-4">
                <div className="font-mono-tech mb-1.5 flex items-center gap-2 text-xs tracking-[0.18em] text-white uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#0044FF]" />
                  01 / Context & Problem
                </div>
                <p className="text-sm leading-relaxed text-[#D0D0D8]">
                  {project.narrative.context}
                </p>
              </div>

              <div className="border-l-2 border-white/25 pl-4">
                <div className="font-mono-tech mb-1.5 flex items-center gap-2 text-xs tracking-[0.18em] text-white uppercase">
                  <Cpu className="h-3.5 w-3.5 text-[#0044FF]" />
                  02 / Architecture & Craft
                </div>
                <p className="text-sm leading-relaxed text-[#D0D0D8]">
                  {project.narrative.architecture}
                </p>
              </div>

              <div className="border-l-2 border-white/25 pl-4">
                <div className="font-mono-tech mb-1.5 flex items-center gap-2 text-xs tracking-[0.18em] text-white uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#0044FF]" />
                  03 / Impact & Metrics
                </div>
                <p className="text-sm leading-relaxed text-[#D0D0D8]">
                  {project.narrative.impact}
                </p>
              </div>
            </div>

            {/* CAD Telemetry & Stack */}
            <div className="mt-8 border border-white/15 bg-[#101014] p-4">
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#9A9AA6] uppercase">
                CAD TELEMETRY // {project.cadSpec.wireframeLabel}
              </div>
              <div className="font-mono-tech mt-2 text-xs text-[#6E9BFF]">
                {project.cadSpec.nodes}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech border border-white/15 bg-[#08080A] px-2.5 py-1 text-[11px] text-[#E4E4EA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* External Action Links */}
            <div className="mt-8 flex flex-wrap gap-3 pb-6">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech inline-flex items-center gap-2 bg-[#0044FF] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#1E5AFF]"
                >
                  {project.links.demoLabel ?? "Open Live Build"}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-white hover:bg-white hover:text-[#08080A]"
                >
                  Source Repository
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
