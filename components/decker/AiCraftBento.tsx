"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Check, Mic, ShieldCheck, Terminal } from "lucide-react";
import { Tilt3DCard } from "@/components/decker/Tilt3DCard";
import { ScatterItem } from "@/components/decker/ScatterItem";

const Craft3DViewport = dynamic(
  () => import("@/components/decker/Studio3DObjects").then((m) => m.Craft3DViewport),
  { ssr: false }
);

const VOICE_TABS = [
  { id: "listen", label: "Listen", detail: "whisper.cpp · ggml-small.en-q5_1 (0% cloud)" },
  { id: "brain", label: "Brain", detail: "Ollama · qwen2.5-coder:7b + llama3.2:3b" },
  { id: "voice", label: "Voice", detail: "Kokoro v1.0 INT8 ONNX · Swift FridayHUD" },
];

const SHIP_STAGES = ["01 Design", "02 React", "03 Git", "04 PR"];

const PRIVACY_MODULES = [
  {
    mod: "Verhoeff",
    badge: "0 Leaks",
    title: "Aadhaar, ABHA, UHID & PAN Redactor",
    bars: [78, 92, 65, 88, 95, 72, 84, 90],
  },
  {
    mod: "FHIR R4",
    badge: "Multi-Format",
    title: "CSV, TSV, JSON & Base64 Sanitizer",
    bars: [64, 85, 76, 94, 70, 88, 68, 82],
  },
  {
    mod: "HMAC Shift",
    badge: "0 Merges",
    title: "Per-Patient PSN-XXXXXX Date Shifting",
    bars: [88, 72, 95, 80, 91, 66, 86, 74],
  },
  {
    mod: "Hinglish NLP",
    badge: "CPU-Only",
    title: "English, Hindi & Hinglish Clinical Notes",
    bars: [70, 86, 62, 90, 79, 94, 68, 84],
  },
];

/**
 * deckerj.com #ai 4-card Craft & AI Bento Grid:
 * 01 Native/Offline Voice HUD · 02 3D & Shaders Toggle · 03 Design->Code->Git->PR · 04 WardGuard Privacy Firewall
 */
