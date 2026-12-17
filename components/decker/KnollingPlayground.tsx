"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { LayoutGrid } from "lucide-react";
import { ScatterItem } from "@/components/decker/ScatterItem";
import {
  AppEclipse,
  AppFigma,
  AppGitHub,
  AppNextJs,
  AppOllama,
  AppShopify,
  AppTerminal,
  AppThreeJs,
  AppTypeScript,
  AppVSCode,
  AppVercel,
  AppWispr,
  ItemAirPods,
  ItemBadgePin,
  ItemBlackShirt,
  ItemCoffee,
  ItemMacBook,
  ItemNotebook,
  ItemSkateboard,
  ItemSunglasses,
} from "@/components/decker/DeckerIcons";

interface KnollEntry {
  id: string;
  label: string;
  tag: string;
  note: string;
  renderIcon: () => React.ReactNode;
  scatter: { x: number; y: number; r: number };
}

const ITEMS_SET: KnollEntry[] = [
  {
    id: "k-shirt",
    label: "Black shirt",
    tag: "the uniform",
    note: "Go-to studio uniform—seen in the hero portrait.",
    renderIcon: () => <ItemBlackShirt />,
    scatter: { x: 8, y: 12, r: -6 },
  },
  {
    id: "k-glasses",
    label: "Sunglasses",
    tag: "tinted lenses",
    note: "Yes, the ones from the portrait.",
    renderIcon: () => <ItemSunglasses />,
    scatter: { x: 31, y: 10, r: 5 },
  },
  {
    id: "k-mac",
    label: "MacBook + FRIDAY",
    tag: "F5 voice OS",
    note: "Running whisper.cpp, Ollama & Kokoro ONNX completely offline.",
    renderIcon: () => <ItemMacBook />,
    scatter: { x: 55, y: 14, r: -4 },
  },
  {
    id: "k-skate",
    label: "Skateboard",
    tag: "Three.js P2P",
    note: "Inspiration for Skateboard Arena—multiplayer 3D skating over WebRTC.",
    renderIcon: () => <ItemSkateboard />,
    scatter: { x: 76, y: 18, r: 7 },
  },
  {
    id: "k-coffee",
    label: "Coffee",
    tag: "build fuel",
    note: "Morning & late-night shipping fuel.",
    renderIcon: () => <ItemCoffee />,
    scatter: { x: 14, y: 54, r: 4 },
  },
  {
    id: "k-airpods",
    label: "AirPods",
    tag: "focus mode",
    note: "Deep-work coding mode.",
    renderIcon: () => <ItemAirPods />,
    scatter: { x: 36, y: 56, r: -7 },
  },
  {
    id: "k-notebook",
    label: "PWIOI Notebook",
    tag: "CGPA 8.0",
    note: "B.Tech CSE (2025–2029): OS, Networks, DBMS, DSA & OOP.",
    renderIcon: () => <ItemNotebook />,
    scatter: { x: 58, y: 52, r: 5 },
  },
  {
    id: "k-badge",
    label: "Ambassador Pin",
    tag: "Google + APEX",
    note: "Google Student Ambassador & APEX Certificate of Recognition.",
    renderIcon: () => <ItemBadgePin />,
    scatter: { x: 78, y: 58, r: -5 },
  },
];

