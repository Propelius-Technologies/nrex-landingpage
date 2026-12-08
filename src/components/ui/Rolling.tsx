"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * A value that rolls up into place when it changes.
 *
 * Only the incoming value animates. The outgoing one is removed at once
 * (no exit animation), so dragging a slider fast never leaves a pile of
 * half-faded numbers stacked on top of each other.
 */
export function Rolling({ text, className = "" }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={`inline-flex overflow-hidden ${className}`}>
      <motion.span
        key={text}
        initial={reduce ? false : { y: "35%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </span>
  );
}
