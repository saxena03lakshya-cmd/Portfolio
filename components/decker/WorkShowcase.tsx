"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { CHESS_PIECES, ChessPieceProject } from "@/content/content";
import { PixelPortrait } from "@/components/decker/PixelPortrait";
import { Tilt3DCard } from "@/components/decker/Tilt3DCard";
import { ScatterItem } from "@/components/decker/ScatterItem";

const Work3DHologram = dynamic(
  () => import("@/components/decker/Studio3DObjects").then((m) => m.Work3DHologram),
  { ssr: false }
);

type FilterCat = "All" | "AI & Systems" | "Full-Stack" | "Java & 3D";

function matchesFilter(piece: ChessPieceProject, filter: FilterCat): boolean {
  if (filter === "All") return true;
  if (filter === "AI & Systems") {
    return piece.id === "piece-friday" || piece.id === "piece-wardguard" || piece.id === "piece-learning-companion";
  }
  if (filter === "Full-Stack") {
    return piece.id === "piece-learning-companion" || piece.id === "piece-skate-arena" || piece.id === "piece-wardguard";
  }
  return piece.id === "piece-java-tools" || piece.id === "piece-skate-arena";
}

interface WorkShowcaseProps {
  externalPieceId: string | null;
  onClearExternal: () => void;
}

/**
 * deckerj.com #work section + #drawer slide-over case study reader:
 * 2px-bordered studio cards with keycap result badges + rounded 32px white drawer.
 */
