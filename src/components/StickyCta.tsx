"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** Mobile-only bar that appears once the hero quote form has scrolled away. */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const quote = document.getElementById("quote");
    if (!quote) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(quote);
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-3 bottom-3 z-[var(--z-cta)] md:hidden"
        >
          <div className="flex items-center justify-between rounded-[10px] bg-paper py-2 pl-4 pr-2 text-lnk shadow-label ring-1 ring-lnk/10">
            <span className="flex items-baseline gap-2">
              <span className="field text-lnk-2">From</span>
              <span className="font-label text-[28px]">£2.53</span>
            </span>
            <a href="#quote" className="inline-flex h-11 items-center rounded-md bg-brand px-5 text-[15px] font-semibold text-white">
              Get a price
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
