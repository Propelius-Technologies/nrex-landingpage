"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { faqs, contact } from "@/content/nrex";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-[880px] scroll-mt-20 px-5 py-20 md:py-28">
      <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] text-ink">Questions</h2>
      <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
        Can&apos;t find your answer? Email{" "}
        <a href={`mailto:${contact.email}`} className="font-semibold text-accent-text hover:underline">
          {contact.email}
        </a>{" "}
        or call{" "}
        <a href={contact.phoneHref} className="font-semibold text-accent-text hover:underline">
          {contact.phone}
        </a>
        . We reply within {contact.replyTime}.
      </p>

      <div className="mt-10 border-t border-line">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b border-line">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className="text-[18px] font-semibold text-ink">{f.q}</span>
                <Plus
                  size={18}
                  weight="bold"
                  className={`shrink-0 text-ink-3 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[62ch] pb-6 text-[16px] leading-relaxed text-ink-2">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
