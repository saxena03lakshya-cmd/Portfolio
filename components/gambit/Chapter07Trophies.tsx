"use client";

import { useEffect, useRef, useState } from "react";
import { Award } from "lucide-react";
import { TROPHY_MARQUEE, TROPHY_NUMBERS } from "@/content/content";
import { ScrambleText } from "@/components/gambit/ScrambleText";

function CountUpStat({
  target,
  decimals,
  suffix,
  label,
}: {
  target: number;
  decimals: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(target);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const start = performance.now();
        const dur = 1100;
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(target * eased);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="border border-[#D9DCE1]/15 bg-[#0B0D12] p-6 sm:p-8">
      <div className="font-editorial text-5xl text-[#F2F2F2] sm:text-6xl">
        {decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString()}
        <span className="text-[#2B4BFF]">{suffix}</span>
      </div>
      <div className="font-mono-tech mt-3 text-[11px] tracking-[0.18em] text-[#8A8D93] uppercase">
        {label}
      </div>
    </div>
  );
}

const CREDENTIALS = [
  {
    title: "Certificate of Recognition — APEX Fashion Lab",
    detail: "Core Tech Team recognition for full-stack D2C development & client leadership.",
  },
  {
    title: "Google Student Ambassador",
    detail: "Selected via competitive interview; led campus technical engagement at PWIOI.",
  },
  {
    title: "Cyfrin Updraft — Blockchain Fundamentals",
    detail: "Verified smart-contract & cryptographic protocol foundations.",
  },
  {
    title: "HackerRank — 100+ Problem-Solving Challenges",
    detail: "Algorithmic & data-structure rigor across Java, C++, and Python.",
  },
];

export function Chapter07Trophies() {
  return (
    <section
      id="trophies"
      className="relative overflow-hidden border-b border-[#D9DCE1]/15 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#D9DCE1]/15 pb-6">
          <div>
            <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#8A8D93] uppercase">
              <span className="electric-pixel" />
              07 // TROPHIES — VERIFIED PROOF
            </div>
            <h2 className="font-editorial text-4xl leading-[0.95] text-[#F2F2F2] sm:text-6xl">
              <ScrambleText text="Positions won." />{" "}
              <em className="italic text-[#2B4BFF]">Measured.</em>
            </h2>
          </div>
        </div>

        {/* 3 Big Count-Up Numbers */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TROPHY_NUMBERS.map((n) => (
            <CountUpStat
              key={n.label}
              target={n.value}
              decimals={n.decimals}
              suffix={n.suffix}
              label={n.label}
            />
          ))}
        </div>

        {/* Credentials Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CREDENTIALS.map((cred) => (
            <div
              key={cred.title}
              className="flex items-start gap-3.5 border border-[#D9DCE1]/15 bg-[#0A0B0F] p-5"
            >
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#2B4BFF]" />
              <div>
                <div className="font-editorial text-2xl text-[#F2F2F2]">{cred.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-[#8A8D93]">{cred.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Strip */}
      <div className="mt-14 border-y border-[#D9DCE1]/15 bg-[#0B0D13] py-4">
        <div className="flex animate-[marquee_28s_linear_infinite] gap-10 whitespace-nowrap font-mono-tech text-xs tracking-[0.22em] text-[#D9DCE1] uppercase">
          {[...TROPHY_MARQUEE, ...TROPHY_MARQUEE].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-4">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 bg-[#2B4BFF]" />
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
