"use client";

import type { ReactNode } from "react";
import { useMode } from "@/lib/mode";

type Key = "prices" | "ways" | "track" | "included" | "business" | "canISend" | "coverage";

/**
 * Personal and Business visitors see the same sections in a different order,
 * so each audience meets its own offer first.
 */
const order: Record<"individual" | "business", Key[]> = {
  individual: ["prices", "ways", "track", "included", "business", "canISend", "coverage"],
  business: ["business", "prices", "track", "included", "ways", "coverage", "canISend"],
};

export function Sections({ blocks }: { blocks: Record<Key, ReactNode> }) {
  const { mode } = useMode();
  return (
    <>
      {order[mode].map((k) => (
        <div key={k}>{blocks[k]}</div>
      ))}
    </>
  );
}
