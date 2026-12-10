"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/content/content";
import { ChromeQueenCanvas } from "@/components/gambit/ChromeQueenCanvas";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";

interface Chapter01OpeningProps {
  onFirstMove: () => void;
}

export function Chapter01Opening({ onFirstMove }: Chapter01OpeningProps) {
  const [clock, setClock] = useState("16:00 IST");

  useEffect(() => {
    const update = () => {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setClock(`${fmt} IST`);
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="opening"
      className="relative flex min-h-screen flex-col justify-between border-b border-[#D9DCE1]/15 bg-[#08090C] pt-24 pb-10"
    >
      {/* Top chapter tag */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-8">
        <span className="font-mono-tech flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#8A8D93] uppercase">
          <span className="electric-pixel" />
          01 // THE OPENING
        </span>
        <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#D9DCE1] uppercase">
          {PROFILE.tagline}
        </span>
      </div>

      {/* Center Stage: Queen Poster Layout */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 py-8 sm:px-8 lg:grid-cols-12">
        {/* Left Mono Spec Sheet (inspired by the Silver Chess Queen reference) */}
        <div className="order-2 space-y-6 lg:order-1 lg:col-span-4">
          <div className="border-l border-[#2B4BFF] pl-4 font-mono-tech text-[11px] leading-relaxed tracking-[0.16em] text-[#8A8D93] uppercase">
            <div className="text-[#F2F2F2]">SPEC // CHROME_QUEEN_01</div>
            <div className="mt-2">NAME: {PROFILE.name.toUpperCase()}</div>
            <div>ROLE: {PROFILE.roleShort}</div>
            <div>LOC : {PROFILE.city}</div>
            <div>TIME: {clock}</div>
            <div className="mt-2 text-[#2B4BFF]">STATUS: READY FOR NEXT MOVE</div>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#D9DCE1]/80">
            {PROFILE.positioning}
          </p>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="font-mono-tech inline-flex items-center gap-1.5 border border-[#D9DCE1]/25 px-3.5 py-2 text-[11px] tracking-wider text-[#F2F2F2] uppercase transition-colors hover:border-[#2B4BFF] hover:bg-[#2B4BFF]"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="font-mono-tech inline-flex items-center gap-1.5 border border-[#D9DCE1]/25 px-3.5 py-2 text-[11px] tracking-wider text-[#F2F2F2] uppercase transition-colors hover:border-[#2B4BFF] hover:bg-[#2B4BFF]"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Center 3D Chrome Chess Queen */}
        <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-4">
          <div className="relative flex h-[340px] w-full items-center justify-center sm:h-[460px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#2B4BFF]/18 blur-[90px]"
            />
            <ChromeQueenCanvas className="h-full w-full" />
          </div>
        </div>

        {/* Right Giant Serif Display Name */}
        <div className="order-3 text-left lg:col-span-4 lg:text-right">
          <MaskedLineReveal
            lineClassName="font-editorial text-[clamp(3.6rem,7vw,6.2rem)] leading-[0.9] tracking-[-0.02em]"
            lines={[
              <span key="n1" className="text-chrome">
                Lakshya
              </span>,
              <span key="n2" className="italic text-[#F2F2F2]">
                Saxena<span className="text-[#2B4BFF]">.</span>
              </span>,
            ]}
          />
          <div className="font-mono-tech mt-5 text-[11px] tracking-[0.2em] text-[#8A8D93] uppercase">
            27.35M+ AI AUDIO VIEWS · OFFLINE AI · D2C SYSTEMS
          </div>
        </div>
      </div>

      {/* Bottom Scroll Trigger */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-8">
        <button
          type="button"
          onClick={onFirstMove}
          className="font-mono-tech group inline-flex items-center gap-2.5 text-xs tracking-[0.2em] text-[#D9DCE1] uppercase transition-colors hover:text-[#2B4BFF]"
        >
          <span>Scroll to make the first move</span>
          <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
        </button>

        <span className="font-mono-tech hidden text-[10px] tracking-[0.2em] text-[#8A8D93] uppercase sm:inline">
          WHITE TO PLAY · 1. E4
        </span>
      </div>
    </section>
  );
}