export function WorkShowcase({ externalPieceId, onClearExternal }: WorkShowcaseProps) {
  const [filter, setFilter] = useState<FilterCat>("All");
  const [activePiece, setActivePiece] = useState<ChessPieceProject | null>(null);
  const [drawerTab, setDrawerTab] = useState(0);

  useEffect(() => {
    if (!externalPieceId) return;
    const match = CHESS_PIECES.find((p) => p.id === externalPieceId);
    if (match) {
      setActivePiece(match);
      setDrawerTab(0);
    }
    onClearExternal();
  }, [externalPieceId, onClearExternal]);

  useEffect(() => {
    if (!activePiece) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePiece(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePiece]);

  const visible = CHESS_PIECES.filter((p) => matchesFilter(p, filter));

  return (
    <section id="work" className="scroll-mt-24 border-t border-[#E8E8E4] bg-transparent py-24 transition-colors duration-300 sm:py-32 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header & Filter Bar */}
        <ScatterItem index={0} className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(38px,5.2vw,68px)] leading-[0.98] font-normal tracking-[-0.025em] text-[#141414] dark:text-[#F3F4F6]">
              Selected work,
              <br />
              <em className="italic text-[#7A7A75] dark:text-[#989CA8]">built &amp; shipped.</em>
            </h2>
          </div>

          <div className="pill-card inline-flex h-11 w-fit items-center gap-1 p-1">
            {(["All", "AI & Systems", "Full-Stack", "Java & 3D"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                  filter === cat
                    ? "bg-[#141414] text-white"
                    : "text-[#6B6B66] hover:text-[#141414]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScatterItem>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((piece, idx) => (
            <ScatterItem
              key={piece.id}
              index={idx}
              className={idx === 0 && visible.length % 2 === 1 ? "md:col-span-2" : ""}
            >
            <Tilt3DCard
              onClick={() => {
                setActivePiece(piece);
                setDrawerTab(0);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActivePiece(piece);
                  setDrawerTab(0);
                }
              }}
              className="group flex h-full cursor-pointer flex-col justify-between rounded-[28px] border-2 border-[#141414] bg-[#FAFAF9]/90 p-6 shadow-[0_7px_0_#141414] backdrop-blur-md hover:bg-white hover:shadow-[0_11px_0_#141414] dark:border-[#2B4BFF] dark:bg-[#0B0D18]/85 dark:shadow-[0_7px_0_#2B4BFF] dark:hover:bg-[#111528] dark:hover:shadow-[0_11px_0_#2B4BFF]"
            >
              <div>
                {/* Top Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] font-semibold text-[#6B6B66] uppercase">
                    {piece.duration} · {piece.role}
                  </span>
                  <span className="keycap keycap-blue px-3 py-1 font-mono-tech text-[10px] font-bold">
                    {piece.hardResult.split("·")[0].trim()}
                  </span>
                </div>

                {/* Preview Banner */}
                <div className="relative mt-4 overflow-hidden rounded-2xl border border-[#E8E8E4] bg-[#141414] p-5 text-white">
                  <div className="flex items-center justify-between font-mono-tech text-[10px] text-white/60 uppercase">
                    <span>{piece.views[0].specLabel}</span>
                    <span>{piece.views[0].telemetry}</span>
                  </div>
                  <h3 className="font-display mt-3 text-3xl leading-tight text-white sm:text-4xl">
                    {piece.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    {piece.poeticSummary.join(" ")}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#6B6B66] dark:text-[#A1A6B3]">{piece.context}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E8E4] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {piece.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E8E8E4] bg-white px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#141414]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="font-mono-tech inline-flex items-center gap-1 text-xs font-bold text-[#1F3DFF] uppercase group-hover:translate-x-0.5">
                  Case study <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Tilt3DCard>
            </ScatterItem>
          ))}
        </div>
      </div>

      {/* deckerj.com-style Rounded 32px Slide-Over Case Study Drawer */}
      <AnimatePresence>
        {activePiece && (
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePiece(null)}
            className="fixed inset-0 z-50 bg-black/35 backdrop-blur-sm"
          >
            <motion.aside
              key={activePiece.id}
              initial={{ x: "105%" }}
              animate={{ x: 0 }}
              exit={{ x: "105%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="fixed top-3 right-3 bottom-3 flex w-[min(740px,calc(100vw-24px))] flex-col overflow-y-auto rounded-[32px] border-2 border-[#141414] bg-white shadow-[-24px_0_70px_rgba(0,0,0,0.18)] dark:border-[#2B4BFF] dark:bg-[#0E1018]"
            >
              {/* Sticky Frosted Drawer Bar */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8E8E4] bg-white/85 px-6 py-4 backdrop-blur-md dark:border-white/10 dark:bg-[#0E1018]/85">
                <span className="kick-pill h-8 px-3.5 text-xs" style={{ ["--kr" as string]: "0deg" }}>
                  case study · {activePiece.duration}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePiece(null)}
                  aria-label="Close case study"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#141414] bg-[#F5F5F3] text-[#141414] transition-colors hover:bg-[#141414] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <div className="font-mono-tech text-xs font-semibold text-[#1F3DFF] uppercase">
                    {activePiece.role}
                  </div>
                  <h3 className="font-display mt-1 text-3xl leading-tight text-[#141414] sm:text-5xl dark:text-white">
                    {activePiece.title}
                  </h3>
                  <div className="mt-3 inline-block rounded-full bg-[#EEF0FF] px-3.5 py-1 font-mono-tech text-xs font-semibold text-[#1F3DFF]">
                    {activePiece.hardResult}
                  </div>
                </div>

                {/* Pixelated Specimen + Live 3D View Switcher inside Drawer */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <PixelPortrait
                    src={activePiece.image}
                    alt={activePiece.title}
                    blockSize={12}
                    className="aspect-[16/10] w-full rounded-2xl border-2 border-[#141414] dark:border-[#2B4BFF]"
                  />
                  <Work3DHologram tabIndex={drawerTab} />
                </div>
                <div className="rounded-2xl border-2 border-[#141414] bg-[#F5F5F3] p-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activePiece.views.map((v, idx) => (
                      <button
                        key={v.tab}
                        type="button"
                        onClick={() => setDrawerTab(idx)}
                        className={`rounded-full px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase ${
                          drawerTab === idx
                            ? "bg-[#141414] text-white"
                            : "bg-white text-[#6B6B66] hover:text-[#141414]"
                        }`}
                      >
                        {v.tab}
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 rounded-xl border border-[#E8E8E4] bg-white p-4">
                    <div className="font-mono-tech text-[10px] font-semibold text-[#1F3DFF] uppercase">
                      {activePiece.views[drawerTab].telemetry}
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#141414]">
                      {activePiece.views[drawerTab].visualFocus}
                    </p>
                  </div>
                </div>

                {/* Context / Craft / Outcome */}
                <div className="space-y-4 text-sm leading-relaxed text-[#141414] dark:text-[#E5E7EB]">
                  <div className="rounded-2xl border border-[#E8E8E4] bg-[#FAFAF9] p-4 dark:border-white/10 dark:bg-[#151824]">
                    <div className="font-mono-tech text-[10px] font-bold text-[#6B6B66] uppercase dark:text-[#989CA8]">
                      01 / Context &amp; Problem
                    </div>
                    <p className="mt-1.5">{activePiece.context}</p>
                  </div>
                  <div className="rounded-2xl border border-[#E8E8E4] bg-[#FAFAF9] p-4 dark:border-white/10 dark:bg-[#151824]">
                    <div className="font-mono-tech text-[10px] font-bold text-[#1F3DFF] uppercase dark:text-[#7B95FF]">
                      02 / Architecture &amp; Craft
                    </div>
                    <p className="mt-1.5">{activePiece.architecture}</p>
                  </div>
                  <div className="rounded-2xl border border-[#E8E8E4] bg-[#EEF0FF]/70 p-4 dark:border-[#2B4BFF]/40 dark:bg-[#131935]">
                    <div className="font-mono-tech text-[10px] font-bold text-[#141414] uppercase dark:text-white">
                      03 / Impact &amp; Proof
                    </div>
                    <p className="mt-1.5">{activePiece.impact}</p>
                  </div>
                </div>

                {/* Stack Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {activePiece.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E8E8E4] bg-[#F5F5F3] px-3 py-1 font-mono-tech text-[11px] font-medium text-[#141414]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* External Links */}
                <div className="flex flex-wrap gap-3 pt-2">
                  {activePiece.links.live && (
                    <a
                      href={activePiece.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="keycap keycap-blue px-5 py-2.5 text-xs font-bold"
                    >
                      {activePiece.links.label}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {activePiece.links.repo && (
                    <a
                      href={activePiece.links.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="keycap px-5 py-2.5 text-xs font-bold text-[#141414]"
                    >
                      GitHub Repository
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
