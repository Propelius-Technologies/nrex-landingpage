/**
 * Typographic stand-in for the NREX wordmark until the official SVG is
 * supplied (drop it in /public and swap this component).
 */
export function Logo({ className = "", tone = "ink" }: { className?: string; tone?: "ink" | "white" | "label" }) {
  const main = tone === "white" ? "text-white" : tone === "label" ? "text-lnk" : "text-ink";
  const x = tone === "white" ? "text-white/60" : "text-brand";
  const sub = tone === "white" ? "text-white/60" : tone === "label" ? "text-lnk-2" : "text-ink-3";
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className={`font-display text-[24px] font-extrabold tracking-[-0.05em] ${main}`}>
        NRE<span className={x}>X</span>
      </span>
      <span className={`mt-0.5 text-[9px] font-medium ${sub}`}>We deliver trust</span>
    </span>
  );
}
