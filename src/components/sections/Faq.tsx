"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { faqs, contact } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="help" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <SectionHead title="Questions, answered." />
          <p className="mt-4 max-w-[40ch] text-[17px] leading-relaxed text-ink-2">
            Can&apos;t find it here? Real people reply within {contact.replyTime} at{" "}
            <a href={`mailto:${contact.email}`} className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
              {contact.email}
            </a>{" "}
            or on{" "}
            <a href={contact.phoneHref} className="whitespace-nowrap text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
              {contact.phone}
            </a>
            .
          </p>
        </div>

        <div className="border-t border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-[17px] text-ink">{f.q}</span>
                  <Plus size={16} className={`shrink-0 text-ink-2 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[60ch] pb-6 text-[15px] leading-relaxed text-ink-2">{f.a}</p>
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
