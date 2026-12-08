"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Logo } from "@/components/ui/Logo";
import { contact, site } from "@/content/nrex";

const links = [
  { label: "How it works", href: "#how" },
  { label: "Prices", href: "#quote" },
  { label: "Business", href: "#business" },
  { label: "Help", href: "#help" },
];
const track = { label: "Track a parcel", href: site };
const cta = { label: "Get a price", href: "#quote" };

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 24;
    if (next !== scrolled) setScrolled(next);
  });

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 flex justify-center px-4 pt-4 sm:pt-5" style={{ zIndex: "var(--z-nav)" }}>
        <nav
          aria-label="Primary"
          className={`glass flex h-16 w-full max-w-[1180px] items-center justify-between rounded-full pl-2.5 pr-2.5 ring-1 ring-inset transition-[background-color,box-shadow] duration-700 ease-[var(--ease-heavy)] ${
            scrolled
              ? "bg-ink-900/75 ring-steel-200/10 backdrop-blur-xl shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)]"
              : "bg-ink-900/30 ring-steel-200/[0.06] backdrop-blur-md"
          }`}
        >
          <a href="#top" className="rounded-full pr-3" aria-label="NREX home">
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-4 py-2 text-[14px] font-medium text-steel-300 transition-colors duration-300 hover:text-steel-50"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <a
              href={track.href}
              className="hidden rounded-full px-4 py-2 text-[14px] font-medium text-steel-200 transition-colors hover:text-steel-50 sm:block"
            >
              {track.label}
            </a>
            <a
              href={cta.href}
              className="hidden rounded-full bg-signal-500 px-5 py-2.5 text-[14px] font-semibold text-ink-950 transition-[transform,background-color] duration-500 ease-[var(--ease-heavy)] hover:bg-signal-400 active:scale-[0.98] sm:block"
            >
              {cta.label}
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-inset ring-steel-200/10 lg:hidden"
            >
              <span
                className={`absolute h-[1.5px] w-[18px] bg-steel-100 transition-transform duration-500 ease-[var(--ease-heavy)] ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-[18px] bg-steel-100 transition-transform duration-500 ease-[var(--ease-heavy)] ${
                  open ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 flex flex-col justify-between bg-ink-950/90 px-6 pb-10 pt-32 backdrop-blur-3xl lg:hidden"
            style={{ zIndex: "var(--z-menu)" }}
          >
            <ul className="flex flex-col gap-2">
              {[...links, track].map((l, i) => (
                <li key={l.label} className="overflow-hidden">
                  <motion.div
                    initial={reduce ? false : { y: 48, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="font-wide block py-1 text-4xl font-bold tracking-[-0.03em] text-steel-50"
                    >
                      {l.label}
                    </a>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              initial={reduce ? false : { y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <a
                href={cta.href}
                onClick={() => setOpen(false)}
                className="rounded-full bg-signal-500 py-4 text-center text-base font-semibold text-ink-950"
              >
                {cta.label}
              </a>
              <a href={contact.phoneHref} className="text-center text-sm text-steel-400">
                {contact.phone}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
