"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/content/content";
import { ChromeQueenCanvas } from "@/components/gambit/ChromeQueenCanvas";
import { MaskedLineReveal } from "@/components/ui/MaskedLineReveal";

/**
 * 08 ENDGAME — "Your move.":
 * Chrome Queen turns to face the viewer; Gian-style human CTA card + contact channels.
 */
export function Chapter08Endgame() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="endgame"
      className="relative border-b border-[#D9DCE1]/15 bg-[#08090C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-10 font-mono-tech flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#8A8D93] uppercase">
          <span className="electric-pixel" />
          08 // ENDGAME — DIRECT TRANSMISSION
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Huge "Your move." + Founder Card CTA */}
          <div className="space-y-8 lg:col-span-7">
            <MaskedLineReveal
              lineClassName="font-editorial text-[clamp(3.6rem,8vw,6.8rem)] leading-[0.9] tracking-tight text-[#F2F2F2]"
              lines={[
                <span key="ym">
                  Your <em className="italic text-[#2B4BFF]">move.</em>
                </span>,
              ]}
            />

            {/* Gian-style Founder Portrait Card */}
            <div className="flex flex-col gap-5 border border-[#D9DCE1]/20 bg-[#0B0D13] p-5 sm:flex-row sm:items-center">
              <img
                src="/images/portrait-stone.jpg"
                alt="Lakshya Saxena"
                className="h-24 w-24 shrink-0 border border-white/15 object-cover"
              />
              <div className="space-y-1.5">
                <div className="font-editorial text-3xl text-[#F2F2F2]">{PROFILE.name}</div>
                <div className="font-mono-tech text-[11px] tracking-wider text-[#8A8D93] uppercase">
                  {PROFILE.city}
                </div>
                <p className="text-sm text-[#D9DCE1]/85">
                  Open to full-stack engineering, generative AI systems, and creative technology roles.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor="OPEN"
                className="font-mono-tech inline-flex items-center gap-2 bg-[#2B4BFF] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#3F5CFF]"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="font-mono-tech inline-flex items-center gap-2 border border-[#D9DCE1]/25 px-4 py-3.5 text-xs tracking-wider text-[#F2F2F2] uppercase hover:border-[#2B4BFF]"
              >
                {copied ? <Check className="h-4 w-4 text-[#2B4BFF]" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : "Copy Email"}
              </button>

              <a
                href={`tel:${PROFILE.phone}`}
                className="font-mono-tech inline-flex items-center gap-2 border border-[#D9DCE1]/20 px-4 py-3.5 text-xs text-[#D9DCE1] hover:border-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#2B4BFF]" />
                {PROFILE.phone}
              </a>
            </div>

            <div className="flex flex-wrap gap-5 pt-2 font-mono-tech text-xs text-[#8A8D93] uppercase">
              {[
                { label: "LinkedIn", href: PROFILE.linkedin },
                { label: "GitHub", href: PROFILE.github },
                { label: "YouTube (@nanusonictones)", href: PROFILE.youtubeNanu },
                { label: "YouTube (@vibestonesIndia)", href: PROFILE.youtubeVibes },
              ].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#2B4BFF]"
                >
                  {s.label} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Queen facing viewer */}
          <div className="lg:col-span-5">
            <div className="relative h-[340px] w-full sm:h-[420px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-10 rounded-full bg-[#2B4BFF]/15 blur-[80px]"
              />
              <ChromeQueenCanvas faceFront className="h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
