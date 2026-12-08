/**
 * Typographic stand-in for the NREX wordmark until the official SVG is
 * supplied (drop it in /public and swap this component).
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 leading-none ${className}`}>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-signal-500 text-ink-950" aria-hidden>
        <span className="font-wide text-[19px] font-extrabold">X</span>
      </span>
      <span className="font-wide text-[16px] font-extrabold tracking-[-0.01em] text-steel-50">
        NRE<span className="text-signal-400">X</span>
        <span className="ml-2 hidden font-sans text-[11px] font-medium tracking-[0.18em] text-steel-400 sm:inline">
          WE DELIVER TRUST
        </span>
      </span>
    </span>
  );
}
