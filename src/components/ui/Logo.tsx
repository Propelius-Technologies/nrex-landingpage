/**
 * Typographic stand-in for the NREX wordmark until the official SVG is
 * supplied (drop it in /public and swap this component).
 */
export function Logo({ className = "", inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className={`font-display text-[24px] font-extrabold tracking-[-0.05em] ${inverse ? "text-white" : "text-ink"}`}>
        NRE<span className={inverse ? "text-white/70" : "text-accent"}>X</span>
      </span>
      <span className={`mt-0.5 text-[9px] font-medium ${inverse ? "text-white/60" : "text-ink-3"}`}>We deliver trust</span>
    </span>
  );
}
