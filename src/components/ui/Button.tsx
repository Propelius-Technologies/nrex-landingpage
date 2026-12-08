import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "quiet";
  className?: string;
  arrow?: boolean;
};

const styles = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  quiet: "text-ink ring-1 ring-inset ring-line hover:bg-surface",
};

/** Pill button. Primary is the one green action; quiet is everything else. */
export function Button({ href, children, variant = "primary", className = "", arrow = false }: Props) {
  return (
    <a
      href={href}
      className={`inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] font-medium transition-colors duration-200 ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight size={15} />}
    </a>
  );
}
