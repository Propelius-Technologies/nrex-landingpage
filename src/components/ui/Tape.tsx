import type { ReactNode } from "react";

/**
 * A strip of NREX parcel tape. Place it absolutely across a corner, or use it
 * as a full-bleed band. The printed text repeats like it does on real tape.
 */
export function Tape({
  className = "",
  deep = false,
  children = "NREX",
  repeat = 8,
}: {
  className?: string;
  deep?: boolean;
  children?: ReactNode;
  repeat?: number;
}) {
  return (
    <div aria-hidden className={`tape ${deep ? "tape-deep" : ""} flex items-center overflow-hidden whitespace-nowrap ${className}`}>
      {Array.from({ length: repeat }).map((_, i) => (
        <span key={i} className="font-label shrink-0 px-5 text-[14px] uppercase tracking-[0.02em] text-white/90">
          {children}
        </span>
      ))}
    </div>
  );
}
