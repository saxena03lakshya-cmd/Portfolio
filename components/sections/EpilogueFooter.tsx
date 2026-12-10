"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";

interface EpilogueFooterProps {
  onBackToTop: () => void;
}

export function EpilogueFooter({ onBackToTop }: EpilogueFooterProps) {
  const [copied, setCopied] = useState(false);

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
    <footer
      id="epilogue"
      className="relative border-t border-white/15 bg-[#08080A] pt-24 pb-14 text-[#F4F4F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="font-mono-tech mb-5 flex items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#9A9AA6] uppercase">
          <span className="pixel-block" />
          <span>EPILOGUE // 05 — INITIATE TRANSMISSION</span>
        </div>

        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <MaskedLineReveal
              className="chromatic-target"
              lineClassName="font-editorial text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95] tracking-tight text-white"
              lines={[
                <span key="f1">Ready to build</span>,
                <span key="f2">
                  <em className="italic text-[#7FA6FF]">high-craft systems</em> together.
                </span>,
              ]}
            />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9A9AA6]">
              Available for full-stack engineering, generative AI systems, creative technology,
              and AI audio engineering roles. Based in India and open to relocation to the UAE.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono-tech inline-flex items-center gap-2 bg-[#0044FF] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#1E5AFF]"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="font-mono-tech inline-flex items-center gap-2 border border-white/20 px-4 py-3.5 text-xs tracking-[0.16em] text-white uppercase transition-colors hover:border-[#0044FF]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#6E9BFF]" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Address
                  </>
                )}
              </button>

              <a
                href={`tel:${PROFILE.phone}`}
                className="font-mono-tech inline-flex items-center gap-2 border border-white/15 px-4 py-3.5 text-xs tracking-wider text-[#D0D0D8] transition-colors hover:border-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#0044FF]" />
                {PROFILE.phone}
              </a>
            </div>
          </div>

          {/* Directory Links */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-4">
            <div className="space-y-2 border border-white/15 bg-[#101014] p-5">
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#9A9AA6] uppercase">
                EXTERNAL CHANNELS
              </div>
              <div className="mt-3 flex flex-col divide-y divide-white/10">
                {[
                  { label: "LinkedIn Profile", href: PROFILE.linkedin },
                  { label: "GitHub (@saxena03lakshya-cmd)", href: PROFILE.github },
                  { label: "YouTube (@nanusonictones)", href: PROFILE.youtubeNanu },
                  { label: "YouTube (@vibestonesIndia)", href: PROFILE.youtubeVibes },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-tech flex items-center justify-between py-2.5 text-xs text-[#D0D0D8] transition-colors hover:text-[#6E9BFF]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onBackToTop}
              className="font-mono-tech inline-flex items-center justify-center gap-2 border border-white/20 py-3 text-xs tracking-[0.2em] text-white uppercase transition-colors hover:border-[#0044FF] hover:bg-[#0044FF]"
            >
              Return to Prologue
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Colophon Bottom Bar */}
        <div className="font-mono-tech mt-8 flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[0.18em] text-[#9A9AA6] uppercase">
          <span>© 2026 LAKSHYA SAXENA · ALL SPECIMENS &amp; METRICS VERIFIED</span>
          <span>NEXT.JS · GSAP SCROLLTRIGGER · LENIS · R3F GLSL SHADERS</span>
        </div>
      </div>
    </footer>
  );
}
