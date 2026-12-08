import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "inverse";
  className?: string;
};

const styles = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  secondary: "bg-surface text-ink ring-1 ring-inset ring-line-strong hover:bg-sunken",
  inverse: "bg-white text-brand-deep hover:bg-white/90",
};

/** Pill button. One label per intent across the page (see README). */
export function Button({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <a
      href={href}
      className={`inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full px-6 text-[15px] font-semibold transition-[background-color,transform] duration-300 active:translate-y-px ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
