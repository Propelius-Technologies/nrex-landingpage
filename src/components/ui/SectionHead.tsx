import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

/** Section heading with an optional supporting sentence underneath. */
export function SectionHead({ title, intro, className = "" }: { title: ReactNode; intro?: ReactNode; className?: string }) {
  return (
    <Reveal className={`max-w-[640px] ${className}`}>
      <h2 className="text-[28px] leading-[1.15] tracking-[-0.025em] text-ink md:text-[40px]">{title}</h2>
      {intro && <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{intro}</p>}
    </Reveal>
  );
}
