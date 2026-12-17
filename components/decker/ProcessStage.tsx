"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { GitPullRequest } from "lucide-react";
import { ScatterItem } from "@/components/decker/ScatterItem";

const Process3DCube = dynamic(
  () => import("@/components/decker/Studio3DObjects").then((m) => m.Process3DCube),
  { ssr: false }
);
import {
  TactileBrainIcon,
  TactileBrushIcon,
  TactileChartIcon,
  TactileCheckIcon,
  TactileEarIcon,
} from "@/components/decker/DeckerIcons";

const PROCESS_STEPS = [
  {
    id: "listen",
    label: "Listen",
    icon: TactileEarIcon,
    badge: "STEP 01 // FIELD & USER TELEMETRY",
    caption: "Interview stakeholders, inspect production logs & model system constraints before touching code.",
    scanPct: 12,
  },
  {
    id: "think",
    label: "Think",
    icon: TactileBrainIcon,
    badge: "STEP 02 // DETERMINISTIC ARCHITECTURE",
    caption: "Map failure modes, state machines, Verhoeff/HMAC bounds & latency budgets on paper first.",
    scanPct: 36,
  },
  {
    id: "craft",
    label: "Design & Code",
    icon: TactileBrushIcon,
    badge: "STEP 03 // WIREFRAME → RENDER",
    caption: "Build modular Next.js, Java, Python & Three.js interfaces with zero-bloat shaders.",
    scanPct: 68,
  },
  {
    id: "ship",
    label: "Ship",
    icon: TactileCheckIcon,
    badge: "STEP 04 // ZERO-DROP CUTOVER",
    caption: "Verify automated test suites (5,000+ cases), DNS/redirects, and merge cleanly to production.",
    scanPct: 100,
  },
  {
    id: "measure",
    label: "Measure",
    icon: TactileChartIcon,
    badge: "STEP 05 // TELEMETRY & VERIFICATION",
    caption: "Track real latency, production error logs, and contract tests—then iterate what compounds.",
    scanPct: 100,
  },
];

/**
 * deckerj.com #what section (#eef0ff):
 * 5-step process pills + wireframe-to-rendered browser frame with scan sweep & PR card.
 */
