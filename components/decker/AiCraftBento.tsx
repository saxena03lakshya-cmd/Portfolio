"use client";

import { useEffect, useState } from "react";
import { Check, Disc3, Mic, Terminal } from "lucide-react";

const VOICE_TABS = [
  { id: "listen", label: "Listen", detail: "whisper.cpp · ggml-small.en-q5_1 (0% cloud)" },
  { id: "brain", label: "Brain", detail: "Ollama · qwen2.5-coder:7b + llama3.2:3b" },
  { id: "voice", label: "Voice", detail: "Kokoro v1.0 INT8 ONNX · Swift FridayHUD" },
];

const SHIP_STAGES = ["01 Design", "02 React", "03 Git", "04 PR"];

const DIALECT_TRACKS = [
  { lang: "Rajasthani", views: "1.71M", title: "Cute Baby Singing — Mummy Babu Geet", bars: [42, 78, 95, 64, 88, 52, 91, 68] },
  { lang: "Haryanvi", views: "1.52M", title: "Haryanvi Baby Singing Song 2026", bars: [65, 84, 58, 92, 76, 89, 60, 74] },
  { lang: "Assamese", views: "996.8K", title: "Tumi Diya Gamusa — Bihu Special", bars: [55, 92, 72, 85, 96, 68, 82, 60] },
  { lang: "Nagpuri", views: "792K", title: "Jharkhand Baby Song — Nagpuri", bars: [48, 70, 86, 62, 79, 90, 56, 72] },
  { lang: "Malayalam", views: "787K", title: "Malayalam Kunju Pattu", bars: [62, 75, 88, 70, 84, 65, 93, 58] },
];

/**
 * deckerj.com #ai 4-card Craft & AI Bento Grid:
 * 01 Native/Offline Voice HUD · 02 3D & Shaders Toggle · 03 Design->Code->Git->PR · 04 Suno AI Dialect Lab
 */
