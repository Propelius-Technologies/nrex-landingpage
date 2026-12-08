"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { faqs, contact } from "@/content/nrex";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-[1360px] scroll-mt-20 px-5 py-12 md:py-16">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-label text-[clamp(2.5rem,5.2vw,4.75rem)] text-ink">
              <span className="block">Still got</span>
              <span className="block">questions?</span>
            </h2>
            <div className="mt-8 max-w-[380px] overflow-hidden rounded-[10px] bg-paper text-lnk shadow-label">
              <div className="border-b-2 border-lnk px-5 py-2.5">
                <span className="field text-lnk-2">Support desk</span>
              </div>
              <div className="space-y-3 px-5 py-4">
                <a href={`mailto:${contact.email}`} className="block font-mono text-[16px] font-semibold hover:text-brand">
                  {contact.email}
                </a>
                <a href={contact.phoneHref} className="block font-mono text-[16px] font-semibold hover:text-brand">
                  {contact.phone}
                </a>
                <p className="text-[14px] text-lnk-2">Real people reply within {contact.replyTime}.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-ink lg:col-span-7">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line-strong">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 py-6 text-left"
                >
                  <span className="font-mono text-[13px] text-ink-3">Q{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[19px] font-semibold text-ink transition-colors group-hover:text-accent-text">{f.q}</span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-md transition-colors ${
                      isOpen ? "bg-carbon text-white" : "bg-bg-2 text-ink"
                    }`}
                  >
                    <Plus size={16} weight="bold" className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                  </span>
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
                      <p className="max-w-[60ch] pb-7 pl-[calc(13px*3+20px)] text-[16px] leading-relaxed text-ink-2">{f.a}</p>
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
