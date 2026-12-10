"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

interface SoundContextValue {
  soundOn: boolean;
  toggleSound: () => void;
  playMoveClick: (pitch?: number) => void;
}

const SoundContext = createContext<SoundContextValue>({
  soundOn: false,
  toggleSound: () => {},
  playMoveClick: () => {},
});

export function useSound() {
  return useContext(SoundContext);
}

/**
 * Web Audio API ambient harmonic drone (off by default) + tactile chess-move clicks.
 */
export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [soundOn, setSoundOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  const ensureAudio = useCallback(() => {
    if (ctxRef.current) return ctxRef.current;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0.0;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 340;

    filter.connect(master);
    master.connect(ctx.destination);

    // Subtle dark-void drone (D2 + A2 + F#3 faint)
    const freqs = [73.42, 110.0, 146.83];
    const oscs: OscillatorNode[] = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      g.gain.value = idx === 0 ? 0.25 : 0.08;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return osc;
    });

    ctxRef.current = ctx;
    masterGainRef.current = master;
    oscNodesRef.current = oscs;
    return ctx;
  }, []);

  const toggleSound = useCallback(() => {
    const ctx = ensureAudio();
    if (!ctx || !masterGainRef.current) return;

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    setSoundOn((prev) => {
      const next = !prev;
      const now = ctx.currentTime;
      masterGainRef.current!.gain.cancelScheduledValues(now);
      masterGainRef.current!.gain.linearRampToValueAtTime(next ? 0.065 : 0.0, now + 0.45);
      return next;
    });
  }, [ensureAudio]);

  const playMoveClick = useCallback(
    (pitch = 420) => {
      if (!soundOn || !ctxRef.current) return;
      const ctx = ctxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(pitch, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.09);

      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    },
    [soundOn]
  );

  useEffect(() => {
    return () => {
      oscNodesRef.current.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore
        }
      });
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  return (
    <SoundContext.Provider value={{ soundOn, toggleSound, playMoveClick }}>
      {children}
    </SoundContext.Provider>
  );
}
