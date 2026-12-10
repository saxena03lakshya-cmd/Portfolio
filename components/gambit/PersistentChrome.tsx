"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { CHAPTERS, PROFILE } from "@/content/content";
import { useSound } from "@/components/gambit/SoundEngine";

interface PersistentChromeProps {
  onNavigate: (id: string) => void;
  scrollProgress: number;
}

export function PersistentChrome({ onNavigate, scrollProgress }: PersistentChromeProps) {
  const [activeChapter, setActiveChapter] = useState(CHAPTERS[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [istClock, setIstClock] = useState("16:00:00 IST");
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100, visible: false });
  const { soundOn, toggleSound, playMoveClick } = useSound();

  // Live IST clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setIstClock(`${fmt} IST`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Track active chapter
  useEffect(() => {
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = CHAPTERS.find((c) => c.id === entry.target.id);
            if (match) setActiveChapter(match);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Contextual custom cursor on fine-pointer desktops
  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const labeledEl = target?.closest("[data-cursor]") as HTMLElement | null;
      setCursorLabel(labeledEl?.getAttribute("data-cursor") ?? null);
      setCursorPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setCursorPos((p) => ({ ...p, visible: false }));

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      {/* Global subtle film grain */}
      <div
        aria-hidden="true"
        className="film-grain-overlay pointer-events-none fixed inset-0 z-30 opacity-60"
      />

      {/* Right-edge scroll progress line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 bottom-0 z-40 w-[3px] bg-white/10"
      >
        <div
          className="w-full bg-[#2B4BFF] transition-[height] duration-75"
          style={{ height: `${Math.min(100, Math.max(2, scrollProgress * 100))}%` }}
        />
      </div>

      {/* Floating Pill Nav (Gian Media + Keltic spec HUD) */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-3">
        <div className="pointer-events-auto flex w-full max-w-4xl items-center justify-between gap-3 rounded-full border border-[#D9DCE1]/20 bg-[#08090C]/85 px-4 py-2 shadow-[0_16px_44px_rgba(0,0,0,0.75)] backdrop-blur-md">
          <button
            type="button"
            onClick={() => {
              playMoveClick(520);
              onNavigate("opening");
            }}
            className="font-mono-tech flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#F2F2F2] uppercase"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#2B4BFF] text-[10px] text-white">
              ♛
            </span>
            <span className="hidden sm:inline">{PROFILE.monogram} // THE GAMBIT</span>
          </button>

          <div className="font-mono-tech flex items-center gap-2 text-[11px] tracking-[0.18em] text-[#D9DCE1] uppercase">
            <span className="text-[#2B4BFF]">{activeChapter.num} / 09</span>
            <span className="text-white/25">·</span>
            <span className="truncate">{activeChapter.title}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono-tech hidden text-[10px] tracking-wider text-[#8A8D93] md:inline">
              BLR {istClock}
            </span>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? "Mute ambient audio" : "Enable ambient audio"}
              className={`font-mono-tech inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] tracking-wider uppercase transition-colors ${
                soundOn
                  ? "border-[#2B4BFF] bg-[#2B4BFF] text-white"
                  : "border-white/15 text-[#8A8D93] hover:text-white"
              }`}
            >
              {soundOn ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
              <span className="hidden sm:inline">{soundOn ? "SOUND ON" : "SOUND OFF"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playMoveClick(380);
                setMenuOpen(true);
              }}
              aria-label="Open chapter directory"
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[10px] tracking-wider text-[#F2F2F2] uppercase transition-colors hover:border-[#2B4BFF] hover:bg-[#2B4BFF]"
            >
              <Menu className="h-3 w-3" />
              <span>INDEX</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Numbered Chapter Directory */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#08090C]/98 p-6 backdrop-blur-xl sm:p-12"
          >
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-white/15 pb-4">
              <div className="font-mono-tech text-xs tracking-[0.22em] text-[#8A8D93] uppercase">
                THE GAMBIT // CHAPTER DIRECTORY
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-xs uppercase hover:border-[#2B4BFF] hover:bg-[#2B4BFF]"
              >
                <X className="h-3.5 w-3.5" />
                Close [ESC]
              </button>
            </div>

            <nav
              aria-label="Chapter Index"
              className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-x-10 gap-y-2 py-8 md:grid-cols-2"
            >
              {CHAPTERS.map((chap) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    playMoveClick(460);
                    setMenuOpen(false);
                    onNavigate(chap.id);
                  }}
                  className="group flex items-baseline justify-between border-b border-white/10 py-3 text-left transition-colors hover:border-[#2B4BFF]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-[#2B4BFF]">{chap.num}</span>
                    <span className="font-editorial text-3xl text-[#F2F2F2] transition-transform group-hover:translate-x-2 sm:text-4xl">
                      {chap.title}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-wider text-[#8A8D93] uppercase">
                    {chap.subtitle}
                  </span>
                </button>
              ))}
            </nav>

            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 font-mono-tech text-[11px] text-[#8A8D93] uppercase">
              <span>{PROFILE.name} · {PROFILE.city}</span>
              <span>{PROFILE.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Contextual Cursor */}
      {cursorPos.visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50 hidden transition-transform duration-75 md:block"
          style={{
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
          }}
        >
          {cursorLabel ? (
            <div className="font-mono-tech -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2B4BFF] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-white uppercase shadow-[0_0_24px_rgba(43,75,255,0.65)]">
              {cursorLabel}
            </div>
          ) : (
            <div className="h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D9DCE1]/70 bg-[#2B4BFF]/35" />
          )}
        </div>
      )}
    </>
  );
}
