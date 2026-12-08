/**
 * Typographic stand-in for the NREX wordmark until the official SVG is
 * supplied (drop it in /public and swap this component).
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2.5 leading-none ${className}`}>
      <span className="text-[21px] font-medium tracking-[-0.04em] text-ink">
        NRE<span className="text-accent-text">X</span>
      </span>
      <span className="hidden text-[13px] text-ink-3 sm:inline">We deliver trust</span>
    </span>
  );
}
