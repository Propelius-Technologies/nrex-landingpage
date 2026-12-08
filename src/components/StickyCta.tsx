"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";

/**
 * Mobile-only booking bar. Appears once the hero quote form has scrolled
 * away, so the primary action is never more than a thumb away.
 */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const quote = document.getElementById("quote");
    if (!quote) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0), {
      threshold: 0,
    });
    io.observe(quote);
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-3 bottom-3 z-[var(--z-cta)] md:hidden"
        >
          <a
            href="#quote"
            className="flex items-center justify-between rounded-full bg-forest-950/95 py-2 pl-5 pr-2 text-white shadow-[0_20px_40px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10 backdrop-blur-xl"
          >
            <span className="leading-tight">
              <span className="block text-[12px] text-white/55">Send a parcel</span>
              <span className="font-display block text-[18px] font-bold">
                from <span className="text-volt-400">£2.53</span>
              </span>
            </span>
            <span className="flex items-center gap-2 rounded-full bg-volt-400 px-5 py-3 text-[14px] font-semibold text-forest-950">
              Get a price <ArrowRight size={14} weight="bold" />
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
