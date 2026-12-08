"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Mode = "individual" | "business";

const ModeContext = createContext<{ mode: Mode; setMode: (m: Mode) => void }>({
  mode: "individual",
  setMode: () => {},
});

/**
 * The Individual / Business switch in the nav. On today's site it only
 * changes its own highlight; here it re-voices the hero and reorders the
 * page so each audience sees its own offer first.
 */
export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("individual");
  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>;
}

export function useMode() {
  return useContext(ModeContext);
}
