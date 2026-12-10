"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { QueenModel } from "@/components/gambit/ChromeQueenCanvas";
import { CHESS_MOVES } from "@/content/content";

interface BoardStageProps {
  activeMoveIndex: number;
}

function BoardStage({ activeMoveIndex }: BoardStageProps) {
  const pieceRef = useRef<THREE.Group | null>(null);
  const move = CHESS_MOVES[Math.min(activeMoveIndex, CHESS_MOVES.length - 1)];

  const targetPos = useMemo(() => {
    const [file, rank] = move.boardCoords;
    return new THREE.Vector3((file - 3.5) * 0.72, 0.08, (3.5 - rank) * 0.72);
  }, [move]);

  const squares = useMemo(() => {
    const arr: { x: number; z: number; light: boolean; file: number; rank: number }[] = [];
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        arr.push({
          x: (f - 3.5) * 0.72,
          z: (3.5 - r) * 0.72,
          light: (f + r) % 2 === 1,
          file: f,
          rank: r,
        });
      }
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!pieceRef.current) return;
    pieceRef.current.position.lerp(targetPos, Math.min(1, delta * 5.5));
  });

  return (
    <group rotation={[0.14, -0.35, 0]} position={[0, -0.45, 0]}>
      {/* Base Rim */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[6.15, 0.14, 6.15]} />
        <meshStandardMaterial color="#11131A" metalness={0.8} roughness={0.3} />
      </mesh>

      {squares.map((sq) => {
        const isActive = sq.file === move.boardCoords[0] && sq.rank === move.boardCoords[1];
        return (
          <mesh key={`${sq.file}-${sq.rank}`} position={[sq.x, 0.01, sq.z]}>
            <boxGeometry args={[0.7, 0.04, 0.7]} />
            <meshStandardMaterial
              color={isActive ? "#2B4BFF" : sq.light ? "#252936" : "#0B0D12"}
              emissive={isActive ? "#2B4BFF" : "#000000"}
              emissiveIntensity={isActive ? 0.65 : 0}
              metalness={0.5}
              roughness={0.4}
            />
          </mesh>
        );
      })}

      {/* Gliding Chrome Queen */}
      <group ref={pieceRef} position={[targetPos.x, 0.08, targetPos.z]}>
        <QueenModel scale={0.48} pointerFollow={false} />
      </group>
    </group>
  );
}

/**
 * 03 THE MOVES — Pinned angled 3D Chessboard that glides the Chrome Queen
 * across coordinates as the user scrolls through Lakshya's career moves.
 */
export function ChessboardScene({ activeMoveIndex }: { activeMoveIndex: number }) {
  const [useStatic, setUseStatic] = useState(false);
  const move = CHESS_MOVES[Math.min(activeMoveIndex, CHESS_MOVES.length - 1)];

  useEffect(() => {
    const check = () => {
      setUseStatic(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 768
      );
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (useStatic) {
    return (
      <div className="grid grid-cols-8 gap-1 border border-[#D9DCE1]/20 bg-[#0D0F15] p-3">
        {Array.from({ length: 64 }, (_, idx) => {
          const rank = 7 - Math.floor(idx / 8);
          const file = idx % 8;
          const active = file === move.boardCoords[0] && rank === move.boardCoords[1];
          const light = (file + rank) % 2 === 1;
          return (
            <div
              key={idx}
              className={`flex aspect-square items-center justify-center font-mono-tech text-sm ${
                active
                  ? "bg-[#2B4BFF] text-white"
                  : light
                  ? "bg-[#1D212C] text-[#8A8D93]"
                  : "bg-[#090B0F] text-[#8A8D93]"
              }`}
            >
              {active ? "♛" : ""}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative h-[360px] w-full overflow-hidden border border-[#D9DCE1]/15 bg-[#08090C] sm:h-[430px]">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 3.3, 5.2], fov: 38 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.35} />
        <spotLight position={[5, 8, 4]} intensity={45} angle={0.45} penumbra={0.8} color="#F2F2F2" />
        <pointLight position={[-4, 3, -3]} intensity={20} color="#2B4BFF" />
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={3} position={[0, 5, 2]} scale={[6, 2, 1]} color="#FFFFFF" />
          <Lightformer form="rect" intensity={3.5} position={[-4, 2, 0]} scale={[4, 2, 1]} color="#2B4BFF" />
        </Environment>
        <BoardStage activeMoveIndex={activeMoveIndex} />
      </Canvas>

      <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#8A8D93] uppercase">
        <span>BOARD COORDINATE: {move.square.toUpperCase()}</span>
        <span className="text-[#2B4BFF]">{move.notation}</span>
      </div>
    </div>
  );
}
