"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { faqs, contact } from "@/content/nrex";
import { Eyebrow } from "@/components/ui/Brand";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto grid max-w-[1240px] scroll-mt-24 gap-12 px-5 py-24 md:py-32 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <Eyebrow>Questions</Eyebrow>
        <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.95] text-forest-900">
          Good questions,
          <br />
          straight answers.
        </h2>
        <div className="mt-8 rounded-[24px] bg-paper-50 p-6 ring-1 ring-ink-900/[0.06]">
          <div className="text-[15px] font-semibold text-forest-900">Still stuck? Talk to a person.</div>
          <div className="mt-1 text-[14px] text-ink-500">We reply within {contact.replyTime}.</div>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={`mailto:${contact.email}`} className="rounded-full bg-forest-900 px-4 py-2 text-[14px] font-semibold text-white">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="rounded-full px-4 py-2 text-[14px] font-semibold text-forest-900 ring-1 ring-ink-900/15">
              {contact.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div
              key={f.q}
              className={`rounded-[24px] transition-colors duration-500 ${isOpen ? "bg-paper-50 ring-1 ring-ink-900/[0.06]" : ""}`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
              >
                <span className="font-display text-[20px] font-bold text-forest-900">{f.q}</span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                    isOpen ? "rotate-45 bg-volt-400 text-forest-950" : "bg-ink-900/[0.05] text-ink-700"
                  }`}
                >
                  <Plus size={16} weight="bold" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[60ch] px-6 pb-6 text-[16px] leading-relaxed text-ink-500">{f.a}</p>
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
