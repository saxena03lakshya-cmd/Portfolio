"use client";

import { useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { AsciiDitherCanvas } from "@/components/shaders/AsciiDitherCanvas";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";
import { DraggableBadge } from "@/components/ui/DraggableBadge";

interface PrologueHeroProps {
  onExploreWorks: () => void;
}

const PORTRAITS = [
  { id: "horizon", label: "HORIZON // 01", src: "/images/portrait-horizon.jpg" },
  { id: "beach", label: "COAST // 02", src: "/images/portrait-beach.jpg" },
];

export function PrologueHero({ onExploreWorks }: PrologueHeroProps) {
  const heroBoundsRef = useRef<HTMLElement | null>(null);
  const [portraitIdx, setPortraitIdx] = useState(0);

  return (
    <section
      id="prologue"
      ref={heroBoundsRef}
      className="relative min-h-screen overflow-hidden border-b border-white/10 pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Metadata Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="font-mono-tech flex items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#9A9AA6] uppercase">
            <span className="pixel-block" />
            <span>PROLOGUE // 00 — EDITORIAL TECH-ZINE ISSUE 2026</span>
          </div>
          <div className="font-mono-tech flex items-center gap-3 text-[11px] tracking-[0.18em] text-[#9A9AA6] uppercase">
            <Terminal className="h-3.5 w-3.5 text-[#0044FF]" />
            <span>{PROFILE.location}</span>
          </div>
        </div>

        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="relative z-10 lg:col-span-7">
            <div className="font-mono-tech mb-5 inline-flex items-center gap-2 border border-[#0044FF]/50 bg-[#0044FF]/10 px-3 py-1 text-[11px] tracking-[0.2em] text-[#8CB0FF] uppercase">
              <span>{PROFILE.roleLine}</span>
            </div>

            <MaskedLineReveal
              className="chromatic-target"
              lineClassName="font-editorial text-[clamp(3.1rem,7.2vw,6.4rem)] leading-[0.94] tracking-[-0.02em] text-[#F4F4F0]"
              lines={[
                <span key="l1">Engineering</span>,
                <span key="l2">
                  <em className="italic text-[#7FA6FF]">offline intelligence</em>,
                </span>,
                <span key="l3">
                  spatial web <span className="text-[#0044FF]">&amp;</span>
                </span>,
                <span key="l4">
                  <em className="italic">generative sound</em>.
                </span>,
              ]}
            />

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#B4B4C0] sm:text-lg">
              {PROFILE.statement}
            </p>

            {/* Physics-Draggable Tactile Badges */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <DraggableBadge
                label="OFFLINE AI · FRIDAY"
                sublabel="DRAG ME"
                variant="cobalt"
                initialRotate={-2}
                constraintsRef={heroBoundsRef}
              />
              <DraggableBadge
                label="27.35M+ AUDIO VIEWS"
                sublabel="DRAG ME"
                variant="obsidian"
                initialRotate={1.8}
                constraintsRef={heroBoundsRef}
              />
              <DraggableBadge
                label="3D WEBGL · P2P"
                sublabel="DRAG ME"
                variant="paper"
                initialRotate={-1.2}
                constraintsRef={heroBoundsRef}
              />
            </div>

            {/* Action Bar */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreWorks}
                className="font-mono-tech inline-flex items-center gap-2 bg-[#0044FF] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-all hover:bg-[#1E5AFF]"
              >
                Enter Selected Works
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech inline-flex items-center gap-1.5 border border-white/20 px-5 py-3.5 text-xs tracking-[0.16em] text-white uppercase transition-colors hover:border-[#0044FF] hover:text-[#8CB0FF]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech inline-flex items-center gap-1.5 border border-white/20 px-5 py-3.5 text-xs tracking-[0.16em] text-white uppercase transition-colors hover:border-[#0044FF] hover:text-[#8CB0FF]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Hero Metrics Ledger */}
            <div className="mt-12 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-4">
              {PROFILE.heroStats.map((stat) => (
                <div key={stat.label} className="bg-[#08080A] p-4">
                  <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#9A9AA6] uppercase">
                    {stat.label}
                  </div>
                  <div className="font-editorial mt-1 text-3xl text-white sm:text-4xl">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right ASCII & Dither Shader Portrait Column */}
          <div className="lg:col-span-5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#9A9AA6] uppercase">
                LIVE LUMINANCE ASCII SHADER · HOVER TO DISTURB
              </span>
              <div className="flex gap-1">
                {PORTRAITS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPortraitIdx(idx)}
                    className={`font-mono-tech px-2 py-0.5 text-[10px] uppercase transition-colors ${
                      portraitIdx === idx
                        ? "bg-[#0044FF] text-white"
                        : "border border-white/15 text-[#9A9AA6] hover:text-white"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <AsciiDitherCanvas
              imageSrc={PORTRAITS[portraitIdx].src}
              alt="Lakshya Saxena interactive ASCII dither portrait"
              className="aspect-[3/4] w-full shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            />

            <div className="mt-3 flex items-center justify-between border border-white/10 bg-[#101014] px-3.5 py-2.5">
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#9A9AA6] uppercase">
                GLYPH RAMP: <code className="text-white">&quot; .:-=+*#%@&quot;</code>
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#6E9BFF] uppercase">
                MASK: #0044FF
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
