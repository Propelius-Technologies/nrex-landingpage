"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { Logo } from "@/components/ui/Logo";
import { useMode, type Mode } from "@/lib/mode";
import { site } from "@/content/nrex";

const links = [
  { href: "#prices", label: "Prices" },
  { href: "#ways", label: "How to send" },
  { href: "#track", label: "Tracking" },
  { href: "#business", label: "Business" },
  { href: "#coverage", label: "Locations" },
];

export function ModeSwitch({ className = "" }: { className?: string }) {
  const { mode, setMode } = useMode();
  const opts: { id: Mode; label: string }[] = [
    { id: "individual", label: "Personal" },
    { id: "business", label: "Business" },
  ];
  return (
    <div role="tablist" aria-label="Who is sending?" className={`relative flex rounded-full bg-sunken p-1 ${className}`}>
      {opts.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={mode === o.id}
          onClick={() => setMode(o.id)}
          className={`relative z-10 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-300 ${
            mode === o.id ? "text-ink" : "text-ink-3 hover:text-ink"
          }`}
        >
          {mode === o.id && (
            <motion.span
              layoutId="mode-pill"
              className="absolute inset-0 -z-10 rounded-full bg-surface shadow-soft"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  return (
    <header
      className={`sticky top-0 z-[var(--z-nav)] border-b bg-bg/85 backdrop-blur-xl transition-colors duration-300 ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5">
        <a href="#top" aria-label="NREX home">
          <Logo />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[14px] font-medium text-ink-2 transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ModeSwitch className="hidden md:flex" />
          <a href={site} className="hidden text-[14px] font-medium text-ink-2 hover:text-ink sm:block">
            Log in
          </a>
          <a
            href="#quote"
            className="inline-flex h-10 items-center rounded-full bg-accent px-4 text-[14px] font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            Get a price
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-sunken text-ink lg:hidden"
          >
            {open ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line bg-bg lg:hidden"
          >
            <div className="px-5 py-4">
              <ModeSwitch className="mb-3 w-max md:hidden" />
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display block py-2.5 text-[22px] font-bold text-ink"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
