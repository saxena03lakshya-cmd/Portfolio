"use client";

import { useState } from "react";
import { Check, Cpu, GitBranch, Smartphone, Terminal, X } from "lucide-react";
import { HUD_BRAIN_TASKS, HUD_TOOLS, PROFILE } from "@/content/content";
import { ContributionDay } from "@/lib/github";
import { ScrambleText } from "@/components/gambit/ScrambleText";

interface Chapter05HudProps {
  contributions: ContributionDay[];
  contributionSource: "live" | "fallback";
}

const AIRDROP_FACTS = [
  "Published 2,959 videos & Shorts (~6/day) across 20+ Indian languages.",
  "Built FRIDAY: an offline macOS voice OS using whisper.cpp, Ollama & Kokoro ONNX.",
  "WardGuard cleared Yugaantar DevForge Track 3 with 0 homonym merges & CONTRACT OK.",
];

export function Chapter05Hud({ contributions, contributionSource }: Chapter05HudProps) {
  const [airdropState, setAirdropState] = useState<"incoming" | "accepted" | "declined">("incoming");
  const [factIdx, setFactIdx] = useState(0);

  // Take last 182 days (26 weeks x 7 days) for crisp 26-column GitHub grid
  const recent = contributions.slice(-182);

  return (
    <section
      id="hud"
      className="bg-dot-matrix relative border-b border-[#D9DCE1]/15 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[#D9DCE1]/15 pb-6">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#8A8D93] uppercase">
              <span className="electric-pixel" />
              05 // THROUGH MY EYES — PERSONALITY HUD
            </div>
            <h2 className="font-editorial text-4xl leading-[0.95] text-[#F2F2F2] sm:text-6xl">
              <ScrambleText text="No resume theatre." />{" "}
              <em className="italic text-[#2B4BFF]">Live telemetry.</em>
            </h2>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#8A8D93] uppercase">
            GITHUB @{PROFILE.githubUsername}
          </span>
        </div>

        {/* Razorpay-style HUD Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Real GitHub Contribution Matrix */}
          <div className="border border-[#D9DCE1]/20 bg-[#0B0D13]/95 p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] uppercase">
              <span className="flex items-center gap-2 text-[#F2F2F2]">
                <GitBranch className="h-3.5 w-3.5 text-[#2B4BFF]" />
                GITHUB CONTRIBUTIONS ({contributionSource === "live" ? "LIVE SYNC" : "SNAPSHOT"})
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="text-[#2B4BFF] hover:underline"
              >
                @{PROFILE.githubUsername} →
              </a>
            </div>

            <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-2">
              {recent.map((day) => {
                const bg =
                  day.level === 0
                    ? "bg-white/[0.06]"
                    : day.level === 1
                    ? "bg-[#2B4BFF]/35"
                    : day.level === 2
                    ? "bg-[#2B4BFF]/60"
                    : day.level === 3
                    ? "bg-[#2B4BFF]/85"
                    : "bg-[#2B4BFF]";
                return (
                  <div
                    key={day.date}
                    title={`${day.date} (level ${day.level})`}
                    className={`h-3 w-3 ${bg}`}
                  />
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono-tech text-[10px] text-[#8A8D93] uppercase">
              <span>11 PUBLIC REPOS · PYTHON / TS / JAVA / THREE.JS</span>
              <span>LAST 26 WEEKS</span>
            </div>
          </div>

          {/* Card 2: Model Status + Fake AirDrop Popup */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="border border-[#D9DCE1]/20 bg-[#0B0D13]/95 p-5">
              <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#8A8D93] uppercase">
                <span className="flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-[#2B4BFF]" />
                  MODEL STATUS
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#F2F2F2]">
                  <span className="h-2 w-2 animate-pulse bg-[#2B4BFF]" />
                  LOCAL-FIRST
                </span>
              </div>
              <div className="font-editorial mt-3 text-3xl text-[#F2F2F2]">
                Running <em className="italic text-[#2B4BFF]">offline</em> on Apple Silicon.
              </div>
              <div className="font-mono-tech mt-2 text-[11px] text-[#8A8D93]">
                whisper.cpp · Ollama (qwen2.5-coder:7b) · Kokoro v1.0 ONNX
              </div>
            </div>

            {/* Interactive AirDrop Popup */}
            <div className="border border-[#2B4BFF]/50 bg-[#0D101B] p-5">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#2B4BFF] uppercase">
                <Smartphone className="h-3.5 w-3.5" />
                AIRDROP // INCOMING NOTE
              </div>

              {airdropState === "incoming" && (
                <>
                  <p className="mt-2.5 text-sm text-[#F2F2F2]">
                    <strong>Lakshya&apos;s MacBook</strong> wants to share a verified build fact.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setAirdropState("accepted")}
                      className="font-mono-tech inline-flex items-center gap-1 bg-[#2B4BFF] px-3.5 py-1.5 text-[11px] font-semibold text-white uppercase"
                    >
                      <Check className="h-3.5 w-3.5" /> Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => setAirdropState("declined")}
                      className="font-mono-tech inline-flex items-center gap-1 border border-white/20 px-3.5 py-1.5 text-[11px] text-[#8A8D93] uppercase hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" /> Decline
                    </button>
                  </div>
                </>
              )}

              {airdropState === "accepted" && (
                <div className="mt-2.5 space-y-3">
                  <p className="text-sm leading-relaxed text-[#F2F2F2]">
                    {AIRDROP_FACTS[factIdx]}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFactIdx((i) => (i + 1) % AIRDROP_FACTS.length)}
                    className="font-mono-tech text-[10px] tracking-wider text-[#2B4BFF] uppercase hover:underline"
                  >
                    NEXT FACT →
                  </button>
                </div>
              )}

              {airdropState === "declined" && (
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="font-mono-tech text-xs text-[#8A8D93]">
                    Transfer declined.
                  </span>
                  <button
                    type="button"
                    onClick={() => setAirdropState("incoming")}
                    className="font-mono-tech text-[10px] text-[#2B4BFF] uppercase hover:underline"
                  >
                    Re-send
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Card 3: IN MY BRAIN — Tasks Running */}
          <div className="border border-[#D9DCE1]/20 bg-[#0B0D13]/95 p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between font-mono-tech text-[11px] uppercase">
              <span className="flex items-center gap-2 text-[#F2F2F2]">
                <Terminal className="h-3.5 w-3.5 text-[#2B4BFF]" />
                IN MY BRAIN — PROCESSES RUNNING
              </span>
              <span className="text-[#8A8D93]">5 THREADS</span>
            </div>
            <div className="divide-y divide-white/10">
              {HUD_BRAIN_TASKS.map((item) => (
                <div
                  key={item.task}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 font-mono-tech text-xs"
                >
                  <span className="text-[#D9DCE1]">{item.task}</span>
                  <span className="bg-[#2B4BFF]/15 px-2 py-0.5 text-[10px] text-[#8CB0FF]">
                    {item.state}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Tools I Live In */}
          <div className="border border-[#D9DCE1]/20 bg-[#0B0D13]/95 p-6 lg:col-span-5">
            <div className="mb-4 font-mono-tech text-[11px] tracking-[0.18em] text-[#F2F2F2] uppercase">
              TOOLS I LIVE IN
            </div>
            <div className="flex flex-wrap gap-2">
              {HUD_TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="font-mono-tech border border-[#D9DCE1]/20 bg-[#08090C] px-3 py-1.5 text-[11px] text-[#D9DCE1] transition-colors hover:border-[#2B4BFF] hover:text-white"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
