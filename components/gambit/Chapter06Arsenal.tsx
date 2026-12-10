"use client";

import { useState } from "react";
import { ARSENAL_INDEX } from "@/content/content";
import { ScrambleText } from "@/components/gambit/ScrambleText";

/**
 * 06 ARSENAL:
 * Keltic-style monospace index list (`01 / 12` to `12 / 12`).
 * Hovering a row displays its spec & proof inside a chrome-framed viewer.
 */
export function Chapter06Arsenal() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = ARSENAL_INDEX[activeIdx];

  return (
    <section
      id="arsenal"
      className="relative border-b border-[#D9DCE1]/15 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[#D9DCE1]/15 pb-6">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#8A8D93] uppercase">
              <span className="electric-pixel" />
              06 // ARSENAL — CAPABILITY INDEX
            </div>
            <h2 className="font-editorial text-4xl leading-[0.95] text-[#F2F2F2] sm:text-6xl">
              <ScrambleText text="Precision tools," />{" "}
              <em className="italic text-[#2B4BFF]">indexed.</em>
            </h2>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#8A8D93] uppercase">
            HOVER A ROW TO INSPECT IN CHROME FRAME
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Index Rows */}
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
            {ARSENAL_INDEX.map((row, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={row.index}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex w-full items-center justify-between gap-4 px-3 py-3.5 text-left transition-colors ${
                    isSelected ? "bg-[#2B4BFF]/15" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono-tech text-xs ${
                        isSelected ? "text-[#2B4BFF]" : "text-[#8A8D93]"
                      }`}
                    >
                      {row.index}
                    </span>
                    <span className="font-editorial text-2xl text-[#F2F2F2] sm:text-3xl">
                      {row.name}
                    </span>
                  </div>
                  <span className="font-mono-tech hidden text-[10px] tracking-widest text-[#8A8D93] uppercase sm:inline">
                    {row.category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Chrome-Framed Live Spec Specimen */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 border border-[#D9DCE1]/30 bg-gradient-to-b from-[#171A23] via-[#0B0D12] to-[#08090C] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.8)] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/15 pb-3 font-mono-tech text-[10px] tracking-[0.2em] uppercase">
                <span className="text-[#2B4BFF]">{active.index}</span>
                <span className="text-[#8A8D93]">{active.category}</span>
              </div>

              <div className="mt-6">
                <h3 className="font-editorial text-4xl leading-tight text-chrome">
                  {active.name}
                </h3>

                <div className="mt-6 border border-white/15 bg-[#08090C] p-4">
                  <div className="font-mono-tech text-[10px] tracking-widest text-[#8A8D93] uppercase">
                    TECHNICAL SPEC
                  </div>
                  <div className="font-mono-tech mt-1.5 text-xs leading-relaxed text-[#F2F2F2]">
                    {active.spec}
                  </div>
                </div>

                <div className="mt-4 border-l-2 border-[#2B4BFF] pl-4">
                  <div className="font-mono-tech text-[10px] tracking-widest text-[#8A8D93] uppercase">
                    VERIFIED PROOF
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#D9DCE1]">{active.proof}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
