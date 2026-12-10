"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "prologue", label: "00 // PROLOGUE" },
  { id: "act-1", label: "01 // PHILOSOPHY" },
  { id: "act-2", label: "02 // WORKS" },
  { id: "act-3", label: "03 // LEDGER" },
  { id: "act-4", label: "04 // SANDBOX" },
  { id: "epilogue", label: "05 // EPILOGUE" },
];

interface NavbarProps {
  onNavigate: (id: string) => void;
  scrollProgress: number;
}

export function Navbar({ onNavigate, scrollProgress }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("prologue");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => io.observe(sec));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#08080A]/80 backdrop-blur-md">
      {/* Scroll progress bar */}
      <div
        className="h-[2px] bg-[#0044FF] transition-[width] duration-75"
        style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate("prologue")}
          className="font-mono-tech flex items-center gap-2.5 text-xs tracking-[0.22em] text-white uppercase"
        >
          <span className="inline-block h-3 w-3 bg-[#0044FF]" />
          <span>LAKSHYA SAXENA</span>
        </button>

        <nav aria-label="Portfolio Acts" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`font-mono-tech px-2.5 py-1 text-[11px] tracking-wider uppercase transition-colors ${
                  active
                    ? "bg-[#0044FF] text-white"
                    : "text-[#9A9AA6] hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="font-mono-tech flex items-center gap-2 text-[10px] tracking-[0.18em] text-[#9A9AA6] uppercase">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#0044FF]" />
          <span className="hidden sm:inline">OPEN TO UAE · REMOTE</span>
          <span className="sm:hidden">UAE / REMOTE</span>
        </div>
      </div>
    </header>
  );
}
