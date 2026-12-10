"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ContributionDay } from "@/lib/github";
import { SoundProvider } from "@/components/gambit/SoundEngine";
import { PreloaderMorph } from "@/components/gambit/PreloaderMorph";
import { PersistentChrome } from "@/components/gambit/PersistentChrome";
import { Chapter01Opening } from "@/components/gambit/Chapter01Opening";
import { Chapter02Player } from "@/components/gambit/Chapter02Player";
import { Chapter03Moves } from "@/components/gambit/Chapter03Moves";
import { Chapter04Pieces } from "@/components/gambit/Chapter04Pieces";
import { Chapter05Hud } from "@/components/gambit/Chapter05Hud";
import { Chapter06Arsenal } from "@/components/gambit/Chapter06Arsenal";
import { Chapter07Trophies } from "@/components/gambit/Chapter07Trophies";
import { Chapter08Endgame } from "@/components/gambit/Chapter08Endgame";
import { Chapter09Puzzle } from "@/components/gambit/Chapter09Puzzle";

gsap.registerPlugin(ScrollTrigger);

interface GambitShellProps {
  contributions: ContributionDay[];
  contributionSource: "live" | "fallback";
}

export function GambitShell({ contributions, contributionSource }: GambitShellProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ({ progress }: { progress: number }) => {
      ScrollTrigger.update();
      setScrollProgress(progress);
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (!preloaderDone) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [preloaderDone]);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SoundProvider>
      <div className="relative min-h-screen bg-[#08090C] text-[#F2F2F2]">
        <PreloaderMorph onComplete={() => setPreloaderDone(true)} />
        <PersistentChrome onNavigate={scrollToChapter} scrollProgress={scrollProgress} />

        <main>
          <Chapter01Opening onFirstMove={() => scrollToChapter("player")} />
          <Chapter02Player />
          <Chapter03Moves />
          <Chapter04Pieces />
          <Chapter05Hud
            contributions={contributions}
            contributionSource={contributionSource}
          />
          <Chapter06Arsenal />
          <Chapter07Trophies />
          <Chapter08Endgame />
        </main>

        <Chapter09Puzzle onBackToTop={() => scrollToChapter("opening")} />
      </div>
    </SoundProvider>
  );
}
