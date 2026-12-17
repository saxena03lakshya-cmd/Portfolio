"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { TrendingUp } from "lucide-react";
import { ScatterItem } from "@/components/decker/ScatterItem";

const Growth3DBars = dynamic(
  () => import("@/components/decker/Studio3DObjects").then((m) => m.Growth3DBars),
  { ssr: false }
);

const STAGES = [
  {
    id: "g1",
    num: "01",
    title: "Zero-leak foundations",
    question: "“Does it work offline & survive real inputs?”",
    metric: "0% Cloud",
    badgeClass: "keycap-dark",
    x: 90,
    y: 195,
    detail:
      "Built FRIDAY (macOS local voice daemon), WardGuard (CPU-only multilingual clinical PII firewall, CONTRACT OK), and an offline Eclipse coding assistant.",
  },
  {
    id: "g2",
    num: "02",
    title: "Production web & D2C",
    question: "“Can users trust it with live traffic?”",
    metric: "5,000+ Tests",
    badgeClass: "keycap-blue",
    x: 290,
    y: 155,
    detail:
      "Shipped end-to-end Shopify storefronts & DNS migrations at APEX Fashion Lab alongside AI Learning Companion verified across 5,000+ Vitest cases.",
  },
  {
    id: "g3",
    num: "03",
    title: "3D WebGL & P2P multiplayer",
    question: "“Can multiplayer 3D run with zero servers?”",
    metric: "60fps P2P",
    badgeClass: "keycap-red",
    x: 520,
    y: 105,
    detail:
      "Built Skateboard Arena in Three.js 0.174 and PeerJS WebRTC data channels—delivering real-time multiplayer browser skating with $0 server cost.",
  },
  {
    id: "g4",
    num: "04",
    title: "Enterprise & academic rigor",
    question: "“Do systems hold up under constraints?”",
    metric: "100+ DSA · 8.0 CGPA",
    badgeClass: "keycap-green",
    x: 750,
    y: 42,
    detail:
      "Shipped FileGuard (5-format SQL error classifier), Clinic Management System (Tomcat/MySQL), 100+ HackerRank problems, and Google Student Ambassador leadership.",
  },
];

/**
 * deckerj.com #growth section:
 * Interactive SVG compound curve chart (#1f3dff gradient) + 4 clickable stage cards.
 */
export function GrowthSection() {
  const [activeIdx, setActiveIdx] = useState(3);
  const active = STAGES[activeIdx];

  return (
    <section id="growth" className="scroll-mt-24 border-t border-[#E8E8E4] bg-transparent py-24 transition-colors duration-300 sm:py-32 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Two-Column Header */}
        <ScatterItem index={0} className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(38px,5.2vw,68px)] leading-[0.98] font-normal tracking-[-0.025em] text-[#141414] dark:text-[#F3F4F6]">
              Growth, <em className="italic text-[#7A7A75] dark:text-[#989CA8]">end to end.</em>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#6B6B66] sm:text-base lg:col-span-6 dark:text-[#A1A6B3]">
            I engineer across the full loop—from deterministic local AI models and production Shopify
            infrastructure to Java/SQL backends and WebGL multiplayer systems verified by hard tests.
          </p>
        </ScatterItem>

        {/* Interactive Curve Card */}
        <ScatterItem index={1} className="mt-12 rounded-[28px] border-2 border-[#141414] bg-[#FAFAF9]/90 p-5 shadow-[0_8px_0_#141414] backdrop-blur-md sm:p-8 dark:border-[#2B4BFF] dark:bg-[#0B0D18]/85 dark:shadow-[0_8px_0_#2B4BFF]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold text-[#141414] uppercase dark:text-white">
              <TrendingUp className="h-4 w-4 text-[#1F3DFF]" />
              <span>STAGE {active.num} · {active.title}</span>
            </div>
            <span className={`keycap px-3.5 py-1 text-xs font-bold ${active.badgeClass}`}>
              {active.metric}
            </span>
          </div>

          {/* Responsive Area SVG + Interactive 3D Stage Pillars */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-2xl border border-[#E8E8E4] bg-white p-3 sm:p-4 lg:col-span-7 dark:border-white/10 dark:bg-[#0D1018]">
              <svg viewBox="0 0 840 240" className="h-48 w-full" aria-label="Growth curve">
                <defs>
                  <linearGradient id="jrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1F3DFF" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#1F3DFF" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {[60, 120, 180].map((y) => (
                  <line
                    key={y}
                    x1="20"
                    y1={y}
                    x2="820"
                    y2={y}
                    stroke="#E8E8E4"
                    strokeDasharray="4 4"
                  />
                ))}

                <path
                  d="M 40 215 C 140 205, 210 175, 290 155 C 390 130, 440 120, 520 105 C 620 86, 680 56, 790 36 L 790 225 L 40 225 Z"
                  fill="url(#jrGrad)"
                />

                <path
                  d="M 40 215 C 140 205, 210 175, 290 155 C 390 130, 440 120, 520 105 C 620 86, 680 56, 790 36"
                  fill="none"
                  stroke="#1F3DFF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {STAGES.map((st, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <g
                      key={st.id}
                      onClick={() => setActiveIdx(idx)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={st.x}
                        cy={st.y}
                        r={isActive ? 16 : 11}
                        fill={isActive ? "rgba(31,61,255,0.16)" : "transparent"}
                      />
                      <circle
                        cx={st.x}
                        cy={st.y}
                        r={isActive ? 7 : 5}
                        fill={isActive ? "#1F3DFF" : "#FFFFFF"}
                        stroke="#141414"
                        strokeWidth="2.5"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="lg:col-span-5">
              <Growth3DBars activeIdx={activeIdx} onSelect={setActiveIdx} />
            </div>
          </div>

          {/* 4 Interactive Stage Selector Cards */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((st, idx) => {
              const isActive = idx === activeIdx;
              return (
                <ScatterItem key={st.id} index={idx} className="h-full">
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`h-full w-full rounded-2xl border-2 p-4 text-left transition-all ${
                    isActive
                      ? "border-[#141414] bg-white shadow-[0_5px_0_#141414] dark:border-[#2B4BFF] dark:bg-[#181D2C] dark:shadow-[0_5px_0_#2B4BFF]"
                      : "border-[#E8E8E4] bg-[#F5F5F3]/70 hover:border-[#8C8C87] dark:border-white/10 dark:bg-[#0D1018] dark:hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] font-semibold">
                    <span className="text-[#1F3DFF] dark:text-[#7B95FF]">{st.num}</span>
                    <span className="text-[#6B6B66] dark:text-[#989CA8]">{st.metric}</span>
                  </div>
                  <h3 className="font-ui mt-2 text-base font-bold tracking-tight text-[#141414] dark:text-white">
                    {st.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B6B66] dark:text-[#A1A6B3]">{st.question}</p>
                </button>
                </ScatterItem>
              );
            })}
          </div>

          {/* Active Stage Verified Narrative */}
          <div className="mt-5 rounded-2xl border border-[#E8E8E4] bg-white px-5 py-3.5 text-sm leading-relaxed text-[#141414] dark:border-white/10 dark:bg-[#0D1018] dark:text-[#E5E7EB]">
            <strong className="font-mono-tech mr-2 text-xs text-[#1F3DFF] uppercase">
              VERIFIED:
            </strong>
            {active.detail}
          </div>
        </ScatterItem>
      </div>
    </section>
  );
}
