"use client";

import { useState } from "react";
import { Building2, Cpu, Disc3, Headphones, Rocket } from "lucide-react";

interface ChipDetail {
  id: string;
  label: string;
  fact: string;
}

const CHIP_FACTS: Record<string, ChipDetail> = {
  apex: {
    id: "apex",
    label: "APEX Fashion Lab · Core Tech Team",
    fact: "Building end-to-end Shopify storefronts, DNS & redirect migrations, production debugging & GenAI content pipelines. Awarded Certificate of Recognition.",
  },
  nanu: {
    id: "nanu",
    label: "Nanu Sonic Tones & Vibes Tones India",
    fact: "Two self-built YouTube channels reaching 27,353,138 views & 38,330+ subscribers across 2,959 uploads in 20+ Indian languages.",
  },
  zuzuvi: {
    id: "zuzuvi",
    label: "ZUZUVI · Founder's Office (6 Months)",
    fact: "Partnered directly with the founder on multi-department operations, client delivery, and senior stakeholder alignment.",
  },
  listen: {
    id: "listen",
    label: "Listen · Offline Voice & Regional Nuance",
    fact: "From whisper.cpp local speech-to-text on macOS (FRIDAY) to crafting native-dialect hooks across 20+ Indic languages.",
  },
  build: {
    id: "build",
    label: "Build · Deterministic Systems",
    fact: "Co-engineered WardGuard (CPU-only multilingual clinical PII firewall, CONTRACT OK) and AI Learning Companion (5,000+ Vitest cases).",
  },
  ship: {
    id: "ship",
    label: "Ship · Full-Stack & Production Code",
    fact: "Next.js App Router, Three.js / WebGL, Java Servlets & MySQL, Apache Tomcat, and zero-drop Shopify deployments.",
  },
  scale: {
    id: "scale",
    label: "27.35M+ Listeners Worldwide",
    fact: "49 uploads passed 100K views, 10 passed 500K, top Short hit 1.71M (Rajasthani), and top song reached 996.8K (Assamese).",
  },
};

interface IntroBioProps {
  onOpenCaseStudy?: (pieceId: string) => void;
}

/**
 * deckerj.com #about section:
 * Large centered Bricolage Grotesque bio with inline tactile company chips & tilted sticker pills.
 */
export function IntroBio({ onOpenCaseStudy }: IntroBioProps) {
  const [activeFact, setActiveFact] = useState<ChipDetail>(CHIP_FACTS.apex);

  return (
    <section
      id="about"
      className="border-t border-[#E8E8E4] bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-8">
        <h2 className="font-display text-[clamp(28px,4.2vw,54px)] leading-[1.18] font-extrabold tracking-[-0.03em] text-[#141414]">
          <span className="block text-[clamp(22px,2.8vw,36px)] font-bold text-[#141414]">
            I engineer at{" "}
            <button
              type="button"
              onClick={() => {
                setActiveFact(CHIP_FACTS.apex);
                onOpenCaseStudy?.("piece-skate-arena");
              }}
              className="keycap mx-1 inline-flex h-10 -rotate-2 px-4 text-base font-bold text-[#141414] hover:rotate-0"
            >
              <Building2 className="h-4 w-4 text-[#1F3DFF]" />
              APEX Fashion Lab
            </button>{" "}
            and run{" "}
            <button
              type="button"
              onClick={() => {
                setActiveFact(CHIP_FACTS.nanu);
                onOpenCaseStudy?.("piece-audio-engine");
              }}
              className="keycap mx-1 inline-flex h-10 rotate-1 px-4 text-base font-bold text-[#141414] hover:rotate-0"
            >
              <Disc3 className="h-4 w-4 text-[#1F3DFF]" />
              Nanu Sonic Tones
            </button>
            ,{" "}
            <span className="text-[#8C8C87]">
              previously{" "}
              <button
                type="button"
                onClick={() => setActiveFact(CHIP_FACTS.zuzuvi)}
                className="keycap mx-1 inline-flex h-9 -rotate-1 px-3.5 text-sm font-bold text-[#141414] hover:rotate-0"
              >
                ZUZUVI
              </button>
              .
            </span>
          </span>

          <span className="mt-8 block">
            I{" "}
            <button
              type="button"
              onClick={() => setActiveFact(CHIP_FACTS.listen)}
              style={{ ["--kr" as string]: "-3deg" }}
              className="kick-pill mx-1 cursor-pointer align-middle"
            >
              <Headphones className="mr-1.5 h-4 w-4 text-[#1F3DFF]" />
              listen
            </button>{" "}
            <span className="text-[#8C8C87]">to users &amp; pipelines,</span>
          </span>

          <span className="mt-2 block">
            <button
              type="button"
              onClick={() => setActiveFact(CHIP_FACTS.build)}
              style={{ ["--kr" as string]: "2deg" }}
              className="kick-pill mx-1 cursor-pointer align-middle"
            >
              <Cpu className="mr-1.5 h-4 w-4 text-[#1F3DFF]" />
              think
            </button>{" "}
            <span className="text-[#8C8C87]">systems first,</span>
          </span>

          <span className="mt-2 block">
            <span className="text-[#8C8C87]">and</span>{" "}
            <button
              type="button"
              onClick={() => setActiveFact(CHIP_FACTS.ship)}
              style={{ ["--kr" as string]: "-2deg" }}
              className="keycap keycap-blue mx-1 inline-flex h-11 -rotate-2 px-5 text-lg font-bold hover:rotate-0"
            >
              <Rocket className="h-4 w-4" />
              ship
            </button>{" "}
            <span className="text-[#8C8C87]">the AI &amp; the full-stack code</span>
          </span>

          <span className="mt-2 block">
            <span className="text-[#8C8C87]">to</span>{" "}
            <button
              type="button"
              onClick={() => setActiveFact(CHIP_FACTS.scale)}
              className="keycap keycap-green mx-1 inline-flex h-11 rotate-2 px-5 text-lg font-bold hover:rotate-0"
            >
              27.35M+
            </button>{" "}
            <span className="text-[#8C8C87]">listeners worldwide.</span>
          </span>
        </h2>

        {/* Interactive Fact Drawer Pill */}
        <div className="mx-auto mt-10 max-w-2xl rounded-[24px] border-2 border-[#141414] bg-[#F5F5F3] px-6 py-4 text-left shadow-[0_5px_0_#141414]">
          <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#1F3DFF] uppercase">
            {activeFact.label}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#141414]">{activeFact.fact}</p>
        </div>
      </div>
    </section>
  );
}
