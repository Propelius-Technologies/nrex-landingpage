import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "volt" | "ghost" | "ghost-dark";
  className?: string;
};

const styles = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_14px_30px_-14px_rgba(15,94,49,0.8)]",
  volt: "bg-volt-400 text-forest-950 hover:bg-volt-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_14px_34px_-14px_rgba(200,245,106,0.6)]",
  ghost: "bg-ink-900/[0.04] text-ink-900 ring-1 ring-inset ring-ink-900/10 hover:bg-ink-900/[0.08]",
  "ghost-dark": "bg-white/[0.06] text-white ring-1 ring-inset ring-white/15 hover:bg-white/[0.12]",
};
const islands = {
  primary: "bg-white/15 text-white",
  volt: "bg-forest-950 text-volt-400",
  ghost: "bg-ink-900 text-paper-50",
  "ghost-dark": "bg-white text-forest-950",
};

/** Pill button with an icon island that nudges toward the destination on hover. */
export function Button({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 whitespace-nowrap rounded-full py-2 pl-6 pr-2 text-[15px] font-semibold transition-[transform,background-color] duration-500 ease-[var(--ease-heavy)] active:scale-[0.97] ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full ${islands[variant]} transition-transform duration-500 ease-[var(--ease-heavy)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:scale-105`}
      >
        <ArrowUpRight size={16} weight="bold" />
      </span>
    </a>
  );
}
