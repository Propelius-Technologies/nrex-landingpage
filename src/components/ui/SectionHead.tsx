import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Section heading in label lettering with an optional sentence beside it.
 * `lines` are set one per row, so each heading reads like a printed label.
 */
export function SectionHead({ lines, aside, className = "" }: { lines: ReactNode[]; aside?: ReactNode; className?: string }) {
  return (
    <Reveal className={`grid items-end gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16 ${className}`}>
      <h2 className="font-label text-[clamp(2.5rem,5.2vw,4.75rem)] text-ink">
        {lines.map((l, i) => (
          <span key={i} className="block">
            {l}
          </span>
        ))}
      </h2>
      {aside && <p className="max-w-[46ch] pb-2 text-[17px] leading-relaxed text-ink-2">{aside}</p>}
    </Reveal>
  );
}
