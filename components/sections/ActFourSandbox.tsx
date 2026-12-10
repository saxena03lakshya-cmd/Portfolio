"use client";

import { useRef } from "react";
import { ArrowUpRight, Award, Disc3, Sparkles } from "lucide-react";
import { SANDBOX_ITEMS, TOP_AUDIO_CATALOG } from "@/data/portfolio";
import { RippleDistortionImage } from "@/components/shaders/RippleDistortionImage";
import { DraggableBadge } from "@/components/ui/DraggableBadge";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";

/**
 * Act IV: Clean Light-Mode Shift (#F4F4F0) showcasing creative experiments,
 * visual portrait specimen, leadership/certifications, and verified Suno AI audio catalog.
 */
export function ActFourSandbox() {
  const sandboxRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="act-4"
      ref={sandboxRef}
      className="bg-micro-grid-light relative bg-[#F4F4F0] py-24 text-[#08080A] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#08080A]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#52525E] uppercase">
              <span className="pixel-block" />
              <span>ACT IV // 04 — CREATIVE SANDBOX (PAPER MODE #F4F4F0)</span>
            </div>
            <MaskedLineReveal
              lineClassName="font-editorial text-4xl leading-[0.98] tracking-tight text-[#08080A] sm:text-6xl"
              lines={[
                <span key="s1">
                  Visual <em className="italic text-[#0044FF]">experiments</em>,
                </span>,
                <span key="s2">sound &amp; campus leadership.</span>,
              ]}
            />
          </div>

          <DraggableBadge
            label="PAPER PALETTE // #F4F4F0"
            sublabel="DRAG ME"
            variant="cobalt"
            initialRotate={-2}
            constraintsRef={sandboxRef}
          />
        </div>

        {/* Visual Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Portrait Specimen Card (Tall) */}
          <div className="flex flex-col justify-between border border-[#08080A]/15 bg-white p-4 shadow-sm md:col-span-5 md:row-span-2">
            <div>
              <div className="font-mono-tech mb-3 flex items-center justify-between text-[10px] tracking-[0.18em] text-[#52525E] uppercase">
                <span>{SANDBOX_ITEMS[0].code}</span>
                <span className="bg-[#0044FF] px-2 py-0.5 text-white">RIPPLE SHADER</span>
              </div>
              <RippleDistortionImage
                src={SANDBOX_ITEMS[0].image ?? "/images/portrait-stone.jpg"}
                alt={SANDBOX_ITEMS[0].title}
                className="aspect-[3/4] w-full border border-[#08080A]/15"
              />
            </div>
            <div className="mt-4">
              <h3 className="font-editorial text-2xl text-[#08080A]">
                {SANDBOX_ITEMS[0].title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#52525E]">
                {SANDBOX_ITEMS[0].detail}
              </p>
            </div>
          </div>

          {/* Google Student Ambassador Wide Card */}
          <div className="flex flex-col justify-between border border-[#08080A]/15 bg-white p-6 shadow-sm md:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#52525E] uppercase">
                {SANDBOX_ITEMS[1].code} · {SANDBOX_ITEMS[1].kind}
              </span>
              <span className="font-mono-tech bg-[#0044FF] px-2.5 py-0.5 text-[10px] font-semibold text-white uppercase">
                {SANDBOX_ITEMS[1].metric}
              </span>
            </div>
            <div className="mt-6">
              <h3 className="font-editorial text-3xl text-[#08080A] sm:text-4xl">
                {SANDBOX_ITEMS[1].title}
              </h3>
              <p className="font-mono-tech mt-1 text-xs text-[#0044FF]">
                {SANDBOX_ITEMS[1].subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#3F3F46]">
                {SANDBOX_ITEMS[1].detail}
              </p>
            </div>
          </div>

          {/* Yugaantar DevForge Square Card */}
          <div className="flex flex-col justify-between border border-[#08080A]/15 bg-[#08080A] p-6 text-[#F4F4F0] md:col-span-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#9A9AA6]">
                {SANDBOX_ITEMS[2].code}
              </span>
              <Sparkles className="h-4 w-4 text-[#0044FF]" />
            </div>
            <div className="mt-6">
              <div className="font-mono-tech text-[10px] text-[#6E9BFF]">
                {SANDBOX_ITEMS[2].metric}
              </div>
              <h3 className="font-editorial mt-1 text-2xl text-white">
                {SANDBOX_ITEMS[2].title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#B4B4C0]">
                {SANDBOX_ITEMS[2].detail}
              </p>
            </div>
            {SANDBOX_ITEMS[2].href && (
              <a
                href={SANDBOX_ITEMS[2].href}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech mt-5 inline-flex items-center gap-1 text-[11px] text-[#6E9BFF] uppercase hover:underline"
              >
                View Repo <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* Certifications Square Card */}
          <div className="flex flex-col justify-between border border-[#08080A]/15 bg-white p-6 shadow-sm md:col-span-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#52525E]">
                {SANDBOX_ITEMS[3].code}
              </span>
              <Award className="h-4 w-4 text-[#0044FF]" />
            </div>
            <div className="mt-5">
              <h3 className="font-editorial text-2xl text-[#08080A]">
                {SANDBOX_ITEMS[3].title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#3F3F46]">
                {SANDBOX_ITEMS[3].detail}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="font-mono-tech border border-[#08080A]/15 px-2 py-0.5 text-[10px]">
                APEX Recognition
              </span>
              <span className="font-mono-tech border border-[#08080A]/15 px-2 py-0.5 text-[10px]">
                Cyfrin Blockchain
              </span>
              <span className="font-mono-tech bg-[#0044FF] px-2 py-0.5 text-[10px] text-white">
                HackerRank 100+
              </span>
            </div>
          </div>

          {/* Pixel Plaza Skate Full-Width Accent Card */}
          <div className="flex flex-col justify-between border border-[#08080A]/15 bg-white p-6 shadow-sm md:col-span-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="font-mono-tech flex items-center gap-2 text-[10px] tracking-[0.18em] text-[#0044FF] uppercase">
                <span>{SANDBOX_ITEMS[4].code}</span>
                <span>·</span>
                <span>{SANDBOX_ITEMS[4].metric}</span>
              </div>
              <h3 className="font-editorial mt-2 text-3xl text-[#08080A]">
                {SANDBOX_ITEMS[4].title}
              </h3>
              <p className="mt-1.5 text-sm text-[#3F3F46]">{SANDBOX_ITEMS[4].detail}</p>
            </div>
            {SANDBOX_ITEMS[4].href && (
              <a
                href={SANDBOX_ITEMS[4].href}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech mt-4 inline-flex shrink-0 items-center gap-2 bg-[#08080A] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0044FF] lg:mt-0"
              >
                Launch 3D Skate Park
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Verified AI Audio & Dubbing Discography Ledger */}
        <div className="mt-14 border border-[#08080A]/15 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#08080A]/15 pb-4">
            <div className="flex items-center gap-3">
              <Disc3 className="h-5 w-5 text-[#0044FF]" />
              <div>
                <h3 className="font-editorial text-2xl text-[#08080A] sm:text-3xl">
                  AI Audio &amp; Localization Top Releases
                </h3>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#52525E] uppercase">
                  SUNO AI + REGIONAL SOUND DESIGN · 27,353,138 COMBINED VIEWS (AS OF 28 NOV 2026)
                </p>
              </div>
            </div>
            <span className="font-mono-tech bg-[#0044FF] px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase">
              49 UPLOADS &gt; 100K VIEWS
            </span>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="font-mono-tech border-b border-[#08080A]/15 text-[10px] tracking-[0.18em] text-[#52525E] uppercase">
                  <th className="py-3 pr-4">RELEASE TITLE</th>
                  <th className="py-3 pr-4">CHANNEL</th>
                  <th className="py-3 pr-4">LANGUAGE</th>
                  <th className="py-3 pr-4">FORMAT</th>
                  <th className="py-3 pr-4 text-right">VIEWS</th>
                  <th className="py-3 text-right">LINK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#08080A]/10 text-sm">
                {TOP_AUDIO_CATALOG.map((track) => (
                  <tr key={track.url} className="transition-colors hover:bg-[#F4F4F0]/70">
                    <td className="py-3.5 pr-4 font-medium text-[#08080A]">{track.title}</td>
                    <td className="font-mono-tech py-3.5 pr-4 text-xs text-[#52525E]">
                      {track.channel}
                    </td>
                    <td className="font-mono-tech py-3.5 pr-4 text-xs text-[#0044FF]">
                      {track.language}
                    </td>
                    <td className="font-mono-tech py-3.5 pr-4 text-xs text-[#52525E]">
                      {track.format}
                    </td>
                    <td className="font-mono-tech py-3.5 pr-4 text-right text-xs font-semibold text-[#08080A]">
                      {track.views}
                    </td>
                    <td className="py-3.5 text-right">
                      <a
                        href={track.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-tech inline-flex items-center gap-1 border border-[#08080A]/20 px-2.5 py-1 text-[10px] uppercase transition-colors hover:border-[#0044FF] hover:bg-[#0044FF] hover:text-white"
                      >
                        Play <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
