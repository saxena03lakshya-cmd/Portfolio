"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EXPERIENCES, ExperienceEntry } from "@/data/portfolio";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";

export function ActThreeLedger() {
  const [hoveredExp, setHoveredExp] = useState<ExperienceEntry | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCES[0].id);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const springX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.6 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    mouseX.set(e.clientX + 24);
    mouseY.set(Math.min(window.innerHeight - 280, Math.max(88, e.clientY - 120)));
  };

  return (
    <section
      id="act-3"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoveredExp(null)}
      className="relative border-b border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#9A9AA6] uppercase">
              <span className="pixel-block" />
              <span>ACT III // 03 — EXPERIENCE LEDGER</span>
            </div>
            <MaskedLineReveal
              className="chromatic-target"
              lineClassName="font-editorial text-4xl leading-[0.98] tracking-tight text-white sm:text-6xl"
              lines={[
                <span key="e1">
                  Production <em className="italic text-[#7FA6FF]">roles</em> &amp;
                </span>,
                <span key="e2">founder-led execution.</span>,
              ]}
            />
          </div>
          <p className="font-mono-tech max-w-sm text-[11px] leading-relaxed tracking-wider text-[#9A9AA6] uppercase">
            HOVER ANY INDEX ROW FOR SPRING-PHYSICS TELEMETRY CARD · CLICK TO EXPAND FULL LOG
          </p>
        </div>

        {/* Interactive Index Table */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {EXPERIENCES.map((exp) => {
            const isHovered = hoveredExp?.id === exp.id;
            const isExpanded = expandedId === exp.id;

            return (
              <div
                key={exp.id}
                onMouseEnter={() => setHoveredExp(exp)}
                onFocus={() => setHoveredExp(exp)}
                className="group transition-colors hover:bg-white/[0.03]"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                  aria-expanded={isExpanded}
                  className="grid w-full grid-cols-1 items-center gap-4 px-2 py-7 text-left sm:px-4 lg:grid-cols-12"
                >
                  <div className="font-mono-tech flex items-center gap-3 text-xs tracking-[0.2em] text-[#6E9BFF] uppercase lg:col-span-2">
                    <span
                      className={`h-2.5 w-2.5 transition-colors ${
                        isHovered || isExpanded ? "bg-[#0044FF]" : "bg-white/25"
                      }`}
                    />
                    <span>{exp.code}</span>
                  </div>

                  <div className="lg:col-span-5">
                    <h3 className="font-editorial text-2xl text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                      {exp.role}
                    </h3>
                    <div className="mt-1 text-sm text-[#9A9AA6]">{exp.organization}</div>
                  </div>

                  <div className="font-mono-tech text-xs text-[#D0D0D8] lg:col-span-3">
                    <div>{exp.period}</div>
                    <div className="mt-0.5 text-[10px] tracking-wider text-[#9A9AA6] uppercase">
                      {exp.location}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 lg:col-span-2 lg:justify-end">
                    <span className="font-mono-tech border border-white/15 bg-[#101014] px-2.5 py-1 text-[10px] tracking-wider text-white uppercase">
                      {exp.metricsBadge}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#9A9AA6] transition-transform duration-300 ${
                        isExpanded ? "rotate-180 text-[#0044FF]" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Inline Expanded Details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 px-2 pt-1 pb-8 sm:px-4 lg:grid-cols-12">
                        <div className="lg:col-span-2" />
                        <div className="space-y-4 lg:col-span-10">
                          <p className="max-w-3xl text-sm leading-relaxed text-[#D0D0D8]">
                            {exp.summary}
                          </p>
                          <ul className="space-y-2 border-l-2 border-[#0044FF] pl-4 text-sm text-[#B4B4C0]">
                            {exp.highlights.map((item) => (
                              <li key={item} className="leading-relaxed">
                                {item}
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="font-mono-tech border border-white/15 bg-[#0D0D12] px-2.5 py-1 text-[10px] text-[#E4E4EA]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cursor-Following Spring Preview Card (Desktop Pointer Only) */}
      <AnimatePresence>
        {hoveredExp && (
          <motion.div
            key={hoveredExp.id}
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none fixed top-0 left-0 z-40 hidden w-80 border border-[#0044FF]/70 bg-[#0B0B10]/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-md xl:block"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#6E9BFF] uppercase">
                {hoveredExp.code}
              </span>
              <span className="font-mono-tech bg-[#0044FF] px-2 py-0.5 text-[10px] text-white uppercase">
                {hoveredExp.period}
              </span>
            </div>

            <div className="mt-3">
              <div className="font-editorial text-2xl leading-tight text-white">
                {hoveredExp.organization}
              </div>
              <div className="font-mono-tech mt-1 text-[10px] tracking-wider text-[#9A9AA6] uppercase">
                {hoveredExp.type}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#D0D0D8]">
                {hoveredExp.previewCaption}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1 border-t border-white/10 pt-3">
              {hoveredExp.tags.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="font-mono-tech border border-white/15 px-2 py-0.5 text-[9px] text-white/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
