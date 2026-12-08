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
          <div className="flex items-center justify-between rounded-full bg-surface py-2 pl-5 pr-2 shadow-soft ring-1 ring-line">
            <span className="text-[14px] text-ink-2">
              Parcels from <span className="font-semibold text-ink">£2.53</span>
            </span>
            <a href="#quote" className="inline-flex h-10 items-center rounded-full bg-accent px-5 text-[14px] font-semibold text-accent-ink">
              Get a price
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
