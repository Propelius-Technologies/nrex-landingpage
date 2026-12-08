"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { QuoteForm } from "@/components/QuoteForm";
import { useMode } from "@/lib/mode";
import { photos } from "@/content/nrex";

const copy = {
  individual: {
    title: (
      <>
        Send a parcel
        <br />
        from <span className="text-accent-text">£2.53</span>
      </>
    ),
    sub: "Drop off at 2,800+ lockers and ParcelShops, or book a collection. Live tracking is free on every parcel.",
  },
  business: {
    title: (
      <>
        Ship your orders
        <br />
        from <span className="text-accent-text">£1.85</span>
      </>
    ),
    sub: "Bulk rates start at your fifth parcel. Upload a CSV, print every label and reclaim the VAT.",
  },
};

export function Hero() {
  const { mode } = useMode();
  const reduce = useReducedMotion();
  const c = copy[mode];

  return (
    <section id="top" className="mx-auto max-w-[1280px] px-5 pb-16 pt-8 md:pt-12 lg:pb-24">
      <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div className="flex flex-col justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-bold leading-[0.98] text-ink">{c.title}</h1>
              <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink-2 md:text-[18px]">{c.sub}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8">
            <QuoteForm />
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-sunken lg:aspect-auto lg:min-h-[560px]"
        >
          <Image
            src={photos.hero.src}
            alt={photos.hero.alt}
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover object-[50%_35%]"
          />
        </motion.div>
      </div>
    </section>
  );
}
