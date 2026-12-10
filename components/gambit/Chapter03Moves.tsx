"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHESS_MOVES } from "@/content/content";
import { ChessboardScene } from "@/components/gambit/ChessboardScene";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";
import { useSound } from "@/components/gambit/SoundEngine";

gsap.registerPlugin(ScrollTrigger);

/**
 * 03 THE MOVES:
 * Pinned 3D chessboard advancing move-by-move as each career role scrolls into view.
 */
export function Chapter03Moves() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinnedBoardRef = useRef<HTMLDivElement | null>(null);
  const [activeMove, setActiveMove] = useState(0);
  const { playMoveClick } = useSound();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (!prefersReduced && pinnedBoardRef.current) {
        mm.add("(min-width: 1024px)", () => {
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top 90px",
            end: "bottom bottom",
            pin: pinnedBoardRef.current,
            pinSpacing: false,
          });
        });
      }

      CHESS_MOVES.forEach((move, idx) => {
        const el = document.getElementById(move.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => {
            setActiveMove(idx);
            playMoveClick(360 + idx * 45);
          },
          onEnterBack: () => {
            setActiveMove(idx);
            playMoveClick(360 + idx * 45);
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [playMoveClick]);

  return (
    <section
      id="moves"
      ref={sectionRef}
      className="relative border-b border-[#D9DCE1]/15 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[#D9DCE1]/15 pb-6">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#8A8D93] uppercase">
              <span className="electric-pixel" />
              03 // THE MOVES — CAREER PROGRESSION
            </div>
            <MaskedLineReveal
              lineClassName="font-editorial text-4xl leading-[0.96] text-[#F2F2F2] sm:text-6xl"
              lines={[
                <span key="m1">
                  Five deliberate <em className="italic text-[#2B4BFF]">positions</em>.
                </span>,
              ]}
            />
          </div>
          <div className="font-mono-tech text-xs text-[#D9DCE1]">
            ACTIVE MOVE: <span className="text-[#2B4BFF]">{CHESS_MOVES[activeMove].notation}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Pinned 3D Chessboard */}
          <div className="lg:col-span-6">
            <div ref={pinnedBoardRef} className="space-y-4">
              <ChessboardScene activeMoveIndex={activeMove} />
              <div className="flex flex-wrap gap-1.5">
                {CHESS_MOVES.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setActiveMove(idx);
                      playMoveClick(360 + idx * 45);
                      document.getElementById(m.id)?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className={`font-mono-tech px-3 py-1 text-[11px] uppercase transition-colors ${
                      activeMove === idx
                        ? "bg-[#2B4BFF] text-white"
                        : "border border-[#D9DCE1]/20 text-[#8A8D93] hover:text-white"
                    }`}
                  >
                    {m.notation}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Scrollable Move Notation Cards */}
          <div className="space-y-12 lg:col-span-6">
            {CHESS_MOVES.map((move, idx) => {
              const isActive = activeMove === idx;
              return (
                <article
                  key={move.id}
                  id={move.id}
                  onMouseEnter={() => setActiveMove(idx)}
                  className={`border p-6 transition-all duration-300 sm:p-8 ${
                    isActive
                      ? "border-[#2B4BFF] bg-[#0D101B] shadow-[0_0_40px_rgba(43,75,255,0.14)]"
                      : "border-[#D9DCE1]/15 bg-[#0A0B0F] opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono-tech text-xs">
                    <span className="bg-[#2B4BFF] px-2.5 py-0.5 font-semibold text-white">
                      {move.notation}
                    </span>
                    <span className="text-[#8A8D93]">{move.year}</span>
                  </div>

                  <h3 className="font-editorial mt-4 text-3xl text-[#F2F2F2] sm:text-4xl">
                    {move.role}
                  </h3>
                  <div className="font-mono-tech mt-1 text-xs tracking-wider text-[#D9DCE1] uppercase">
                    {move.organization} · {move.location}
                  </div>

                  <div className="mt-4 border border-[#2B4BFF]/40 bg-[#2B4BFF]/10 px-3.5 py-2 font-mono-tech text-xs text-[#F2F2F2]">
                    RESULT: {move.resultMetric}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#D9DCE1]/85">{move.summary}</p>

                  <ul className="mt-4 space-y-1.5 border-l border-white/20 pl-3.5 text-xs leading-relaxed text-[#8A8D93]">
                    {move.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
