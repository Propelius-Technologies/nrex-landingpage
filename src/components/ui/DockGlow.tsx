"use client";

import type { ReactNode } from "react";
import { useVisited } from "@/lib/courier";

/**
 * Marks an element as a courier stop and lights it once the package lands.
 * Used on the closing Sign up button: the load has arrived, the next step is yours.
 */
export function DockGlow({ id, children }: { id: string; children: ReactNode }) {
  const arrived = useVisited(id);
  return (
    <span data-pkg={id} className="relative inline-flex">
      <span
        aria-hidden
        className={`pointer-events-none absolute -inset-1.5 rounded-full ring-2 ring-signal-400/70 transition-[opacity,transform] duration-700 ease-[var(--ease-heavy)] ${
          arrived ? "scale-100 opacity-100 [animation:dockPulse_2.4s_var(--ease-out-expo)_infinite]" : "scale-90 opacity-0"
        }`}
      />
      {children}
    </span>
  );
}
