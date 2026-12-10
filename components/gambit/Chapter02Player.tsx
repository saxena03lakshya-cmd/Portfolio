"use client";

import { ORIGIN_STORY_BEATS } from "@/content/content";
import { AsciiDitherCanvas } from "@/components/shaders/AsciiDitherCanvas";
import { RippleDistortionImage } from "@/components/shaders/RippleDistortionImage";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";

/**
 * 02 THE PLAYER:
 * Portrait rendered in ASCII dissolving into optical clarity + 4 line-by-line story beats
 * + secondary "MOVE TO STIR" fluid ripple portrait.
 */
export function Chapter02Player() {
  return (
    <section
      id="player"
      className="relative border-b border-[#D9DCE1]/15 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#D9DCE1]/15 pb-6">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#8A8D93] uppercase">
              <span className="electric-pixel" />
              02 // THE PLAYER — ORIGIN STORY
            </div>
            <MaskedLineReveal
              lineClassName="font-editorial text-4xl leading-[0.95] text-[#F2F2F2] sm:text-6xl"
              lines={[
                <span key="p1">
                  A <em className="italic text-[#2B4BFF]">frequency</em> becomes a form.
                </span>,
              ]}
            />
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#8A8D93] uppercase">
            ASCII DISSOLVE + FLUID STIR
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: ASCII Dissolve Portrait */}
          <div className="lg:col-span-5" data-cursor="STIR">
            <div className="font-mono-tech mb-2 flex items-center justify-between text-[10px] tracking-[0.2em] text-[#8A8D93] uppercase">
              <span>PORTRAIT 01 · HOVER TO RESOLVE &amp; GLITCH</span>
              <span className="text-[#2B4BFF]"> .:-=+*#%@</span>
            </div>
            <AsciiDitherCanvas
              imageSrc="/images/portrait-horizon.jpg"
              alt="Lakshya Saxena silhouette by the sea rendered in ASCII dither"
              className="aspect-[3/4] w-full"
            />
          </div>

          {/* Right: 4 Story Beats + "MOVE TO STIR" Fluid Portrait */}
          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-5">
              {ORIGIN_STORY_BEATS.map((beat, idx) => (
                <div
                  key={beat}
                  className="border-l-2 border-[#D9DCE1]/20 pl-5 transition-colors hover:border-[#2B4BFF]"
                >
                  <MaskedLineReveal
                    delay={idx * 0.06}
                    lineClassName="text-base leading-relaxed text-[#D9DCE1] sm:text-lg"
                    lines={[<span key={idx}>{beat}</span>]}
                  />
                </div>
              ))}
            </div>

            {/* Fluid Stir Portrait (Keltic "MOVE TO STIR" reference) */}
            <div className="border border-[#D9DCE1]/15 bg-[#0D0F15] p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] uppercase">
                <span className="text-[#8A8D93]">SPECIMEN 02 // PORTRAIT_COAST.JPG</span>
                <span className="bg-[#2B4BFF] px-2 py-0.5 text-white">MOVE TO STIR</span>
              </div>
              <div data-cursor="STIR">
                <RippleDistortionImage
                  src="/images/portrait-beach.jpg"
                  alt="Lakshya Saxena coastal portrait with interactive fluid ripple"
                  className="aspect-[16/10] w-full border border-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
