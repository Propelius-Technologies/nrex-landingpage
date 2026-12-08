"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { faqs, contact } from "@/content/nrex";
import { Reveal } from "@/components/ui/Reveal";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="help" className="relative scroll-mt-24 py-28 sm:py-40" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <Reveal className="lg:col-span-4">
          <h2
            id="faq-title"
            className="font-wide max-w-[12ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-steel-50 sm:text-6xl"
          >
            Questions, answered.
          </h2>
          <p className="mt-6 max-w-[36ch] text-lg leading-relaxed text-steel-400">
            Real people reply within {contact.replyTime}.
          </p>
          <div className="mt-8 flex flex-col gap-2 text-[15px]">
            <a href={`mailto:${contact.email}`} className="text-steel-100 transition-colors hover:text-signal-300">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="font-mono text-steel-100 transition-colors hover:text-signal-300">
              {contact.phone}
            </a>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:col-start-6">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-steel-200/[0.08] first:border-t">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span
                    className={`font-semiwide text-lg font-bold tracking-[-0.015em] transition-colors duration-500 sm:text-xl ${
                      isOpen ? "text-steel-50" : "text-steel-300 group-hover:text-steel-50"
                    }`}
                  >
                    {f.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 ring-inset transition-[transform,background-color] duration-500 ease-[var(--ease-heavy)] ${
                      isOpen ? "rotate-45 bg-signal-500 text-ink-950 ring-signal-400" : "text-steel-300 ring-steel-200/15"
                    }`}
                  >
                    <Plus size={14} weight="bold" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-7 text-[16px] leading-relaxed text-steel-400">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
