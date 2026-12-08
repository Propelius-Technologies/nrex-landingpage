"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** Mobile-only bar that appears once the hero has scrolled away. */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const quote = document.getElementById("top");
    if (!quote) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(quote);
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-[var(--z-cta)] border-t border-steel-200/[0.08] bg-ink-900/90 px-5 py-3 backdrop-blur-xl md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-[15px] text-steel-400">
              From <span className="font-semibold text-steel-50">£2.53</span> inc. VAT
            </span>
            <a href="#quote" className="inline-flex h-11 items-center rounded-full bg-signal-500 px-5 text-[15px] font-semibold text-ink-950">
              Get a price
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
