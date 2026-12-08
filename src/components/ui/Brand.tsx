/**
 * Typographic stand-in for the NREX wordmark. Swap for the official logo
 * SVG (public/nrex-logo.svg) once the brand files are supplied.
 */
export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} aria-label="NREX, we deliver trust">
      <span
        className={`font-display text-[26px] font-extrabold tracking-[-0.06em] ${dark ? "text-white" : "text-forest-900"}`}
      >
        NRE<span className={dark ? "text-volt-400" : "text-brand-600"}>X</span>
      </span>
      <span
        className={`mt-0.5 text-[7.5px] font-semibold uppercase tracking-[0.32em] ${dark ? "text-white/50" : "text-ink-500"}`}
      >
        We deliver trust
      </span>
    </span>
  );
}

/** A printed strip of NREX tape. Used as divider, badge and marquee. */
export function TapeText({ children = "NREX · WE DELIVER TRUST · " }: { children?: string }) {
  return (
    <span className="font-display text-[13px] font-extrabold uppercase tracking-[0.18em] text-white/95">{children}</span>
  );
}

/** Small mono eyebrow label above section titles. */
export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
        dark ? "bg-white/[0.06] text-volt-300 ring-1 ring-inset ring-white/10" : "bg-brand-600/[0.08] text-brand-700"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-volt-400" : "bg-brand-500"}`} />
      {children}
    </span>
  );
}