export function AiCraftBento() {
  const [voiceTab, setVoiceTab] = useState(0);
  const [triedVoice, setTriedVoice] = useState(false);
  const [switchOn, setSwitchOn] = useState(true);
  const [shipStage, setShipStage] = useState(0);
  const [moduleIdx, setModuleIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setShipStage((s) => (s + 1) % SHIP_STAGES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const currentMod = PRIVACY_MODULES[moduleIdx];

  return (
    <section id="ai" className="scroll-mt-24 border-t border-[#E8E8E4] bg-transparent py-24 transition-colors duration-300 sm:py-32 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <ScatterItem index={0} className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(38px,5.2vw,68px)] leading-[0.98] font-normal tracking-[-0.025em] text-[#141414] dark:text-[#F3F4F6]">
            AI, 3D &amp; <em className="italic text-[#7A7A75] dark:text-[#989CA8]">full-stack craft.</em>
          </h2>
          <span className="kick-pill h-9 px-4 text-xs" style={{ ["--kr" as string]: "2deg" }}>
            04 interactive modules
          </span>
        </ScatterItem>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 01: Offline Voice & Liquid Glass HUD (aiMob) */}
          <ScatterItem index={0}>
          <Tilt3DCard maxTilt={4} className="rounded-[26px] border-2 border-[#141414] bg-[#F5F5F3]/90 p-5 shadow-[0_6px_0_#141414] backdrop-blur-md dark:border-[#2B4BFF] dark:bg-[#0B0D18]/85 dark:shadow-[0_6px_0_#2B4BFF]">
            <div className="relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E8E4] bg-white p-5 dark:border-white/10 dark:bg-[#0D1018]">
              <div className="flex items-center justify-between">
                <span className="kick-pill h-8 px-3 text-xs" style={{ ["--kr" as string]: "-3deg" }}>
                  Offline Voice · Swift
                </span>
                {!triedVoice && (
                  <span className="kick-pill h-8 bg-[#141414] px-3 text-xs text-white" style={{ ["--kr" as string]: "4deg" }}>
                    Try me!
                  </span>
                )}
              </div>

              {/* Liquid Glass Floating Tab Demo */}
              <div className="my-auto flex flex-col items-center gap-4">
                <div className="inline-flex rounded-full border border-[#141414]/15 bg-[#F5F5F3]/90 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur-md">
                  {VOICE_TABS.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setVoiceTab(idx);
                        setTriedVoice(true);
                      }}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                        voiceTab === idx
                          ? "bg-[#1F3DFF] text-white shadow-sm"
                          : "text-[#6B6B66] hover:text-[#141414]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl border border-[#E8E8E4] bg-[#FAFAF9] px-4 py-3 text-xs font-medium text-[#141414] dark:border-white/10 dark:bg-[#171B26] dark:text-[#E5E7EB]">
                  <Mic className="h-4 w-4 text-[#1F3DFF]" />
                  <span className="font-mono-tech">{VOICE_TABS[voiceTab].detail}</span>
                </div>
              </div>

              <div className="font-mono-tech text-center text-[10px] tracking-widest text-[#8C8C87] uppercase">
                FRIDAY_HUD // F5 LAUNCHAGENT · ZERO CLOUD
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4 px-1">
              <div>
                <h3 className="font-ui text-lg font-bold tracking-tight text-[#141414] dark:text-white">
                  Local-first voice &amp; Swift HUD.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6B66] dark:text-[#A1A6B3]">
                  whisper.cpp, Ollama and Kokoro ONNX running completely offline on macOS with F5 interception.
                </p>
              </div>
              <small className="font-mono-tech text-xs font-semibold text-[#8C8C87]">01</small>
            </div>
          </Tilt3DCard>
          </ScatterItem>

          {/* Card 02: 3D & Interactive Shaders (ai3d) */}
          <ScatterItem index={1}>
          <Tilt3DCard maxTilt={4} className="rounded-[26px] border-2 border-[#141414] bg-[#F5F5F3]/90 p-5 shadow-[0_6px_0_#141414] backdrop-blur-md dark:border-[#2B4BFF] dark:bg-[#0B0D18]/85 dark:shadow-[0_6px_0_#2B4BFF]">
            <div className="relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E8E4] bg-white p-5 dark:border-white/10 dark:bg-[#0D1018]">
              <div className="flex items-center justify-between">
                <span className="kick-pill h-8 px-3 text-xs" style={{ ["--kr" as string]: "3deg" }}>
                  Three.js &amp; GLSL
                </span>
                <span className="font-mono-tech text-[10px] text-[#8C8C87] uppercase">
                  {switchOn ? "SHADER: ACTIVE" : "WIREFRAME: ON"}
                </span>
              </div>

              <div className="my-auto flex flex-col items-center gap-3 text-center">
                <Craft3DViewport wireframe={!switchOn} />
                <div className="flex items-center justify-center gap-3">
                  <span className="font-display text-2xl text-[#141414] dark:text-white">
                    {switchOn ? "Clearcoat Shader" : "CAD Wireframe"}
                  </span>
                  {/* Interactive 3D Tactile Toggle */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={switchOn}
                    onClick={() => setSwitchOn((s) => !s)}
                    aria-label="Toggle 3D shader mode"
                    className={`relative inline-flex h-8 w-16 items-center rounded-full border-2 border-[#141414] p-0.5 transition-colors ${
                      switchOn ? "bg-[#1F3DFF]" : "bg-[#E8E8E4]"
                    }`}
                  >
                    <span
                      className={`h-6 w-6 rounded-full border-2 border-[#141414] bg-white shadow-[0_2px_0_#141414] transition-transform ${
                        switchOn ? "translate-x-7" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 font-mono-tech text-[10px] text-[#6B6B66] uppercase">
                <span>Three.js 0.174</span>
                <span>·</span>
                <span>PeerJS P2P</span>
                <span>·</span>
                <span>R3F Aurora</span>
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4 px-1">
              <div>
                <h3 className="font-ui text-lg font-bold tracking-tight text-[#141414] dark:text-white">
                  3D worlds &amp; custom GLSL.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6B66] dark:text-[#A1A6B3]">
                  From Skateboard Arena (Three.js + WebRTC P2P multiplayer) to custom stipple &amp; ripple shaders.
                </p>
              </div>
              <small className="font-mono-tech text-xs font-semibold text-[#8C8C87]">02</small>
            </div>
          </Tilt3DCard>
          </ScatterItem>

          {/* Card 03: Design -> React -> Git -> PR (aiShip) */}
          <ScatterItem index={2}>
          <Tilt3DCard maxTilt={4} className="rounded-[26px] border-2 border-[#141414] bg-[#F5F5F3]/90 p-5 shadow-[0_6px_0_#141414] backdrop-blur-md dark:border-[#2B4BFF] dark:bg-[#0B0D18]/85 dark:shadow-[0_6px_0_#2B4BFF]">
            <div className="relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E8E4] bg-white p-5 dark:border-white/10 dark:bg-[#0D1018]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="kick-pill h-8 px-3 text-xs" style={{ ["--kr" as string]: "-2deg" }}>
                  React · Git
                </span>
                <div className="flex gap-1">
                  {SHIP_STAGES.map((st, idx) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setShipStage(idx)}
                      className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold transition-colors ${
                        shipStage === idx
                          ? "bg-[#1F3DFF] text-white"
                          : "bg-[#F5F5F3] text-[#6B6B66] hover:text-[#141414]"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Simulated Editor / Terminal / PR Window */}
              <div className="my-auto overflow-hidden rounded-xl border-2 border-[#141414] bg-[#141414] p-4 text-white">
                {shipStage === 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#8C8C87]">
                      <span>FIGMA / SECTION SPEC</span>
                      <span className="text-[#4660FF]">3 cols · gap 16</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-lg border border-white/15 bg-white/5 p-2.5 text-center font-mono-tech text-[11px]">
                        Turn 1
                      </div>
                      <div className="rounded-lg border-2 border-[#4660FF] bg-[#1F3DFF]/25 p-2.5 text-center font-mono-tech text-[11px]">
                        Turn 2
                      </div>
                      <div className="rounded-lg border border-white/15 bg-white/5 p-2.5 text-center font-mono-tech text-[11px]">
                        Turn 3
                      </div>
                    </div>
                  </div>
                )}

                {shipStage === 1 && (
                  <pre className="overflow-x-auto font-mono-tech text-[11px] leading-relaxed text-[#E2E4EC]">
                    {`export async function POST(req: Request) {\n  const parsed = TutorSchema.safeParse(body);\n  const state = stepSocraticFSM(parsed.data);\n  return Response.json({ hint: state.hint });\n}`}
                  </pre>
                )}

                {shipStage === 2 && (
                  <div className="space-y-1.5 font-mono-tech text-[11px]">
                    <div>
                      <span className="text-[#4660FF]">❯</span> git commit -m &quot;feat(tutor): 3-turn FSM&quot;
                    </div>
                    <div className="text-[#8C8C87]">[main 3f9c2a1] 5 files, +412 -18</div>
                    <div>
                      <span className="text-[#4660FF]">❯</span> git push origin main
                    </div>
                    <div className="text-[#2FBF65]">✓ deployed · 5,000+ Vitest cases passed</div>
                  </div>
                )}

                {shipStage === 3 && (
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-1 font-mono-tech text-[11px]">
                      <div className="font-semibold text-white">
                        feat(ai-companion): Socratic guard #482
                      </div>
                      <div className="text-[#2FBF65]">✓ Build &amp; Vitest · ✓ Zod · ✓ A11y</div>
                    </div>
                    <span className="keycap keycap-green px-3 py-1 text-xs font-bold">
                      <Check className="h-3.5 w-3.5" /> Approved
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 font-mono-tech text-[10px] text-[#8C8C87]">
                <Terminal className="h-3.5 w-3.5 text-[#1F3DFF]" />
                <span>AI LEARNING COMPANION + APEX D2C WORKFLOW</span>
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4 px-1">
              <div>
                <h3 className="font-ui text-lg font-bold tracking-tight text-[#141414] dark:text-white">
                  From layout to merged PR.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6B66] dark:text-[#A1A6B3]">
                  Full-stack ownership across Next.js App Router, Zod validation, Vitest suites, and live Shopify cutovers.
                </p>
              </div>
              <small className="font-mono-tech text-xs font-semibold text-[#8C8C87]">03</small>
            </div>
          </Tilt3DCard>
          </ScatterItem>

          {/* Card 04: WardGuard Clinical Privacy Firewall (aiFeel) */}
          <ScatterItem index={3}>
          <Tilt3DCard maxTilt={4} className="rounded-[26px] border-2 border-[#141414] bg-[#F5F5F3]/90 p-5 shadow-[0_6px_0_#141414] backdrop-blur-md dark:border-[#2B4BFF] dark:bg-[#0B0D18]/85 dark:shadow-[0_6px_0_#2B4BFF]">
            <div className="relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E8E4] bg-white p-5 dark:border-white/10 dark:bg-[#0D1018]">
              <div className="flex items-center justify-between">
                <span className="kick-pill h-8 px-3 text-xs" style={{ ["--kr" as string]: "2deg" }}>
                  WardGuard · Yugaantar
                </span>
                <span className="keycap keycap-blue px-3 py-1 font-mono-tech text-[11px] font-bold">
                  {currentMod.badge}
                </span>
              </div>

              {/* Module Switcher + Telemetry Bars */}
              <div className="my-auto space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {PRIVACY_MODULES.map((m, idx) => (
                    <button
                      key={m.mod}
                      type="button"
                      onClick={() => setModuleIdx(idx)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        moduleIdx === idx
                          ? "bg-[#141414] text-white"
                          : "bg-[#F5F5F3] text-[#6B6B66] hover:text-[#141414]"
                      }`}
                    >
                      {m.mod}
                    </button>
                  ))}
                </div>

                <div className="flex items-end justify-between gap-4 rounded-2xl border border-[#E8E8E4] bg-[#FAFAF9] p-4 dark:border-white/10 dark:bg-[#171B26]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold text-[#1F3DFF] uppercase dark:text-[#7B95FF]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {currentMod.mod} LAYER
                    </div>
                    <div className="font-ui text-sm font-bold text-[#141414] dark:text-white">
                      {currentMod.title}
                    </div>
                  </div>
                  <div className="flex h-12 items-end gap-1">
                    {currentMod.bars.map((h, i) => (
                      <span
                        key={i}
                        className="w-1.5 rounded-full bg-[#1F3DFF] transition-all duration-300"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="font-mono-tech text-center text-[10px] tracking-widest text-[#8C8C87] uppercase">
                CONTRACT OK · 100% CLINICAL TELEMETRY KEPT · ZERO LLM CLOUD
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4 px-1">
              <div>
                <h3 className="font-ui text-lg font-bold tracking-tight text-[#141414] dark:text-white">
                  CPU-only multilingual privacy engine.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6B66] dark:text-[#A1A6B3]">
                  Sanitizes FHIR R4, CSV, JSON &amp; Hinglish clinical notes with SHA-256 audit manifests.
                </p>
              </div>
              <small className="font-mono-tech text-xs font-semibold text-[#8C8C87]">04</small>
            </div>
          </Tilt3DCard>
          </ScatterItem>
        </div>
      </div>
    </section>
  );
}