const APPS_SET: KnollEntry[] = [
  {
    id: "a-vscode",
    label: "VS Code",
    tag: "daily editor",
    note: "Where TypeScript, Next.js, and Three.js builds come together.",
    renderIcon: () => <AppVSCode />,
    scatter: { x: 7, y: 10, r: -5 },
  },
  {
    id: "a-github",
    label: "GitHub",
    tag: "@saxena03",
    note: "Hosting FRIDAY, WardGuard, AI Learning Companion & Skateboard Arena.",
    renderIcon: () => <AppGitHub />,
    scatter: { x: 24, y: 16, r: 4 },
  },
  {
    id: "a-nextjs",
    label: "Next.js",
    tag: "App Router",
    note: "Server routes, RSC & TypeScript powering production web apps.",
    renderIcon: () => <AppNextJs />,
    scatter: { x: 42, y: 10, r: -3 },
  },
  {
    id: "a-ts",
    label: "TypeScript",
    tag: "strict types",
    note: "Paired with Zod schemas and 5,000+ Vitest test cases.",
    renderIcon: () => <AppTypeScript />,
    scatter: { x: 60, y: 15, r: 6 },
  },
  {
    id: "a-ollama",
    label: "Ollama",
    tag: "local LLMs",
    note: "Running qwen2.5-coder:7b & llama3.2:3b offline with zero API calls.",
    renderIcon: () => <AppOllama />,
    scatter: { x: 78, y: 12, r: -6 },
  },
  {
    id: "a-three",
    label: "Three.js",
    tag: "WebGL / R3F",
    note: "Custom GLSL shaders, interactive 3D worlds & real-time physics.",
    renderIcon: () => <AppThreeJs />,
    scatter: { x: 12, y: 52, r: 5 },
  },
  {
    id: "a-vercel",
    label: "Vercel",
    tag: "deploy on push",
    note: "Live deployments for AI Learning Companion and web builds.",
    renderIcon: () => <AppVercel />,
    scatter: { x: 28, y: 58, r: -4 },
  },
  {
    id: "a-wispr",
    label: "Wispr Flow",
    tag: "voice to text",
    note: "Talk, don't type—paired with local macOS voice workflows.",
    renderIcon: () => <AppWispr />,
    scatter: { x: 45, y: 52, r: 4 },
  },
  {
    id: "a-figma",
    label: "Figma",
    tag: "where it starts",
    note: "Layout systems, tokens & component specs before shipping code.",
    renderIcon: () => <AppFigma />,
    scatter: { x: 62, y: 56, r: -6 },
  },
  {
    id: "a-shopify",
    label: "Shopify",
    tag: "APEX D2C",
    note: "End-to-end client Liquid stores, DNS & zero-drop migrations.",
    renderIcon: () => <AppShopify />,
    scatter: { x: 79, y: 52, r: 5 },
  },
  {
    id: "a-eclipse",
    label: "Eclipse",
    tag: "Java + LLM",
    note: "Built an offline local LLM coding assistant plugin right inside Eclipse.",
    renderIcon: () => <AppEclipse />,
    scatter: { x: 20, y: 32, r: -3 },
  },
  {
    id: "a-term",
    label: "Terminal",
    tag: "Bash / Zsh",
    note: "Python, Apache Tomcat, MySQL, Git & LaunchAgent automation.",
    renderIcon: () => <AppTerminal />,
    scatter: { x: 54, y: 34, r: 3 },
  },
];

/**
 * deckerj.com #play Knolling Desk Playground:
 * Rich desk illustrations (Items) & authentic macOS squircle icons (Apps),
 * draggable across the dot-matrix canvas with Figma Auto Layout snap.
 */
