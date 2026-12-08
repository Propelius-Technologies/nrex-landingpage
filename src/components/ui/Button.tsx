import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ink" | "paper";
  className?: string;
  arrow?: boolean;
};

const styles = {
  primary: "bg-brand text-white hover:bg-brand-deep",
  ink: "bg-carbon text-white hover:bg-brand-deep",
  paper: "bg-paper text-lnk ring-1 ring-inset ring-lnk/80 hover:bg-white",
};

/** Rectangular button, 6px corners like the rest of the controls. */
export function Button({ href, children, variant = "primary", className = "", arrow = true }: Props) {
  return (
    <a
      href={href}
      className={`group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-md px-6 text-[15px] font-semibold transition-[background-color,transform] duration-200 active:translate-y-px ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight size={16} weight="bold" className="transition-transform duration-300 group-hover:translate-x-0.5" />}
    </a>
  );
}
