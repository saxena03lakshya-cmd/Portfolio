"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { ThemeProvider } from "@/components/decker/ThemeProvider";
import { StickyPillNav } from "@/components/decker/StickyPillNav";
import { HeroStage } from "@/components/decker/HeroStage";
import { IntroBio } from "@/components/decker/IntroBio";
import { ProcessStage } from "@/components/decker/ProcessStage";
import { GrowthSection } from "@/components/decker/GrowthSection";
import { AiCraftBento } from "@/components/decker/AiCraftBento";
import { WorkShowcase } from "@/components/decker/WorkShowcase";
import { KnollingPlayground } from "@/components/decker/KnollingPlayground";
import { ContactFooter } from "@/components/decker/ContactFooter";

const Hero3DTotem = dynamic(
  () => import("@/components/decker/Studio3DObjects").then((m) => m.Hero3DTotem),
  { ssr: false }
);

const Hero3DShapeSwitcher = dynamic(
  () => import("@/components/decker/Studio3DObjects").then((m) => m.Hero3DShapeSwitcher),
  { ssr: false }
);

const SkillRose3D = dynamic(
  () => import("@/components/decker/SkillRose3D").then((m) => m.SkillRose3D),
  { ssr: false }
);

const GlobalScatterBackdrop = dynamic(
  () => import("@/components/decker/GlobalScatterBackdrop").then((m) => m.GlobalScatterBackdrop),
  { ssr: false }
);

export function DeckerShell() {
  const lenisRef = useRef<Lenis | null>(null);
  const [externalPieceId, setExternalPieceId] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: id === "top" ? 0 : -84 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-white text-[#141414] transition-colors duration-300 dark:bg-[#07080F] dark:text-[#F3F4F6]">
        <GlobalScatterBackdrop />
        <div aria-hidden="true" className="paper-grain pointer-events-none fixed inset-0 z-40" />
        <StickyPillNav onNavigate={scrollToSection} />

        <main className="relative z-10">
          <HeroStage
            onScrollDown={() => scrollToSection("about")}
            leftSlot={<Hero3DTotem />}
            rightSlot={<Hero3DShapeSwitcher />}
          />
          <IntroBio
            onOpenCaseStudy={(pieceId) => {
              setExternalPieceId(pieceId);
            }}
          />
          <ProcessStage />
          <GrowthSection />
          <AiCraftBento />
          <SkillRose3D />
          <WorkShowcase
            externalPieceId={externalPieceId}
            onClearExternal={() => setExternalPieceId(null)}
          />
          <KnollingPlayground />
          <ContactFooter onBackToTop={() => scrollToSection("top")} />
        </main>
      </div>
    </ThemeProvider>
  );
}
