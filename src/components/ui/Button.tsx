import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  icon?: "arrow" | "down";
  className?: string;
};

/**
 * Pill button with a nested icon island. Primary is the only place the
 * NREX green is used as a fill.
 */
export function Button({ href, children, variant = "primary", icon = "arrow", className = "" }: Props) {
  const Icon = icon === "down" ? ArrowDown : ArrowUpRight;
  const base =
    "group inline-flex items-center gap-3 whitespace-nowrap rounded-full py-2 pl-6 pr-2 text-[15px] font-semibold transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-heavy)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal-400";
  const styles =
    variant === "primary"
      ? "bg-signal-500 text-ink-950 hover:bg-signal-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_30px_-12px_rgba(34,179,94,0.5)]"
      : "bg-white/[0.04] text-steel-100 ring-1 ring-inset ring-steel-200/15 hover:bg-white/[0.08]";
  const island =
    variant === "primary" ? "bg-ink-950/90 text-signal-300" : "bg-white/[0.08] text-steel-100";

  const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const content = (
    <>
      <span>{children}</span>
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full ${island} transition-transform duration-500 ease-[var(--ease-heavy)] ${
          icon === "down"
            ? "group-hover:translate-y-[2px]"
            : "group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:scale-105"
        }`}
      >
        <Icon size={16} weight="bold" />
      </span>
    </>
  );

  if (isExternal || href.startsWith("#")) {
    return (
      <a href={href} className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {content}
    </Link>
  );
}
