"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";

interface ScrambleTextProps {
  text: string;
  className?: string;
}

/**
 * Razorpay-style scramble-decode text heading triggered when entering viewport.
 */
export function ScrambleText({ text, className = "" }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(text);
  const hasPlayed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasPlayed.current) return;
        hasPlayed.current = true;

        let frame = 0;
        const totalFrames = Math.max(18, text.length * 2);
        const timer = setInterval(() => {
          frame++;
          const progress = frame / totalFrames;
          const next = text
            .split("")
            .map((ch, idx) => {
              if (ch === " ") return " ";
              if (idx / text.length < progress) return ch;
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join("");
          setDisplay(next);

          if (frame >= totalFrames) {
            clearInterval(timer);
            setDisplay(text);
          }
        }, 28);
      },
      { threshold: 0.3 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [text]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
