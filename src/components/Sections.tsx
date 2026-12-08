"use client";

import type { ReactNode } from "react";
import { useMode } from "@/lib/mode";

type Key = "ways" | "prices" | "track" | "included" | "canISend" | "business" | "coverage";

const order: Record<"individual" | "business", Key[]> = {
  individual: ["ways", "prices", "track", "included", "canISend", "business", "coverage"],
  business: ["business", "prices", "track", "included", "ways", "coverage", "canISend"],
};

/** Reorders the middle of the page so each audience sees its own offer first. */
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
