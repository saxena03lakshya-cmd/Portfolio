"use client";

import React from "react";
import { motion } from "framer-motion";

interface ScatterItemProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
  /** Deterministic scatter offsets so elements fly in one after another from 3D space */
  seed?: number;
}

/**
 * Wraps any card, badge, or block so it starts scattered in space
 * and arrives sequentially one after another when entering the viewport.
 */
export function ScatterItem({
  children,
  index = 0,
  className = "",
  seed = index,
}: ScatterItemProps) {
  const dirX = seed % 2 === 0 ? -36 : 36;
  const dirY = 44 + (seed % 3) * 14;
  const rot = (seed % 2 === 0 ? -1 : 1) * (3 + (seed % 4) * 1.6);

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: dirX,
        y: dirY,
        rotate: rot,
        scale: 0.9,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.72,
        delay: Math.min(index * 0.09, 0.54),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
