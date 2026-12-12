"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { PROFILE } from "@/content/content";

export const NAV_SECTIONS = [
  { id: "what", label: "Process" },
  { id: "growth", label: "Growth" },
  { id: "ai", label: "AI & Craft" },
  { id: "work", label: "Work" },
  { id: "play", label: "Play" },
  { id: "contact", label: "Contact" },
];

interface StickyPillNavProps {
  onNavigate: (id: string) => void;
}

/**
 * deckerj.com-inspired 3-island sticky navigation bar:
 * Left: tilted LS monogram pill | Center: floating section links | Right: email + 3D Copy keycap
 */
export function StickyPillNav({ onNavigate }: StickyPillNavProps) {
  const [activeId, setActiveId] = useState<string>("what");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const els = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <header
      id="nav"
      className="pointer-events-none fixed inset-x-3 top-4 z-50 grid grid-cols-[1fr_auto] items-center gap-2 sm:inset-x-6 lg:grid-cols-[1fr_auto_1fr]"
    >
      {/* Left Tilted Brand Pill */}
      <button
        type="button"
        onClick={() => onNavigate("top")}
        aria-label="LS — Back to top"
        className="pill-card font-display pointer-events-auto inline-flex h-12 w-fit -rotate-3 items-center gap-2.5 justify-self-start px-4 text-xl font-extrabold tracking-tighter text-[#141414] hover:rotate-0"
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1F3DFF] font-mono-tech text-[11px] font-bold text-white">
          LS
        </span>
        <span>Lakshya</span>
      </button>

      {/* Center Section Links Pill */}
      <nav
        aria-label="Main"
        className="pill-card pointer-events-auto hidden h-12 items-center gap-1 px-2 lg:inline-flex"
      >
        {NAV_SECTIONS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                isActive
                  ? "bg-[#141414] text-white"
                  : "text-[#6B6B66] hover:text-[#141414]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Right Email + Tactile 3D Keycap Pill */}
      <div className="pill-card pointer-events-auto inline-flex h-12 items-center gap-2 justify-self-end pr-1.5 pl-4">
        <span className="font-mono-tech hidden text-xs text-[#6B6B66] sm:inline">
          {PROFILE.email}
        </span>
        <span className="font-mono-tech text-xs text-[#6B6B66] sm:hidden">Email</span>
        <button
          type="button"
          onClick={copyEmail}
          className={`keycap h-8 px-3 text-xs font-semibold ${
            copied ? "keycap-green" : "keycap-blue"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
    </header>
  );
}
