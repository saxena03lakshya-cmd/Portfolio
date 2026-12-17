"use client";

import { useState } from "react";
import { Building2, GraduationCap, ShieldCheck } from "lucide-react";
import { ScatterItem } from "@/components/decker/ScatterItem";
import {
  TactileBrainIcon,
  TactileEarIcon,
  TactileRocketIcon,
} from "@/components/decker/DeckerIcons";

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
  pwioi: {
    id: "pwioi",
    label: "PWIOI, Medhavi Skills University · B.Tech CSE",
    fact: "B.Tech Computer Science Engineering (2025–2029, CGPA 8.0/10) and Google Student Ambassador leading campus developer engagement.",
  },
  zuzuvi: {
    id: "zuzuvi",
    label: "ZUZUVI · Founder's Office (6 Months)",
    fact: "Partnered directly with the founder on multi-department operations, client delivery, and senior stakeholder alignment.",
  },
  listen: {
    id: "listen",
    label: "Listen · Offline Voice Systems",
    fact: "Engineered FRIDAY with whisper.cpp local speech-to-text, Ollama reasoning, and Kokoro ONNX voice synthesis running offline on macOS.",
  },
  build: {
    id: "build",
    label: "Build · Deterministic AI & Privacy",
    fact: "Co-engineered WardGuard (CPU-only multilingual clinical PII firewall, CONTRACT OK) and AI Learning Companion (5,000+ Vitest cases).",
  },
  ship: {
    id: "ship",
    label: "Ship · Full-Stack & Production Code",
    fact: "Next.js App Router, Three.js / WebGL, Java Servlets & MySQL, Apache Tomcat, and zero-drop Shopify deployments.",
  },
  scale: {
    id: "scale",
    label: "5,000+ Automated Test Cases",
    fact: "Verified AI Learning Companion across 5 Vitest suites covering 5,000+ state, fuzz, logical, and API timeout assertions.",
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
      className="scroll-mt-24 border-t border-[#E8E8E4] bg-transparent py-24 transition-colors duration-300 sm:py-32 dark:border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-8">
        <h2 className="font-display text-[clamp(34px,4.8vw,64px)] leading-[1.12] font-normal tracking-[-0.02em] text-[#141414] dark:text-[#F3F4F6]">
          <ScatterItem index={0}>
            <span className="font-ui block text-[clamp(18px,2.2vw,26px)] font-semibold tracking-tight text-[#141414] dark:text-[#F3F4F6]">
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
            and study CSE at{" "}
            <button
              type="button"
              onClick={() => {
                setActiveFact(CHIP_FACTS.pwioi);
                onOpenCaseStudy?.("piece-wardguard");
              }}
              className="keycap mx-1 inline-flex h-10 rotate-1 px-4 text-base font-bold text-[#141414] hover:rotate-0"
            >
              <GraduationCap className="h-4 w-4 text-[#1F3DFF]" />
              PWIOI · Google Ambassador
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
          </ScatterItem>

          <ScatterItem index={1}>
          <span className="mt-8 block">
            I{" "}
            <button
              type="button"
              onClick={() => setActiveFact(CHIP_FACTS.listen)}
              style={{ ["--kr" as string]: "-3deg" }}
              className="kick-pill mx-1 cursor-pointer align-middle"
            >
              <TactileEarIcon className="mr-1.5 h-5 w-5" />
              listen
            </button>{" "}
            <span className="italic text-[#7A7A75]">to users &amp; constraints,</span>
          </span>
          </ScatterItem>

          <ScatterItem index={2}>
          <span className="mt-2 block">
            <button
              type="button"
              onClick={() => setActiveFact(CHIP_FACTS.build)}
              style={{ ["--kr" as string]: "2deg" }}
              className="kick-pill mx-1 cursor-pointer align-middle"
            >
              <TactileBrainIcon className="mr-1.5 h-5 w-5" />
              think
            </button>{" "}
            <span className="text-[#8C8C87]">systems first,</span>
          </span>
          </ScatterItem>

          <ScatterItem index={3}>
          <span className="mt-2 block">
            <span className="text-[#8C8C87]">and</span>{" "}
            <button
              type="button"
              onClick={() => setActiveFact(CHIP_FACTS.ship)}
              style={{ ["--kr" as string]: "-2deg" }}
              className="keycap keycap-blue mx-1 inline-flex h-11 -rotate-2 px-5 text-lg font-bold hover:rotate-0"
            >
              <TactileRocketIcon className="h-5 w-5" />
              ship
            </button>{" "}
            <span className="text-[#8C8C87]">offline AI &amp; full-stack code</span>
          </span>
          </ScatterItem>

          <ScatterItem index={4}>
          <span className="mt-2 block">
            <span className="text-[#8C8C87]">with</span>{" "}
            <button
              type="button"
              onClick={() => setActiveFact(CHIP_FACTS.scale)}
              className="keycap keycap-green mx-1 inline-flex h-11 rotate-2 px-5 text-lg font-bold hover:rotate-0"
            >
              <ShieldCheck className="h-4 w-4" />
              5,000+
            </button>{" "}
            <span className="text-[#8C8C87]">verified test assertions.</span>
          </span>
          </ScatterItem>
        </h2>

        {/* Interactive Fact Drawer Pill */}
        <ScatterItem index={5}>
        <div className="mx-auto mt-10 max-w-2xl rounded-[24px] border-2 border-[#141414] bg-[#F5F5F3]/90 px-6 py-4 text-left shadow-[0_5px_0_#141414] backdrop-blur-md dark:border-[#2B4BFF] dark:bg-[#0B0D18]/85 dark:shadow-[0_5px_0_#2B4BFF]">
          <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#1F3DFF] uppercase dark:text-[#7B95FF]">
            {activeFact.label}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#141414] dark:text-[#E5E7EB]">{activeFact.fact}</p>
        </div>
        </ScatterItem>
      </div>
    </section>
  );
}
