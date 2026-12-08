"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "@phosphor-icons/react";
import { photos } from "@/content/nrex";
import { useMode } from "@/lib/mode";
import { QuoteForm } from "@/components/QuoteForm";
import { Stamp } from "@/components/ui/Stamp";
import { Tape } from "@/components/ui/Tape";

const copy = {
  individual: {
    lines: ["Send a parcel", "anywhere in the UK"],
    price: "from £2.53",
    sub: "Drop off at 2,800+ lockers and ParcelShops, or book a collection from your door.",
  },
  business: {
    lines: ["Ship every order", "for less"],
    price: "from £1.85",
    sub: "Bulk rates from your fifth parcel. Upload a CSV and print every label in one go.",
  },
};

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { mode } = useMode();
  const reduce = useReducedMotion();
  const c = copy[mode];

  return (
    <section id="top" className="relative mx-auto max-w-[1360px] px-5 pb-14 pt-6 md:pt-10 lg:pb-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
        {/* Words + label */}
        <div className="relative z-10 lg:col-span-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.h1
              key={mode}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease }}
              className="font-label text-[clamp(2.25rem,4.2vw,3.75rem)] text-ink"
            >
              {c.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="relative mt-2 inline-block">
                <motion.span
                  aria-hidden
                  className="tape absolute -inset-x-3 inset-y-[6%] -rotate-[1.5deg] rounded-[2px]"
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.25, ease }}
                  style={{ transformOrigin: "left" }}
                />
                <span className="relative text-white">{c.price}</span>
              </span>
            </motion.h1>
          </AnimatePresence>

          <p className="mt-6 max-w-[44ch] text-[18px] leading-relaxed text-ink-2">{c.sub}</p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium text-ink">
            {["Live tracking", "Parcel cover", "1-hour delivery slot"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-[4px] bg-brand text-white">
                  <Check size={12} weight="bold" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -1 }}
            whileHover={reduce ? undefined : { rotate: 0 }}
            whileFocus={reduce ? undefined : { rotate: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 20, delay: 0.15 }}
            className="mt-8 max-w-[680px] lg:-mr-28"
          >
            <QuoteForm />
          </motion.div>
        </div>

        {/* Photo, taped down */}
        <div className="relative lg:col-span-5 lg:pl-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-bg-2 lg:aspect-auto lg:h-full lg:min-h-[640px]">
            <Image
              src={photos.hero.src}
              alt={photos.hero.alt}
              fill
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <Tape className="absolute -top-3 left-10 h-9 w-40 rotate-[-6deg]" repeat={3} />
          <Tape className="absolute -bottom-3 right-8 h-9 w-44 rotate-[4deg]" repeat={3} />
          <div className="absolute -left-4 top-[38%] hidden sm:block lg:-left-10">
            <div className="rounded-[10px] bg-paper p-2 shadow-label">
              <Stamp tone="green" rotate={-12} sub="Every parcel">
                Tracked
              </Stamp>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