export function AiCraftBento() {
  const [voiceTab, setVoiceTab] = useState(0);
  const [triedVoice, setTriedVoice] = useState(false);
  const [switchOn, setSwitchOn] = useState(true);
  const [shipStage, setShipStage] = useState(0);
  const [dialectIdx, setDialectIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setShipStage((s) => (s + 1) % SHIP_STAGES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const currentDialect = DIALECT_TRACKS[dialectIdx];

  return (
    <section id="ai" className="border-t border-[#E8E8E4] bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(32px,4.5vw,56px)] leading-[1.02] font-extrabold tracking-[-0.035em] text-[#141414]">
            AI, 3D &amp; <span className="text-[#8C8C87]">full-stack craft.</span>
          </h2>
          <span className="kick-pill h-9 px-4 text-xs" style={{ ["--kr" as string]: "2deg" }}>
            04 interactive modules
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 01: Offline Voice & Liquid Glass HUD (aiMob) */}
          <article className="rounded-[26px] border-2 border-[#141414] bg-[#F5F5F3] p-5 shadow-[0_6px_0_#141414]">
            <div className="relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E8E4] bg-white p-5">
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

                <div className="flex items-center gap-2.5 rounded-2xl border border-[#E8E8E4] bg-[#FAFAF9] px-4 py-3 text-xs font-medium text-[#141414]">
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
                <h3 className="font-display text-xl font-bold text-[#141414]">
                  Local-first voice &amp; Swift HUD.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6B66]">
                  whisper.cpp, Ollama and Kokoro ONNX running completely offline on macOS with F5 interception.
                </p>
              </div>
              <small className="font-mono-tech text-xs font-semibold text-[#8C8C87]">01</small>
            </div>
          </article>

          {/* Card 02: 3D & Interactive Shaders (ai3d) */}
          <article className="rounded-[26px] border-2 border-[#141414] bg-[#F5F5F3] p-5 shadow-[0_6px_0_#141414]">
            <div className="relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E8E4] bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="kick-pill h-8 px-3 text-xs" style={{ ["--kr" as string]: "3deg" }}>
                  Three.js &amp; GLSL
                </span>
                <span className="font-mono-tech text-[10px] text-[#8C8C87] uppercase">
                  {switchOn ? "SHADER: ACTIVE" : "WIREFRAME: ON"}
                </span>
              </div>

              <div className="my-auto text-center">
                <p className="font-display text-3xl leading-[1.18] font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                  <span className="block">Every shader</span>
                  <span className="my-1.5 flex items-center justify-center gap-3">
                    <span>here</span>
                    {/* Interactive 3D Tactile Toggle */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={switchOn}
                      onClick={() => setSwitchOn((s) => !s)}
                      aria-label="Toggle shader mode"
                      className={`relative inline-flex h-10 w-20 items-center rounded-full border-2 border-[#141414] p-1 transition-colors ${
                        switchOn ? "bg-[#1F3DFF]" : "bg-[#E8E8E4]"
                      }`}
                    >
                      <span
                        className={`h-7 w-7 rounded-full border-2 border-[#141414] bg-white shadow-[0_2px_0_#141414] transition-transform ${
                          switchOn ? "translate-x-9" : "translate-x-0"
                        }`}
                      />
                    </button>
                    <span>is</span>
                  </span>
                  <span className="block text-[#8C8C87]">
                    built in{" "}
                    <span className="inline-block rounded-lg border-2 border-[#141414] bg-[#EEF0FF] px-2.5 py-0.5 text-[#1F3DFF]">
                      code
                    </span>
                  </span>
                </p>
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
                <h3 className="font-display text-xl font-bold text-[#141414]">
                  3D worlds &amp; custom GLSL.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6B66]">
                  From Skateboard Arena (Three.js + WebRTC P2P multiplayer) to custom stipple &amp; ripple shaders.
                </p>
              </div>
              <small className="font-mono-tech text-xs font-semibold text-[#8C8C87]">02</small>
            </div>
          </article>

          {/* Card 03: Design -> React -> Git -> PR (aiShip) */}
          <article className="rounded-[26px] border-2 border-[#141414] bg-[#F5F5F3] p-5 shadow-[0_6px_0_#141414]">
            <div className="relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E8E4] bg-white p-5">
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
                <h3 className="font-display text-xl font-bold text-[#141414]">
                  From layout to merged PR.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6B66]">
                  Full-stack ownership across Next.js App Router, Zod validation, Vitest suites, and live Shopify cutovers.
                </p>
              </div>
              <small className="font-mono-tech text-xs font-semibold text-[#8C8C87]">03</small>
            </div>
          </article>

          {/* Card 04: Multilingual AI Audio Lab (aiFeel) */}
          <article className="rounded-[26px] border-2 border-[#141414] bg-[#F5F5F3] p-5 shadow-[0_6px_0_#141414]">
            <div className="relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E8E4] bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="kick-pill h-8 px-3 text-xs" style={{ ["--kr" as string]: "2deg" }}>
                  Suno AI · 20+ Langs
                </span>
                <span className="keycap keycap-blue px-3 py-1 font-mono-tech text-[11px] font-bold">
                  {currentDialect.views} views
                </span>
              </div>

              {/* Dialect Switcher + Animated Spectrum Bars */}
              <div className="my-auto space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {DIALECT_TRACKS.map((tr, idx) => (
                    <button
                      key={tr.lang}
                      type="button"
                      onClick={() => setDialectIdx(idx)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        dialectIdx === idx
                          ? "bg-[#141414] text-white"
                          : "bg-[#F5F5F3] text-[#6B6B66] hover:text-[#141414]"
                      }`}
                    >
                      {tr.lang}
                    </button>
                  ))}
                </div>

                <div className="flex items-end justify-between gap-4 rounded-2xl border border-[#E8E8E4] bg-[#FAFAF9] p-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold text-[#1F3DFF] uppercase">
                      <Disc3 className="h-3.5 w-3.5" />
                      {currentDialect.lang} RELEASE
                    </div>
                    <div className="font-display text-base font-bold text-[#141414]">
                      {currentDialect.title}
                    </div>
                  </div>
                  <div className="flex h-12 items-end gap-1">
                    {currentDialect.bars.map((h, i) => (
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
                2,959 UPLOADS · 38.3K SUBS · 49 RELEASES &gt; 100K VIEWS
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4 px-1">
              <div>
                <h3 className="font-display text-xl font-bold text-[#141414]">
                  Generative audio at cultural scale.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6B66]">
                  Repeatable lyrics → AI vocals → regional percussion → loudness mastering pipeline across 20+ dialects.
                </p>
              </div>
              <small className="font-mono-tech text-xs font-semibold text-[#8C8C87]">04</small>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
