"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { CHESS_PIECES, ChessPieceProject } from "@/content/content";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";
import { AsciiDitherCanvas } from "@/components/shaders/AsciiDitherCanvas";

const AuroraScreenShader = dynamic(
  () => import("@/components/shaders/AuroraScreenShader").then((m) => m.AuroraScreenShader),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-gradient-to-br from-[#08090C] via-[#132263] to-[#2B4BFF]/60" />
    ),
  }
);

function PieceShowcaseCard({ piece }: { piece: ChessPieceProject }) {
  const [viewIdx, setViewIdx] = useState(0);
  const currentView = piece.views[viewIdx];

  return (
    <article className="grid grid-cols-1 items-center gap-12 border-b border-[#D9DCE1]/15 pb-20 last:border-b-0 lg:grid-cols-12">
      {/* Left: OTTO Spec Sheet + Three-Line Poetic Summary + Hard Result */}
      <div className="space-y-6 lg:col-span-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono-tech text-xs uppercase">
          <span className="flex items-center gap-2 text-[#2B4BFF]">
            <span className="text-base">{piece.pieceSymbol}</span>
            {piece.pieceRank}
          </span>
          <span className="text-[#8A8D93]">{piece.duration}</span>
        </div>

        <div>
          <h3 className="font-editorial text-4xl leading-tight text-[#F2F2F2] sm:text-5xl">
            {piece.title}
          </h3>
          <div className="mt-3 space-y-0.5 font-editorial text-2xl italic text-[#D9DCE1]">
            {piece.poeticSummary.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>

        {/* Gian Hard Result Box */}
        <div className="border-l-2 border-[#2B4BFF] bg-[#0D101B] px-4 py-3 font-mono-tech text-xs font-medium tracking-wider text-[#F2F2F2]">
          IMPACT // {piece.hardResult}
        </div>

        {/* Spec Sheet */}
        <div className="grid grid-cols-2 gap-3 border border-[#D9DCE1]/15 bg-[#0B0D12] p-4 font-mono-tech text-[11px]">
          <div>
            <div className="text-[#8A8D93]">ROLE</div>
            <div className="mt-1 text-[#F2F2F2]">{piece.role}</div>
          </div>
          <div>
            <div className="text-[#8A8D93]">STACK</div>
            <div className="mt-1 text-[#F2F2F2]">{piece.stack.slice(0, 3).join(" · ")}</div>
          </div>
        </div>

        {/* 3-Part Narrative */}
        <div className="space-y-2.5 text-sm leading-relaxed text-[#D9DCE1]/85">
          <p>
            <strong className="font-mono-tech mr-2 text-[10px] tracking-widest text-[#8A8D93] uppercase">
              CONTEXT:
            </strong>
            {piece.context}
          </p>
          <p>
            <strong className="font-mono-tech mr-2 text-[10px] tracking-widest text-[#2B4BFF] uppercase">
              CRAFT:
            </strong>
            {piece.architecture}
          </p>
          <p>
            <strong className="font-mono-tech mr-2 text-[10px] tracking-widest text-[#F2F2F2] uppercase">
              OUTCOME:
            </strong>
            {piece.impact}
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3 pt-1">
          {piece.links.live && (
            <a
              href={piece.links.live}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="font-mono-tech inline-flex items-center gap-2 bg-[#2B4BFF] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#3F5CFF]"
            >
              {piece.links.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {piece.links.repo && (
            <a
              href={piece.links.repo}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="font-mono-tech inline-flex items-center gap-2 border border-[#D9DCE1]/25 px-5 py-2.5 text-xs tracking-wider text-[#F2F2F2] uppercase transition-colors hover:border-[#2B4BFF]"
            >
              Source Repository
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Right: Laptop Balanced on Sculptural Chrome Ring + Soft Mesh Screen (Reference #6) */}
      <div className="space-y-4 lg:col-span-6">
        {/* View Switcher (OTTO 3-view cycle) */}
        <div className="flex flex-wrap justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {piece.views.map((v, idx) => (
              <button
                key={v.tab}
                type="button"
                onClick={() => setViewIdx(idx)}
                className={`font-mono-tech px-3 py-1 text-[10px] tracking-wider uppercase transition-colors ${
                  viewIdx === idx
                    ? "bg-[#2B4BFF] text-white"
                    : "border border-[#D9DCE1]/20 text-[#8A8D93] hover:text-white"
                }`}
              >
                {v.tab}
              </button>
            ))}
          </div>
          <span className="font-mono-tech text-[10px] tracking-widest text-[#8A8D93] uppercase">
            {currentView.specLabel}
          </span>
        </div>

        {/* Sculptural Chrome Ring Pedestal + Laptop Screen */}
        <div className="relative flex flex-col items-center pt-2">
          <div className="w-full rounded-[14px] border border-[#D9DCE1]/25 bg-gradient-to-b from-[#20232D] to-[#0B0C10] p-2.5 shadow-[0_32px_80px_rgba(0,0,0,0.85)]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] border border-white/10 bg-[#08090C]">
              <AuroraScreenShader accentHue={piece.accentHue} className="absolute inset-0" />
              <div className="relative z-10 flex h-full flex-col justify-between p-5">
                <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-widest text-white/80 uppercase">
                  <span className="bg-[#08090C]/70 px-2.5 py-1 backdrop-blur-md">
                    {currentView.specLabel}
                  </span>
                  <span>{piece.pieceSymbol}</span>
                </div>

                <div className="space-y-2">
                  <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#A8BCFF] uppercase">
                    {currentView.telemetry}
                  </div>
                  <p className="font-editorial text-2xl leading-snug text-white sm:text-3xl">
                    {currentView.visualFocus}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-white/15 pt-3">
                  {piece.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech border border-white/15 bg-[#08090C]/65 px-2 py-0.5 text-[10px] text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sculptural Chrome Liquid Ring Pedestal (Reference Image #6) */}
          <div className="relative -mt-1 flex w-full flex-col items-center">
            <div className="h-3 w-[84%] rounded-b-lg border-x border-b border-[#D9DCE1]/25 bg-gradient-to-r from-[#1A1D24] via-[#8A8D93]/40 to-[#1A1D24]" />
            <div
              aria-hidden="true"
              className="mt-2 h-9 w-52 rounded-full border-[5px] border-[#8A8D93]/60 bg-gradient-to-b from-[#D9DCE1]/20 via-[#08090C] to-[#2B4BFF]/15 shadow-[0_14px_40px_rgba(0,0,0,0.9)]"
              style={{ transform: "perspective(240px) rotateX(62deg)" }}
            />
          </div>
        </div>

        {/* Compact ASCII-to-Photo Context Strip */}
        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
          <AsciiDitherCanvas
            imageSrc={piece.image}
            alt={`${piece.title} ASCII preview`}
            className="aspect-[16/9] w-full"
          />
          <div className="flex flex-col justify-between border border-[#D9DCE1]/15 bg-[#0B0D12] p-4">
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A8D93] uppercase">
              ASCII SPECIMEN // HOVER TO RESOLVE
            </div>
            <div className="font-mono-tech text-xs text-[#F2F2F2]">
              {piece.hardResult}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Chapter04Pieces() {
  return (
    <section
      id="pieces"
      className="relative border-b border-[#D9DCE1]/15 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-4 border-b border-[#D9DCE1]/15 pb-6">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#8A8D93] uppercase">
              <span className="electric-pixel" />
              04 // THE PIECES — SELECTED WORK
            </div>
            <MaskedLineReveal
              lineClassName="font-editorial text-4xl leading-[0.95] text-[#F2F2F2] sm:text-6xl"
              lines={[
                <span key="c4">
                  Each build, a <em className="italic text-[#2B4BFF]">piece</em> on the board.
                </span>,
              ]}
            />
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#8A8D93] uppercase">
            05 FLAGSHIP CASE STUDIES · OTTO SPEC FORMAT
          </span>
        </div>

        <div className="space-y-20">
          {CHESS_PIECES.map((piece) => (
            <PieceShowcaseCard key={piece.id} piece={piece} />
          ))}
        </div>
      </div>
    </section>
  );
}