export function KnollingPlayground() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [dataset, setDataset] = useState<"items" | "apps">("apps");
  const [autoLayout, setAutoLayout] = useState(false);
  const [selectedNote, setSelectedNote] = useState<KnollEntry>(APPS_SET[0]);

  const list = dataset === "items" ? ITEMS_SET : APPS_SET;

  return (
    <section id="play" className="scroll-mt-24 border-t border-[#E8E8E4] bg-transparent py-24 transition-colors duration-300 sm:py-32 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header */}
        <ScatterItem index={0} className="text-center">
          <span className="kick-pill h-9 px-4 text-xs" style={{ ["--kr" as string]: "2deg" }}>
            About me
          </span>
          <h2 className="font-display mt-5 text-[clamp(38px,5.2vw,66px)] leading-[0.98] font-normal tracking-[-0.025em] text-[#141414] dark:text-[#F3F4F6]">
            Everything in its place. <em className="italic text-[#7A7A75] dark:text-[#989CA8]">Mostly.</em>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B6B66] sm:text-base dark:text-[#A1A6B3]">
            Objects on my desk and apps in my dock. Switch between <strong>Items</strong> and{" "}
            <strong>Apps</strong>, drag them around, or flip <strong>Auto layout</strong> to tidy up.
          </p>
        </ScatterItem>

        {/* Dot-Matrix Knolling Board */}
        <ScatterItem index={1}>
        <div
          ref={boardRef}
          className="knoll-dots relative mt-10 min-h-[540px] overflow-hidden rounded-[32px] border-2 border-[#141414] p-5 shadow-[0_8px_0_#141414] sm:p-7 dark:border-[#2B4BFF] dark:shadow-[0_8px_0_#2B4BFF]"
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
            className={`relative mt-6 min-h-[360px] transition-all duration-500 ${
              autoLayout
                ? "grid grid-cols-2 gap-4 rounded-2xl border-2 border-[#1F3DFF] bg-[#1F3DFF]/[0.03] p-5 sm:grid-cols-3 lg:grid-cols-4"
                : "h-[380px]"
            }`}
          >
            {/* Figma Selection Bounds Handles when Auto Layout is active */}
            {autoLayout && (
              <>
                <span className="absolute -top-6 left-0 font-mono-tech text-[10px] font-semibold text-[#1F3DFF]">
                  Frame / {dataset === "items" ? "Desk Items" : "Apps Dock"} · auto-grid · gap 16
                </span>
                <span className="absolute -top-1.5 -left-1.5 h-3 w-3 border-2 border-[#1F3DFF] bg-white" />
                <span className="absolute -top-1.5 -right-1.5 h-3 w-3 border-2 border-[#1F3DFF] bg-white" />
                <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-2 border-[#1F3DFF] bg-white" />
                <span className="absolute -right-1.5 -bottom-1.5 h-3 w-3 border-2 border-[#1F3DFF] bg-white" />
              </>
            )}

            {list.map((item, idx) => {
              const isSelected = selectedNote.id === item.id;
              return (
                <motion.div
                  key={item.id}
                  layout
                  drag={!autoLayout}
                  dragConstraints={boardRef}
                  dragElastic={0.2}
                  onClick={() => setSelectedNote(item)}
                  initial={{ opacity: 0, scale: 0.72, y: 24 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  animate={
                    autoLayout
                      ? { x: 0, y: 0, rotate: 0 }
                      : { rotate: item.scatter.r }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 24,
                    delay: idx * 0.045,
                  }}
                  style={
                    autoLayout
                      ? undefined
                      : {
                          position: "absolute",
                          left: `${item.scatter.x}%`,
                          top: `${item.scatter.y}%`,
                        }
                  }
                  className={`flex cursor-grab flex-col items-center rounded-2xl border-2 bg-white/95 px-3 py-3 text-center shadow-[0_5px_0_#141414] backdrop-blur-xs select-none active:cursor-grabbing dark:bg-[#161925]/95 dark:shadow-[0_5px_0_#2B4BFF] ${
                    isSelected ? "border-[#1F3DFF] ring-2 ring-[#1F3DFF]/20" : "border-[#141414] dark:border-white/20"
                  } ${autoLayout ? "w-full" : "w-32 sm:w-36"}`}
                >
                  <div className="flex items-center justify-center">{item.renderIcon()}</div>
                  <div className="font-ui mt-2 text-xs font-bold tracking-tight text-[#141414] sm:text-sm dark:text-white">
                    {item.label}
                  </div>
                  <div className="font-mono-tech text-[9px] font-medium text-[#6B6B66] dark:text-[#989CA8]">
                    {item.tag}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Annotation Callout Pill (#anno) */}
          <div className="relative z-20 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#141414] bg-white px-5 py-3 shadow-[0_4px_0_#141414] dark:border-[#2B4BFF] dark:bg-[#131620] dark:shadow-[0_4px_0_#2B4BFF]">
            <div>
              <span className="font-mono-tech mr-2 text-[11px] font-bold text-[#1F3DFF] uppercase dark:text-[#7B95FF]">
                {selectedNote.label}:
              </span>
              <span className="text-xs text-[#141414] sm:text-sm dark:text-[#E5E7EB]">{selectedNote.note}</span>
            </div>
            <span className="font-mono-tech text-[10px] text-[#8C8C87] uppercase">
              {autoLayout ? "TIDY GRID" : "DRAG TO ARRANGE"}
            </span>
          </div>
        </div>
        </ScatterItem>
      </div>
    </section>
  );
}
