"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";
import { DraggableBadge } from "@/components/ui/DraggableBadge";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    code: "01 // OFFLINE & DETERMINISTIC AI",
    title: "Local-First Models & Zero-Leak Pipelines",
    body: "From FRIDAY running whisper.cpp, Ollama, and Kokoro TTS strictly on-device, to WardGuard's CPU-only multilingual clinical PII firewall and AI Learning Companion's 5,000-test Socratic state machine—reliability comes from deterministic guardrails.",
  },
  {
    code: "02 // PRODUCTION FULL-STACK & COMMERCE",
    title: "End-to-End Web, Java & D2C Infrastructure",
    body: "At APEX Fashion Lab and in independent builds, I ship Shopify Liquid systems, zero-drop DNS & redirect migrations, Next.js App Router APIs, Three.js WebRTC multiplayer worlds, and Apache Tomcat / MySQL backends.",
  },
  {
    code: "03 // GENERATIVE AUDIO AT SCALE",
    title: "Cultural Nuance Meets Algorithmic Cadence",
    body: "Built two YouTube channels (Nanu Sonic Tones & Vibes Tones India) to 27.35M+ views and 38.3K+ subscribers across 20+ Indian languages by pairing Suno AI vocal direction and folk instrumentation with data-timed festival distribution.",
  },
];

export function ActOnePhilosophy() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinnedRef = useRef<HTMLDivElement | null>(null);
  const [cadProgress, setCadProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current || !pinnedRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 100px",
          end: "bottom bottom",
          pin: pinnedRef.current,
          pinSpacing: false,
          onUpdate: (self) => {
            setCadProgress(Math.round(self.progress * 100));
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="act-1"
      ref={sectionRef}
      className="relative border-b border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Pinned Left Architectural Spec Column */}
          <div className="lg:col-span-5">
            <div ref={pinnedRef} className="space-y-6">
              <div className="font-mono-tech flex items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#9A9AA6] uppercase">
                <span className="pixel-block" />
                <span>ACT I // 01 — PHILOSOPHY &amp; ARCHITECTURE</span>
              </div>

              <MaskedLineReveal
                lineClassName="font-editorial text-4xl leading-[0.98] tracking-tight text-white sm:text-6xl"
                lines={[
                  <span key="a">Repeatable</span>,
                  <span key="b">
                    <em className="italic text-[#7FA6FF]">pipelines</em> over
                  </span>,
                  <span key="c">fragile demos.</span>,
                ]}
              />

              {/* CAD-to-Render Scroll Transition Meter */}
              <div className="border border-white/15 bg-[#101014] p-4">
                <div className="font-mono-tech flex items-center justify-between text-[10px] tracking-[0.18em] text-[#9A9AA6] uppercase">
                  <span>CAD WIREFRAME → RENDER STATE</span>
                  <span className="text-[#6E9BFF]">{cadProgress}%</span>
                </div>
                <div className="mt-2.5 h-1.5 w-full bg-white/10">
                  <div
                    className="h-full bg-[#0044FF] transition-all duration-100"
                    style={{ width: `${Math.max(8, cadProgress)}%` }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between font-mono-tech text-[10px] text-white/60">
                  <span>SPEC: OTTO_GALLERY_PACING</span>
                  <span>SCROLL_LINKED</span>
                </div>
              </div>

              {/* Education Dossier */}
              <div className="border border-white/15 bg-[#0C0C10] p-5">
                <div className="font-mono-tech mb-2 flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#6E9BFF] uppercase">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>ACADEMIC FOUNDATION</span>
                </div>
                <div className="font-editorial text-2xl text-white">
                  {PROFILE.education.degree}
                </div>
                <div className="mt-1 text-sm text-[#B4B4C0]">{PROFILE.education.institution}</div>
                <div className="font-mono-tech mt-2 flex flex-wrap gap-2 text-[11px] text-white/80">
                  <span className="bg-[#0044FF] px-2 py-0.5">{PROFILE.education.period}</span>
                  <span className="border border-white/20 px-2 py-0.5">
                    CGPA {PROFILE.education.cgpa}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#9A9AA6]">
                  Coursework: {PROFILE.education.coursework.join(" · ")}
                </p>
                <p className="font-mono-tech mt-2 text-[10px] text-white/45">
                  {PROFILE.education.schooling}
                </p>
              </div>

              <DraggableBadge
                label="SYSTEMS × SOUND"
                sublabel="DRAG ME"
                variant="obsidian"
                initialRotate={1.5}
                constraintsRef={sectionRef}
              />
            </div>
          </div>

          {/* Right Scrolling Manifesto & Skills Matrix */}
          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-6">
              {PILLARS.map((pillar) => (
                <article
                  key={pillar.code}
                  className="group border border-white/15 bg-[#0D0D12] p-6 transition-colors hover:border-[#0044FF]/70 sm:p-8"
                >
                  <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#6E9BFF] uppercase">
                    {pillar.code}
                  </div>
                  <h3 className="font-editorial mt-2 text-3xl text-white sm:text-4xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B4B4C0] sm:text-base">
                    {pillar.body}
                  </p>
                </article>
              ))}
            </div>

            {/* Technical Matrix */}
            <div className="border border-white/15 bg-[#08080A] p-6 sm:p-8">
              <div className="font-mono-tech mb-6 flex items-center justify-between border-b border-white/10 pb-3 text-xs tracking-[0.2em] text-[#9A9AA6] uppercase">
                <span>TECHNICAL SPECIFICATION MATRIX</span>
                <span className="text-[#0044FF]">VERIFIED STACK</span>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {PROFILE.skillsMatrix.map((group) => (
                  <div key={group.group} className="space-y-2.5">
                    <div className="font-mono-tech text-[11px] tracking-[0.16em] text-white uppercase">
                      {group.group}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono-tech border border-white/15 bg-[#101015] px-2.5 py-1 text-[11px] text-[#D0D0D8] transition-colors hover:border-[#0044FF] hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
