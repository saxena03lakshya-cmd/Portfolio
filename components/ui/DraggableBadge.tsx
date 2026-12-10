"use client";

import { motion } from "framer-motion";
import { Move } from "lucide-react";

interface DraggableBadgeProps {
  label: string;
  sublabel?: string;
  variant?: "cobalt" | "obsidian" | "paper";
  initialRotate?: number;
  constraintsRef?: React.RefObject<Element | null>;
  className?: string;
}

/**
 * Physics-draggable tactile badge with spring elasticity ("Drag Me").
 */
export function DraggableBadge({
  label,
  sublabel = "DRAG ME",
  variant = "cobalt",
  initialRotate = -3,
  constraintsRef,
  className = "",
}: DraggableBadgeProps) {
  const styles =
    variant === "cobalt"
      ? "bg-[#0044FF] text-white border-[#336DFF]"
      : variant === "paper"
      ? "bg-[#F4F4F0] text-[#08080A] border-[#08080A]/25"
      : "bg-[#121218] text-[#F4F4F0] border-white/20";

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.28}
      dragMomentum
      dragTransition={{ bounceStiffness: 340, bounceDamping: 22 }}
      initial={{ rotate: initialRotate }}
      whileHover={{ scale: 1.04, rotate: 0 }}
      whileDrag={{ scale: 1.08, rotate: initialRotate * -1.4, zIndex: 40 }}
      className={`inline-flex cursor-grab items-center gap-2.5 border px-3.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.45)] select-none active:cursor-grabbing ${styles} ${className}`}
    >
      <Move className="h-3.5 w-3.5 shrink-0 opacity-80" />
      <div className="leading-tight">
        <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase opacity-75">
          {sublabel}
        </div>
        <div className="font-mono-tech text-xs font-semibold tracking-wide">{label}</div>
      </div>
      <span className="ml-1 inline-block h-2 w-2 bg-current opacity-85" />
    </motion.div>
  );
}
