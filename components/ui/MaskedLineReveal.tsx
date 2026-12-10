"use client";

import { motion } from "framer-motion";
import React from "react";

interface MaskedLineRevealProps {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}

/**
 * Mask-clipped line-by-line editorial typography reveal.
 */
export function MaskedLineReveal({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
}: MaskedLineRevealProps) {
  return (
    <div className={className}>
      {lines.map((line, index) => (
        <div key={index} className="overflow-hidden">
          <motion.div
            initial={{ y: "105%", opacity: 0.15 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.78,
              delay: delay + index * 0.09,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={lineClassName}
          >
            {line}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
