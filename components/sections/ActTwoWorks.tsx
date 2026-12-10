"use client";

import { useState } from "react";
import { ArrowUpRight, Box, Eye } from "lucide-react";
import { PROJECTS, ProjectCaseStudy, ProjectCategory } from "@/data/portfolio";
import { HardwareMockup } from "@/components/ui/HardwareMockup";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";

const CATEGORIES: ProjectCategory[] = ["All", "AI & Systems", "Full-Stack", "Brand & UI/UX"];

interface ActTwoWorksProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ActTwoWorks({ onSelectProject }: ActTwoWorksProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [cadMode, setCadMode] = useState(false);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(activeCategory));

  return (
    <section id="act-2" className="relative border-b border-white/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#9A9AA6] uppercase">
              <span className="pixel-block" />
              <span>ACT II // 02 — SELECTED WORKS ARCHIVE</span>
            </div>
            <MaskedLineReveal
              className="chromatic-target"
              lineClassName="font-editorial text-4xl leading-[0.98] tracking-tight text-white sm:text-6xl"
              lines={[
                <span key="w1">
                  Engineered <em className="italic text-[#7FA6FF]">artifacts</em> &amp;
                </span>,
                <span key="w2">production case studies.</span>,
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 border border-white/15 bg-[#101014] p-1">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`font-mono-tech px-3 py-1.5 text-[11px] tracking-wider uppercase transition-colors ${
                      active
                        ? "bg-[#0044FF] text-white"
                        : "text-[#9A9AA6] hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* CAD Wireframe-to-Render Global Switch */}
            <button
              type="button"
              onClick={() => setCadMode((prev) => !prev)}
              className={`font-mono-tech inline-flex items-center gap-1.5 border px-3.5 py-2 text-[11px] tracking-wider uppercase transition-colors ${
                cadMode
                  ? "border-[#0044FF] bg-[#0044FF] text-white"
                  : "border-white/20 bg-[#101014] text-[#D0D0D8] hover:border-[#0044FF]"
              }`}
            >
              {cadMode ? <Box className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {cadMode ? "CAD WIREFRAME: ON" : "GLSL AURORA: ON"}
            </button>
          </div>
        </div>

        {/* Architectural Gallery Case Studies */}
        <div className="mt-14 space-y-20">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <article
                key={project.id}
                className="grid grid-cols-1 items-center gap-10 border-b border-white/10 pb-16 last:border-b-0 lg:grid-cols-12 lg:gap-12"
              >
                {/* Narrative & Technical Spec Column */}
                <div className={`space-y-6 lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <span className="font-mono-tech text-xs tracking-[0.22em] text-[#0044FF] uppercase">
                      {project.indexCode} {project.category.join(" · ")}
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#9A9AA6] uppercase">
                      {project.coordinates}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-3xl leading-tight text-white sm:text-5xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9A9AA6] sm:text-base">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* 3-Part Narrative Compact Cards */}
                  <div className="space-y-3 border-l border-white/15 pl-4 text-xs leading-relaxed text-[#D0D0D8] sm:text-sm">
                    <p>
                      <strong className="font-mono-tech mr-2 text-[10px] tracking-widest text-[#6E9BFF] uppercase">
                        CONTEXT //
                      </strong>
                      {project.narrative.context}
                    </p>
                    <p>
                      <strong className="font-mono-tech mr-2 text-[10px] tracking-widest text-white uppercase">
                        CRAFT //
                      </strong>
                      {project.narrative.architecture}
                    </p>
                    <p>
                      <strong className="font-mono-tech mr-2 text-[10px] tracking-widest text-[#7FA6FF] uppercase">
                        IMPACT //
                      </strong>
                      {project.narrative.impact}
                    </p>
                  </div>

                  {/* Stack Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="font-mono-tech border border-white/15 bg-[#101014] px-2.5 py-1 text-[10px] text-[#E4E4EA]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="font-mono-tech inline-flex items-center gap-2 bg-[#0044FF] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#1E5AFF]"
                    >
                      Open Case Dossier
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {(project.links.live || project.links.repo) && (
                      <a
                        href={project.links.live ?? project.links.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-tech inline-flex items-center gap-1.5 border border-white/20 px-4 py-2.5 text-xs tracking-wider text-white uppercase transition-colors hover:border-white"
                      >
                        {project.links.demoLabel ?? "External Link"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Studio Hardware Pedestal Mockup Column */}
                <div className={`lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <HardwareMockup
                    project={project}
                    cadMode={cadMode}
                    onInspect={() => onSelectProject(project)}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
