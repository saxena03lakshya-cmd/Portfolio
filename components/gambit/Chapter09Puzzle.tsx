"use client";

import { useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { PROFILE } from "@/content/content";
import { useSound } from "@/components/gambit/SoundEngine";

type SquareKey = string;

interface PieceOnBoard {
  glyph: string;
  side: "w" | "b";
  name: string;
}

const INITIAL_BOARD: Record<SquareKey, PieceOnBoard> = {
  a8: { glyph: "♜", side: "b", name: "Black Rook" },
  g8: { glyph: "♚", side: "b", name: "Black King" },
  f7: { glyph: "♟", side: "b", name: "Black Pawn" },
  h7: { glyph: "♟", side: "b", name: "Black Pawn" },
  g5: { glyph: "♕", side: "w", name: "White Queen" },
  b2: { glyph: "♗", side: "w", name: "White Bishop" },
  g1: { glyph: "♔", side: "w", name: "White King" },
};

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const RANKS = ["8", "7", "6", "5", "4", "3", "2", "1"];

/**
 * 09 FOOTER TOY — Verified Mate-in-One Chess Puzzle:
 * White Queen on g5 + White Bishop on b2 -> Qg7# is checkmate in 1!
 */
export function Chapter09Puzzle({ onBackToTop }: { onBackToTop: () => void }) {
  const [board, setBoard] = useState<Record<SquareKey, PieceOnBoard>>(INITIAL_BOARD);
  const [selected, setSelected] = useState<SquareKey | null>(null);
  const [status, setStatus] = useState<"playing" | "solved" | "wrong">("playing");
  const [revealedViaSkip, setRevealedViaSkip] = useState(false);
  const { playMoveClick } = useSound();

  const handleSquareClick = (sq: SquareKey) => {
    if (status === "solved") return;
    const piece = board[sq];

    // Select White Queen on g5
    if (piece?.side === "w" && sq === "g5") {
      setSelected("g5");
      setStatus("playing");
      playMoveClick(440);
      return;
    }

    // Attempt move from g5
    if (selected === "g5") {
      if (sq === "g7") {
        // Checkmate! Qg7#
        const next = { ...board };
        next["g7"] = next["g5"];
        delete next["g5"];
        setBoard(next);
        setSelected(null);
        setStatus("solved");
        playMoveClick(660);
      } else {
        setStatus("wrong");
        setSelected(null);
        playMoveClick(180);
      }
    }
  };

  const resetPuzzle = () => {
    setBoard(INITIAL_BOARD);
    setSelected(null);
    setStatus("playing");
    setRevealedViaSkip(false);
  };

  const emailUnlocked = status === "solved" || revealedViaSkip;

  return (
    <footer
      id="puzzle"
      className="relative bg-[#08090C] pt-20 pb-14 text-[#F2F2F2]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 border border-[#D9DCE1]/20 bg-[#0B0D13] p-6 sm:p-10 lg:grid-cols-12">
          {/* Left: Puzzle Prompt & Unlocked Email */}
          <div className="space-y-5 lg:col-span-6">
            <div className="font-mono-tech flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#2B4BFF] uppercase">
              <span className="electric-pixel" />
              09 // FOOTER TOY — MATE IN ONE
            </div>

            <h3 className="font-editorial text-4xl leading-tight sm:text-5xl">
              Solve <em className="italic text-[#2B4BFF]">Mate in 1</em> to unlock direct mail.
            </h3>

            <p className="text-sm leading-relaxed text-[#D9DCE1]/80">
              White to play. Click the <strong>White Queen (♕) on g5</strong>, then select the
              winning checkmate square protected by your Bishop on b2.
            </p>

            {status === "wrong" && (
              <div className="border border-red-500/40 bg-red-500/10 px-3.5 py-2 font-mono-tech text-xs text-red-300">
                NOT CHECKMATE — HINT: USE THE BISHOP DIAGONAL b2 → g7.
              </div>
            )}

            {emailUnlocked ? (
              <div className="border border-[#2B4BFF] bg-[#2B4BFF]/15 p-4">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#8CB0FF] uppercase">
                  <Sparkles className="h-4 w-4 text-[#2B4BFF]" />
                  {status === "solved" ? "CHECKMATE! Qg7# — POSITION WON" : "ACCESS GRANTED"}
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-editorial mt-2 block text-3xl text-white underline decoration-[#2B4BFF]"
                >
                  {PROFILE.email}
                </a>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setRevealedViaSkip(true)}
                className="font-mono-tech text-xs tracking-wider text-[#8A8D93] uppercase underline hover:text-white"
              >
                Impatient? Skip puzzle &amp; reveal email →
              </button>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={resetPuzzle}
                className="font-mono-tech inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-2 text-[11px] uppercase hover:border-[#2B4BFF]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Board
              </button>
            </div>
          </div>

          {/* Right: Interactive 8x8 Mini Chessboard */}
          <div className="flex justify-center lg:col-span-6">
            <div
              data-cursor="PLAY"
              className="grid w-full max-w-[340px] grid-cols-8 border-2 border-[#D9DCE1]/30 bg-[#08090C] p-1"
            >
              {RANKS.map((rank, rIdx) =>
                FILES.map((file, fIdx) => {
                  const sq = `${file}${rank}`;
                  const isLight = (rIdx + fIdx) % 2 === 0;
                  const piece = board[sq];
                  const isSelected = selected === sq;
                  const isSolvedSquare = status === "solved" && sq === "g7";

                  return (
                    <button
                      key={sq}
                      type="button"
                      onClick={() => handleSquareClick(sq)}
                      aria-label={`Square ${sq}${piece ? ` (${piece.name})` : ""}`}
                      className={`relative flex aspect-square items-center justify-center text-xl transition-colors sm:text-2xl ${
                        isSolvedSquare
                          ? "bg-[#2B4BFF] text-white"
                          : isSelected
                          ? "bg-[#2B4BFF]/80 text-white ring-2 ring-white"
                          : isLight
                          ? "bg-[#242834] hover:bg-[#2B4BFF]/35"
                          : "bg-[#0D0F15] hover:bg-[#2B4BFF]/35"
                      }`}
                    >
                      {piece && (
                        <span
                          className={
                            piece.side === "w"
                              ? "text-[#F2F2F2] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]"
                              : "text-[#8A8D93]"
                          }
                        >
                          {piece.glyph}
                        </span>
                      )}
                      {fIdx === 0 && (
                        <span className="pointer-events-none absolute top-0.5 left-0.5 font-mono-tech text-[8px] text-white/30">
                          {rank}
                        </span>
                      )}
                      {rIdx === 7 && (
                        <span className="pointer-events-none absolute right-0.5 bottom-0.5 font-mono-tech text-[8px] text-white/30">
                          {file}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Colophon */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.2em] text-[#8A8D93] uppercase">
          <span>© 2026 {PROFILE.name.toUpperCase()} — THE GAMBIT</span>
          <button
            type="button"
            onClick={onBackToTop}
            className="text-[#D9DCE1] hover:text-[#2B4BFF]"
          >
            BACK TO OPENING ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
