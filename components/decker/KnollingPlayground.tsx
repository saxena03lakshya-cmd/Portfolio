"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Code2,
  Cpu,
  Gamepad2,
  Globe,
  Laptop,
  LayoutGrid,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";

interface KnollItem {
  id: string;
  label: string;
  tag: string;
  note: string;
  icon: React.ComponentType<{ className?: string }>;
  scatter: { x: number; y: number; r: number };
  tint: string;
}

const ITEMS_SET: KnollItem[] = [
  {
    id: "k-mac",
    label: "macOS · FRIDAY",
    tag: "F5 Daemon",
    note: "Built a local offline voice assistant running whisper.cpp, Ollama & Kokoro ONNX on Mac.",
    icon: Laptop,
    scatter: { x: 14, y: 18, r: -6 },
    tint: "bg-[#EEF0FF] text-[#1F3DFF]",
  },
  {
    id: "k-fileguard",
    label: "FileGuard + Eclipse AI",
    tag: "Java · SQL",
    note: "Built an offline local-LLM Eclipse plugin and a 5-format FileGuard SQL error classifier.",
    icon: Terminal,
    scatter: { x: 42, y: 12, r: 5 },
    tint: "bg-[#E9FBF0] text-[#11823C]",
  },
  {
    id: "k-pw",
    label: "PWIOI · B.Tech",
    tag: "CGPA 8.0",
    note: "B.Tech Computer Science Engineering (2025–2029): OS, Networks, DBMS, DSA & OOP.",
    icon: BookOpen,
    scatter: { x: 70, y: 20, r: -4 },
    tint: "bg-[#F5F5F3] text-[#141414]",
  },
  {
    id: "k-gsa",
    label: "Google Ambassador",
    tag: "Campus Lead",
    note: "Selected through a competitive interview to lead campus developer workshops & AI sessions.",
    icon: Globe,
    scatter: { x: 22, y: 52, r: 4 },
    tint: "bg-[#EEF0FF] text-[#1F3DFF]",
  },
  {
    id: "k-apex",
    label: "APEX Recognition",
    tag: "Core Tech",
    note: "Awarded Certificate of Recognition at APEX Fashion Lab for D2C engineering & client handling.",
    icon: Award,
    scatter: { x: 54, y: 46, r: -7 },
    tint: "bg-[#FFF3E0] text-[#B45309]",
  },
  {
    id: "k-skate",
    label: "Skateboard Arena",
    tag: "Three.js P2P",
    note: "3D multiplayer browser skate park built with Three.js & PeerJS WebRTC.",
    icon: Gamepad2,
    scatter: { x: 76, y: 56, r: 6 },
    tint: "bg-[#F5F5F3] text-[#141414]",
  },
  {
    id: "k-ward",
    label: "WardGuard M4",
    tag: "CONTRACT OK",
    note: "Offline CPU-only multilingual clinical PII firewall built at Yugaantar DevForge.",
    icon: ShieldCheck,
    scatter: { x: 12, y: 74, r: 3 },
    tint: "bg-[#E9FBF0] text-[#11823C]",
  },
  {
    id: "k-hr",
    label: "HackerRank + Cyfrin",
    tag: "100+ Solved",
    note: "100+ algorithmic problem-solving challenges + Cyfrin Updraft Blockchain Fundamentals.",
    icon: Code2,
    scatter: { x: 46, y: 74, r: -5 },
    tint: "bg-[#F5F5F3] text-[#141414]",
  },
];

const APPS_SET: KnollItem[] = [
  {
    id: "a-next",
    label: "Next.js 16",
    tag: "App Router",
    note: "Primary React & TypeScript framework powering AI Learning Companion & this portfolio.",
    icon: Globe,
    scatter: { x: 14, y: 16, r: -5 },
    tint: "bg-[#141414] text-white",
  },
  {
    id: "a-ollama",
    label: "Ollama",
    tag: "Local LLMs",
    note: "Running qwen2.5-coder:7b & llama3.2:3b offline without cloud dependency.",
    icon: Cpu,
    scatter: { x: 44, y: 14, r: 6 },
    tint: "bg-[#EEF0FF] text-[#1F3DFF]",
  },
  {
    id: "a-whisper",
    label: "whisper.cpp & Kokoro",
    tag: "Voice Stack",
    note: "On-device speech-to-text & neural TTS powering FRIDAY with zero cloud latency.",
    icon: Cpu,
    scatter: { x: 72, y: 20, r: -4 },
    tint: "bg-[#E9FBF0] text-[#11823C]",
  },
  {
    id: "a-three",
    label: "Three.js / R3F",
    tag: "WebGL",
    note: "Custom GLSL shaders, 3D geometry & interactive browser games.",
    icon: Wrench,
    scatter: { x: 20, y: 50, r: 4 },
    tint: "bg-[#EEF0FF] text-[#1F3DFF]",
  },
  {
    id: "a-shop",
    label: "Shopify Liquid",
    tag: "D2C Stack",
    note: "End-to-end storefronts, DNS, and zero-drop URL redirects at APEX.",
    icon: Server,
    scatter: { x: 52, y: 48, r: -6 },
    tint: "bg-[#E9FBF0] text-[#11823C]",
  },
  {
    id: "a-term",
    label: "Eclipse & Tomcat",
    tag: "Java / SQL",
    note: "Built offline LLM Eclipse plugin, FileGuard SQL scanner & Clinic Management System.",
    icon: Terminal,
    scatter: { x: 74, y: 56, r: 5 },
    tint: "bg-[#F5F5F3] text-[#141414]",
  },
];

