"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { Logo } from "@/components/ui/Brand";
import { useMode, type Mode } from "@/lib/mode";

const links = [
  { href: "#prices", label: "Prices" },
  { href: "#track", label: "Track" },
  { href: "#ways", label: "How it works" },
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
    <div
      role="tablist"
      aria-label="Who is sending?"
      className={`relative flex rounded-full bg-white/[0.06] p-1 ring-1 ring-inset ring-white/10 ${className}`}
    >
      {opts.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={mode === o.id}
          onClick={() => setMode(o.id)}
          className={`relative z-10 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-300 ${
            mode === o.id ? "text-forest-950" : "text-white/70 hover:text-white"
          }`}
        >
          {mode === o.id && (
            <motion.span
              layoutId="mode-pill"
              className="absolute inset-0 -z-10 rounded-full bg-volt-400"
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[var(--z-nav)] flex justify-center px-3 pt-3">
      <nav
        className={`flex w-full max-w-[1240px] items-center justify-between gap-4 rounded-full py-2 pl-5 pr-2 transition-[background-color,box-shadow] duration-500 ${
          scrolled
            ? "bg-forest-950/85 shadow-[0_20px_50px_-24px_rgba(3,20,12,0.9)] ring-1 ring-white/10 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <a href="#top" aria-label="NREX home">
          <Logo dark />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[14px] font-medium text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ModeSwitch className="hidden md:flex" />
          <a
            href="https://nrex.uk/"
            className="hidden px-3 text-[14px] font-medium text-white/80 hover:text-white sm:block"
          >
            Log in
          </a>
          <a
            href="#quote"
            className="rounded-full bg-volt-400 px-4 py-2.5 text-[14px] font-semibold text-forest-950 transition-colors hover:bg-volt-300"
          >
            Get a price
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] text-white lg:hidden"
          >
            {open ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-3 top-[76px] z-[var(--z-menu)] rounded-[28px] bg-forest-950/95 p-4 ring-1 ring-white/10 backdrop-blur-xl lg:hidden"
          >
            <ModeSwitch className="mb-3 w-max md:hidden" />
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
                className="font-display block rounded-2xl px-4 py-3 text-2xl font-bold text-white hover:bg-white/[0.06]"
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
