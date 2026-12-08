"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const tones = {
  green: "text-brand",
  ink: "text-lnk",
  red: "text-danger",
  white: "text-white",
};

/**
 * Rubber stamp. Lands with a short "thunk" (scales down from 1.5 and settles)
 * whenever its key changes, so the parent controls when it is re-stamped.
 */
export function Stamp({
  children,
  tone = "green",
  rotate = -8,
  className = "",
  sub,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  rotate?: number;
  className?: string;
  sub?: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { rotate } : { opacity: 0, scale: 1.5, rotate: rotate - 6 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ type: "spring", stiffness: 520, damping: 22, mass: 0.7 }}
      className={`pointer-events-none inline-block select-none ${tones[tone]} ${className}`}
    >
      <div className="stamp-ink rounded-lg border-[3px] border-current p-[3px]">
        <div className="rounded-[5px] border border-current px-3 py-1.5 text-center">
          <div className="font-label text-[clamp(1.25rem,2.4vw,1.75rem)] uppercase leading-none tracking-[-0.02em]">{children}</div>
          {sub && <div className="field mt-1 text-[10px]">{sub}</div>}
        </div>
      </div>
    </motion.div>
  );
}