export function ProcessStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [stepIdx, setStepIdx] = useState(2);
  const current = PROCESS_STEPS[stepIdx];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight * 0.4;
      if (total <= 0) return;
      const progress = Math.min(0.99, Math.max(0, (-rect.top + window.innerHeight * 0.25) / total));
      if (rect.top < window.innerHeight * 0.5 && rect.bottom > 100) {
        setStepIdx(Math.min(PROCESS_STEPS.length - 1, Math.floor(progress * PROCESS_STEPS.length)));
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="what"
      ref={sectionRef}
      className="scroll-mt-24 border-t border-[#E8E8E4] bg-[#EEF0FF]/75 py-24 text-[#141414] backdrop-blur-xs transition-colors duration-300 sm:py-32 dark:border-white/10 dark:bg-[#0A0D1C]/65 dark:text-[#F3F4F6]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Heading with live 3D spinning keycap cube */}
        <ScatterItem index={0} className="text-center">
          <h2 className="font-display text-[clamp(38px,5.2vw,68px)] leading-[0.98] font-normal tracking-[-0.025em] text-[#141414] dark:text-[#F3F4F6]">
            <Process3DCube /> Many hats,
            <br />
            <span className="text-[#7A7A75] dark:text-[#989CA8]">
              one job: <em className="italic text-[#141414] dark:text-[#F3F4F6]">systems that work.</em>
            </span>
          </h2>
        </ScatterItem>

        {/* 5-Step Pill Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {PROCESS_STEPS.map((s, idx) => {
            const Icon = s.icon;
            const active = idx === stepIdx;
            const done = idx < stepIdx;
            return (
              <ScatterItem key={s.id} index={idx + 1} className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  className={`keycap h-11 px-4 text-xs font-bold sm:text-sm ${
                    active ? "keycap-blue" : done ? "keycap-dark" : "text-[#141414]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{s.label}</span>
                </button>
                {idx < PROCESS_STEPS.length - 1 && (
                  <span className="hidden h-1 w-6 overflow-hidden rounded-full bg-[#141414]/15 md:block dark:bg-white/15">
                    <span
                      className="block h-full bg-[#1F3DFF] transition-all duration-300"
                      style={{ width: idx < stepIdx ? "100%" : "0%" }}
                    />
                  </span>
                )}
              </ScatterItem>
            );
          })}
        </div>

        {/* Central Browser / Product Frame (cframe) */}
        <ScatterItem index={3} className="relative mx-auto mt-12 max-w-4xl">
          <div className="overflow-hidden rounded-[26px] border-2 border-[#141414] bg-white shadow-[0_12px_0_#141414,0_28px_70px_rgba(31,61,255,0.12)] dark:border-[#2B4BFF] dark:bg-[#131620] dark:shadow-[0_12px_0_#2B4BFF,0_28px_70px_rgba(0,0,0,0.45)]">
            {/* Chrome Window Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#141414] bg-[#F5F5F3] px-5 py-3 dark:border-white/15 dark:bg-[#181C29]">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full border border-[#141414] bg-[#FF5F56]" />
                <span className="h-3 w-3 rounded-full border border-[#141414] bg-[#FFBD2E]" />
                <span className="h-3 w-3 rounded-full border border-[#141414] bg-[#27C93F]" />
                <span className="font-mono-tech ml-2 text-xs text-[#6B6B66]">
                  lakshya.systems // verified build specimen
                </span>
              </div>
              <span className="font-mono-tech rounded-full bg-[#1F3DFF] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-white uppercase">
                {current.badge}
              </span>
            </div>

            {/* Frame Body: Wireframe -> Rendered Scan Sweep */}
            <div className="relative min-h-[340px] overflow-hidden bg-white p-6 sm:p-8 dark:bg-[#131620]">
              {/* Underlying Wireframe Blueprint Grid */}
              <div className="grid grid-cols-1 gap-4 opacity-50 sm:grid-cols-3">
                <div className="rounded-2xl border-2 border-dashed border-[#8C8C87]/50 p-4">
                  <div className="h-3 w-20 rounded bg-[#E8E8E4]" />
                  <div className="mt-4 h-10 w-24 rounded bg-[#E8E8E4]" />
                  <div className="mt-3 h-2 w-full rounded bg-[#E8E8E4]" />
                </div>
                <div className="rounded-2xl border-2 border-dashed border-[#8C8C87]/50 p-4">
                  <div className="h-3 w-24 rounded bg-[#E8E8E4]" />
                  <div className="mt-4 h-10 w-28 rounded bg-[#E8E8E4]" />
                  <div className="mt-3 h-2 w-full rounded bg-[#E8E8E4]" />
                </div>
                <div className="rounded-2xl border-2 border-dashed border-[#8C8C87]/50 p-4">
                  <div className="h-3 w-16 rounded bg-[#E8E8E4]" />
                  <div className="mt-4 h-10 w-20 rounded bg-[#E8E8E4]" />
                  <div className="mt-3 h-2 w-full rounded bg-[#E8E8E4]" />
                </div>
              </div>

              {/* Rendered Production Layer clipped by scan progress */}
              <div
                className="absolute inset-0 bg-white p-6 transition-[clip-path] duration-500 ease-out sm:p-8 dark:bg-[#131620]"
                style={{
                  clipPath: `inset(0 ${100 - current.scanPct}% 0 0)`,
                }}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border-2 border-[#141414] bg-[#F5F5F3] p-5 dark:border-white/15 dark:bg-[#1A1E2B]">
                    <div className="font-mono-tech text-[10px] font-semibold text-[#6B6B66] uppercase dark:text-[#989CA8]">
                      PRODUCTION STACK
                    </div>
                    <div className="font-display mt-2 text-4xl text-[#141414] dark:text-white">
                      60 FPS
                    </div>
                    <div className="mt-1 text-xs text-[#6B6B66] dark:text-[#989CA8]">
                      Three.js P2P + Next.js + Shopify
                    </div>
                  </div>
                  <div className="rounded-2xl border-2 border-[#141414] bg-[#EEF0FF] p-5 dark:border-[#2B4BFF] dark:bg-[#141B38]">
                    <div className="font-mono-tech text-[10px] font-semibold text-[#1F3DFF] uppercase dark:text-[#7B95FF]">
                      OFFLINE AI + PRIVACY
                    </div>
                    <div className="font-display mt-2 text-4xl text-[#141414] dark:text-white">
                      0% Cloud
                    </div>
                    <div className="mt-1 text-xs text-[#6B6B66] dark:text-[#989CA8]">
                      FRIDAY macOS + WardGuard
                    </div>
                  </div>
                  <div className="rounded-2xl border-2 border-[#141414] bg-[#F5F5F3] p-5 dark:border-white/15 dark:bg-[#1A1E2B]">
                    <div className="font-mono-tech text-[10px] font-semibold text-[#6B6B66] uppercase dark:text-[#989CA8]">
                      SOCRATIC TEST SUITE
                    </div>
                    <div className="font-display mt-2 text-4xl text-[#141414] dark:text-white">
                      5,000+
                    </div>
                    <div className="mt-1 text-xs text-[#6B6B66] dark:text-[#989CA8]">
                      Vitest fuzz &amp; state assertions
                    </div>
                  </div>
                </div>

                {/* Annotation Pins */}
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="kick-pill h-8 px-3 text-xs" style={{ ["--kr" as string]: "-2deg" }}>
                    <b className="mr-1 text-[#1F3DFF]">01</b> Zero-drop DNS cutovers
                  </span>
                  <span className="kick-pill h-8 px-3 text-xs" style={{ ["--kr" as string]: "2deg" }}>
                    <b className="mr-1 text-[#1F3DFF]">02</b> Verhoeff Aadhaar guard
                  </span>
                  <span className="kick-pill h-8 px-3 text-xs" style={{ ["--kr" as string]: "-1deg" }}>
                    <b className="mr-1 text-[#1F3DFF]">03</b> 60fps WebRTC P2P
                  </span>
                </div>
              </div>

              {/* Vertical Electric-Blue Scan Line */}
              {current.scanPct < 100 && (
                <div
                  className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[#1F3DFF] shadow-[0_0_16px_#1F3DFF] transition-all duration-500"
                  style={{ left: `${current.scanPct}%` }}
                />
              )}

              {/* Pull Request Verification Card (visible on Ship / Measure) */}
              <div
                className={`mt-6 rounded-2xl border-2 border-[#141414] bg-white p-4 shadow-[0_6px_0_#141414] transition-all duration-500 sm:ml-auto sm:max-w-md dark:border-[#2B4BFF] dark:bg-[#181C29] dark:shadow-[0_6px_0_#2B4BFF] ${
                  stepIdx >= 3 ? "translate-y-0 opacity-100" : "translate-y-4 opacity-40"
                }`}
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#6B6B66] dark:text-[#989CA8]">
                  <span className="flex items-center gap-1.5 font-semibold text-[#141414] dark:text-white">
                    <GitPullRequest className="h-3.5 w-3.5 text-[#1F3DFF]" />
                    Pull request #482 · lakshya/core
                  </span>
                  <span className="keycap keycap-green px-2.5 py-0.5 text-[10px] font-bold">
                    Merge → prod
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-[#141414] dark:text-[#F3F4F6]">
                  feat(systems): offline inference, Shopify DNS &amp; WebGL P2P
                </p>
                <div className="mt-2.5 flex flex-wrap gap-3 font-mono-tech text-[10px] text-[#11823C]">
                  <span>✓ Typecheck 0 errors</span>
                  <span>✓ Contract OK</span>
                  <span>✓ Checks passed</span>
                </div>
              </div>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-xl text-center text-sm font-medium text-[#6B6B66] dark:text-[#989CA8]">
            {current.caption}
          </p>
        </ScatterItem>
      </div>
    </section>
  );
}
