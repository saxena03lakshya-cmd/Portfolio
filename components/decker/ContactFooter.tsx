"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUp, Check, Copy, Heart, Mail } from "lucide-react";
import { PROFILE } from "@/content/content";
import { ScatterItem } from "@/components/decker/ScatterItem";

const Footer3DRing = dynamic(
  () => import("@/components/decker/Studio3DObjects").then((m) => m.Footer3DRing),
  { ssr: false }
);

const TIMEZONES = [
  { city: "Bengaluru", tz: "Asia/Kolkata", note: "Home base" },
  { city: "New Delhi", tz: "Asia/Kolkata", note: "IST" },
  { city: "Dubai · UAE", tz: "Asia/Dubai", note: "Relocation ready" },
  { city: "London", tz: "Europe/London", note: "GMT" },
];

interface ContactFooterProps {
  onBackToTop: () => void;
}

/**
 * deckerj.com #contact + <footer>:
 * Giant #1f3dff section with 40px top radius, 4 live timezone cards,
 * tilted social stickers, giant Bricolage wordmark, and colophon.
 */
export function ContactFooter({ onBackToTop }: ContactFooterProps) {
  const [times, setTimes] = useState<string[]>(["--:--", "--:--", "--:--", "--:--"]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const update = () => {
      setTimes(
        TIMEZONES.map((z) =>
          new Intl.DateTimeFormat("en-GB", {
            timeZone: z.tz,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date())
        )
      );
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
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
    <section
      id="contact"
      className="scroll-mt-24 overflow-hidden rounded-t-[40px] bg-[#1F3DFF] pt-20 pb-10 text-white"
    >
      <footer className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Timezones Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-[clamp(32px,3.8vw,52px)] leading-[1.02] font-normal tracking-[-0.02em] text-white">
              Based in India.
              <br />
              <span className="italic text-white/75">
                Working across Bengaluru, Delhi &amp; Dubai UAE, on their time too.
              </span>
            </h3>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="keycap px-5 py-2.5 text-xs font-bold text-[#141414]"
              >
                <Mail className="h-3.5 w-3.5 text-[#1F3DFF]" />
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="keycap keycap-dark px-4 py-2.5 text-xs font-bold"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#2FBF65]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="relative pb-6 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TIMEZONES.map((z, idx) => (
                <ScatterItem
                  key={z.city}
                  index={idx}
                  className="rounded-[22px] border-2 border-[#141414] bg-white p-4 text-[#141414] shadow-[0_5px_0_#141414]"
                >
                  <div className="font-mono-tech text-[10px] font-semibold text-[#6B6B66] uppercase">
                    {z.city}
                  </div>
                  <div className="font-ui mt-2 text-2xl font-bold tracking-tight">
                    {times[idx]}
                  </div>
                  <div className="font-mono-tech mt-1 text-[10px] text-[#1F3DFF]">
                    {z.note}
                  </div>
                </ScatterItem>
              ))}
            </div>
            <span
              className="kick-pill absolute right-3 -bottom-1 h-8 px-3.5 text-xs"
              style={{ ["--kr" as string]: "-3deg" }}
            >
              <span className="mr-1.5 h-2 w-2 rounded-full bg-[#1AA451]" />
              everyone online
            </span>
          </div>
        </div>

        {/* Social Sticker Tags & Back to Top */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/20 pt-8">
          <nav aria-label="Elsewhere" className="flex flex-wrap gap-3">
            {[
              { label: "LinkedIn ↗", href: PROFILE.linkedin, rot: "-3deg" },
              { label: "GitHub ↗", href: PROFILE.github, rot: "2deg" },
              { label: "AI Tutor Demo ↗", href: "https://ai-learning-companion-lilac.vercel.app", rot: "-2deg" },
              { label: "Skateboard Arena ↗", href: "https://saxena03lakshya-cmd.github.io/Skateboard-Arena/", rot: "3deg" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                style={{ ["--kr" as string]: item.rot }}
                className="kick-pill h-9 px-4 text-xs"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onBackToTop}
            className="keycap px-4 py-2.5 text-xs font-bold text-[#141414]"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#1F3DFF]" />
            Back to top
          </button>
        </div>

        {/* Giant Edge-to-Edge Wordmark + 3D Orbital Centerpiece */}
        <div className="mt-14 flex flex-col items-center justify-center gap-2 overflow-hidden text-center">
          <Footer3DRing />
          <div className="font-display select-none text-[clamp(52px,12.5vw,168px)] leading-[0.86] font-normal tracking-[-0.03em] text-white">
            Lakshya <em className="italic">Saxena</em>
          </div>
        </div>

        {/* Colophon Bottom Row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6 font-mono-tech text-[11px] text-white/80">
          <span>© 2026 Lakshya Saxena · {PROFILE.phone}</span>
          <span className="inline-flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 fill-white text-white" />
            Designed &amp; coded in India · Open to UAE relocation
          </span>
        </div>
      </footer>
    </section>
  );
}
