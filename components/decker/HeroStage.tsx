"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { PixelPortrait } from "@/components/decker/PixelPortrait";
import { ScatterItem } from "@/components/decker/ScatterItem";

const FLOATING_GLYPHS = [
  { text: "5,000+ Vitest", x: "8%", y: "22%", rot: -8 },
  { text: "Ollama // 7B", x: "78%", y: "20%", rot: 6 },
  { text: "whisper.cpp", x: "11%", y: "52%", rot: 4 },
  { text: "PeerJS · WebRTC", x: "76%", y: "48%", rot: -5 },
  { text: "Next.js 16", x: "14%", y: "78%", rot: -6 },
  { text: "Three.js · GLSL", x: "74%", y: "76%", rot: 7 },
  { text: "Shopify Liquid", x: "24%", y: "34%", rot: 3 },
  { text: "CONTRACT OK", x: "66%", y: "32%", rot: -4 },
];

const PORTRAITS = [
  { id: "beach", src: "/images/portrait-beach.jpg", label: "Coast" },
  { id: "horizon", src: "/images/portrait-horizon.jpg", label: "Horizon" },
  { id: "stone", src: "/images/portrait-stone.jpg", label: "Goa" },
];

interface HeroStageProps {
  onScrollDown: () => void;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

/**
 * deckerj.com-inspired Hero Stage:
 * - Instrument Serif + Plus Jakarta Sans editorial typography
 * - Crisp quantized PixelPortrait with hover liquid-glass lens reveal & pixel density switcher
 * - Framed symmetrically by two live Three.js/R3F 3D studio widgets
 */
export function HeroStage({ onScrollDown, leftSlot, rightSlot }: HeroStageProps) {
  const [portraitIdx, setPortraitIdx] = useState(0);
  const [pixelSize, setPixelSize] = useState<10 | 16 | 24>(16);
  const [fullReveal, setFullReveal] = useState(false);
  const [saidHi, setSaidHi] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-transparent pt-28 pb-10 transition-colors duration-300"
    >
      {/* Floating radial-masked background code glyphs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          maskImage:
            "radial-gradient(ellipse 30% 42% at 50% 60%, transparent 45%, rgba(0,0,0,0.45) 75%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 30% 42% at 50% 60%, transparent 45%, rgba(0,0,0,0.45) 75%, #000 100%)",
        }}
      >
        {FLOATING_GLYPHS.map((g) => (
          <span
            key={g.text}
            style={{ left: g.x, top: g.y, transform: `rotate(${g.rot}deg)` }}
            className="font-mono-tech absolute text-xs font-medium text-[#C8C8C2] dark:text-[#3A3F54]"
          >
            {g.text}
          </span>
        ))}
      </div>

      {/* Centered Editorial Display Headline */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <ScatterItem index={0}>
          <h1 className="font-display text-[clamp(44px,6.4vw,84px)] leading-[0.95] font-normal tracking-[-0.025em] text-[#141414] dark:text-[#F3F4F6]">
            I build <em className="italic text-[#1F3DFF] dark:text-[#5B78FF]">AI systems</em>,
            <br />
            <span className="text-[#7A7A75] dark:text-[#989CA8]">
              ship code &amp; <em className="italic text-[#141414] dark:text-[#F3F4F6]">3D web</em>.
            </span>
          </h1>
        </ScatterItem>
        <ScatterItem index={1}>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#63635E] sm:text-base dark:text-[#A1A6B3]">
            Full-Stack Developer at <strong className="font-semibold text-[#141414] dark:text-white">APEX Fashion Lab</strong>{" "}
            · Offline AI &amp; WebGL Engineer, still hands-on.
          </p>
        </ScatterItem>
      </div>

      {/* Centered Portrait Stage + Optional Interactive 3D Companion */}
      <div className="relative z-10 mx-auto mt-6 flex w-full max-w-5xl flex-col items-center px-4">
        <div className="relative flex w-full items-center justify-center">
          {/* Interactive "Hi, I'm LS" Sticker with Waving Hand SVG */}
          <button
            type="button"
            onClick={() => setSaidHi((prev) => !prev)}
            style={{ ["--kr" as string]: "-6deg" }}
            className="kick-pill say absolute -top-3 left-3 z-30 cursor-pointer gap-2 text-sm sm:left-16 md:left-24"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
              <path
                d="M7 13V6.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V11m0-3.5a1.5 1.5 0 0 1 3 0V12m0-2a1.5 1.5 0 0 1 3 0v5.5a5.5 5.5 0 0 1-5.5 5.5h-1.2a5.5 5.5 0 0 1-4.8-2.8L4.5 13a1.5 1.5 0 0 1 2.6-1.5L7 13Z"
                fill="#FFD24C"
                stroke="#141414"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span>{saidHi ? "BLR · Open to UAE ✦" : "Hi, I'm LS"}</span>
          </button>

          {/* Handwritten Formal Name Callout */}
          <div className="pointer-events-none absolute top-6 right-2 z-30 hidden rotate-3 text-left sm:right-10 md:block lg:right-16">
            <div className="font-display text-2xl leading-tight text-[#141414] dark:text-[#F3F4F6]">
              Lakshya Saxena
              <span className="font-ui block text-xs font-medium text-[#7A7A75] dark:text-[#989CA8]">
                , if we&apos;re being formal
              </span>
            </div>
            <svg viewBox="0 0 108 44" className="mt-1 h-8 w-20 stroke-[#141414] dark:stroke-[#F3F4F6]" fill="none" strokeWidth="2.2">
              <path d="M98 6C82 26 48 34 8 24m0 0 10-7m9 7 8 9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* 3D Floating Companion Slots (Desktop) */}
          {leftSlot && (
            <ScatterItem index={3} className="absolute bottom-6 left-4 z-20 hidden lg:block">
              {leftSlot}
            </ScatterItem>
          )}
          {rightSlot && (
            <ScatterItem index={4} className="absolute right-4 bottom-6 z-20 hidden lg:block">
              {rightSlot}
            </ScatterItem>
          )}

          {/* Pixelated Portrait Card */}
          <ScatterItem index={2}>
            <PixelPortrait
              src={PORTRAITS[portraitIdx].src}
              alt="Lakshya Saxena pixelated portrait"
              blockSize={pixelSize}
              fullReveal={fullReveal}
              className="aspect-[1120/1500] w-[min(78vw,340px)] rounded-[36px] border-2 border-[#141414] shadow-[0_14px_0_#141414,0_28px_60px_rgba(0,0,0,0.12)] sm:w-[360px] dark:border-[#2B4BFF] dark:shadow-[0_14px_0_#2B4BFF,0_28px_60px_rgba(0,0,0,0.55)]"
            >
            {/* Pixel Size Selector */}
            <div className="absolute top-3 right-3 z-20 flex gap-1 rounded-full border border-[#141414]/20 bg-white/85 p-0.5 backdrop-blur-sm">
              {([10, 16, 24] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => {
                    setPixelSize(sz);
                    setFullReveal(false);
                  }}
                  className={`rounded-full px-2 py-0.5 font-mono-tech text-[9px] font-bold ${
                    pixelSize === sz && !fullReveal
                      ? "bg-[#1F3DFF] text-white"
                      : "text-[#63635E] hover:text-[#141414]"
                  }`}
                >
                  {sz}px
                </button>
              ))}
            </div>

            {/* Bottom Controls */}
            <div className="absolute right-3 bottom-3 left-3 z-20 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setFullReveal((v) => !v)}
                className="keycap px-3 py-1 font-mono-tech text-[10px] font-bold text-[#141414] uppercase"
              >
                {fullReveal ? "Pixelate" : "Reveal"}
              </button>
              <button
                type="button"
                onClick={() => setPortraitIdx((i) => (i + 1) % PORTRAITS.length)}
                className="keycap keycap-dark px-3 py-1 font-mono-tech text-[10px] uppercase"
              >
                {PORTRAITS[portraitIdx].label} · Swap
              </button>
            </div>
            </PixelPortrait>
          </ScatterItem>
        </div>
      </div>

      {/* Scroll Down Prompt */}
      <div className="relative z-10 mt-6 flex flex-col items-center gap-1.5">
        <button
          type="button"
          onClick={onScrollDown}
          className="font-mono-tech inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-[#63635E] uppercase transition-colors hover:text-[#1F3DFF] dark:text-[#989CA8] dark:hover:text-[#5B78FF]"
        >
          <span>Hover pixelated portrait to reveal · Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