/**
 * deckerj.com #play Knolling Desk Playground:
 * Toggle Items/Apps, drag cards freely across the dot-matrix board,
 * or flip Auto Layout to snap into a Figma-style blue selection frame.
 */
export function KnollingPlayground() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [dataset, setDataset] = useState<"items" | "apps">("items");
  const [autoLayout, setAutoLayout] = useState(false);
  const [selectedNote, setSelectedNote] = useState<KnollItem>(ITEMS_SET[0]);

  const list = dataset === "items" ? ITEMS_SET : APPS_SET;

  return (
    <section id="play" className="border-t border-[#E8E8E4] bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="kick-pill h-9 px-4 text-xs" style={{ ["--kr" as string]: "2deg" }}>
            About me
          </span>
          <h2 className="font-display mt-5 text-[clamp(32px,4.5vw,56px)] leading-[1.02] font-extrabold tracking-[-0.035em] text-[#141414]">
            Everything in its place. <span className="text-[#8C8C87]">Mostly.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B6B66] sm:text-base">
            Milestones and tools I live in. Drag items around the desk, click one for details, or
            flip <strong>Auto layout</strong> to tidy up.
          </p>
        </div>

        {/* Dot-Matrix Knolling Board */}
        <div
          ref={boardRef}
          className="knoll-dots relative mt-10 min-h-[500px] overflow-hidden rounded-[32px] border-2 border-[#141414] p-5 shadow-[0_8px_0_#141414] sm:p-7"
        >
          {/* Top Controls Bar */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
            {/* Items / Apps Segmented Switch */}
            <div className="pill-card inline-flex h-10 items-center gap-1 p-1">
              {(["items", "apps"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setDataset(mode);
                    setSelectedNote(mode === "items" ? ITEMS_SET[0] : APPS_SET[0]);
                  }}
                  className={`rounded-full px-4 py-1 text-xs font-bold capitalize transition-colors ${
                    dataset === mode
                      ? "bg-[#141414] text-white"
                      : "text-[#6B6B66] hover:text-[#141414]"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            {/* Auto Layout Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={autoLayout}
              onClick={() => setAutoLayout((v) => !v)}
              className="pill-card inline-flex h-10 items-center gap-2.5 px-3.5 text-xs font-bold text-[#141414]"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#1F3DFF]" />
              <span>Auto layout</span>
              <span
                className={`inline-flex h-5 w-9 items-center rounded-full border border-[#141414] p-0.5 transition-colors ${
                  autoLayout ? "bg-[#1F3DFF]" : "bg-[#E8E8E4]"
                }`}
              >
                <span
                  className={`h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                    autoLayout ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </span>
            </button>
          </div>

          {/* Grid / Scattered Stage */}
          <div
            className={`relative mt-6 min-h-[320px] transition-all duration-500 ${
              autoLayout
                ? "grid grid-cols-2 gap-4 rounded-2xl border-2 border-[#1F3DFF] bg-[#1F3DFF]/[0.03] p-5 sm:grid-cols-3 lg:grid-cols-4"
                : "h-[340px]"
            }`}
          >
            {/* Figma Selection Bounds Handles when Auto Layout is active */}
            {autoLayout && (
              <>
                <span className="absolute -top-6 left-0 font-mono-tech text-[10px] font-semibold text-[#1F3DFF]">
                  Frame / {dataset === "items" ? "Milestones" : "Toolbox"} · auto-grid
                </span>
                <span className="absolute -top-1.5 -left-1.5 h-3 w-3 border-2 border-[#1F3DFF] bg-white" />
                <span className="absolute -top-1.5 -right-1.5 h-3 w-3 border-2 border-[#1F3DFF] bg-white" />
                <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-2 border-[#1F3DFF] bg-white" />
                <span className="absolute -right-1.5 -bottom-1.5 h-3 w-3 border-2 border-[#1F3DFF] bg-white" />
              </>
            )}

            {list.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedNote.id === item.id;
              return (
                <motion.div
                  key={item.id}
                  layout
                  drag={!autoLayout}
                  dragConstraints={boardRef}
                  dragElastic={0.2}
                  onClick={() => setSelectedNote(item)}
                  animate={
                    autoLayout
                      ? { x: 0, y: 0, rotate: 0 }
                      : { rotate: item.scatter.r }
                  }
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  style={
                    autoLayout
                      ? undefined
                      : {
                          position: "absolute",
                          left: `${item.scatter.x}%`,
                          top: `${item.scatter.y}%`,
                        }
                  }
                  className={`cursor-grab select-none rounded-2xl border-2 bg-white p-3.5 shadow-[0_5px_0_#141414] active:cursor-grabbing ${
                    isSelected ? "border-[#1F3DFF]" : "border-[#141414]"
                  } ${autoLayout ? "w-full" : "w-40 sm:w-44"}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex rounded-xl p-2 ${item.tint}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono-tech text-[10px] font-semibold text-[#6B6B66]">
                      {item.tag}
                    </span>
                  </div>
                  <div className="font-display mt-2.5 text-sm font-bold text-[#141414]">
                    {item.label}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Annotation Callout Pill (#anno) */}
          <div className="relative z-20 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#141414] bg-white px-5 py-3 shadow-[0_4px_0_#141414]">
            <div>
              <span className="font-mono-tech mr-2 text-[11px] font-bold text-[#1F3DFF] uppercase">
                {selectedNote.label}:
              </span>
              <span className="text-xs text-[#141414] sm:text-sm">{selectedNote.note}</span>
            </div>
            <span className="font-mono-tech text-[10px] text-[#8C8C87] uppercase">
              {autoLayout ? "TIDY GRID" : "DRAG TO ARRANGE"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
