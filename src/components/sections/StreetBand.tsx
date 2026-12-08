"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { photos } from "@/content/nrex";

/**
 * Full-bleed statement. The photo slowly pulls back as you pass it: the
 * bridge between "how it works" and "what you get".
 */
export function StreetBand() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.22, 1.02]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);
  const copyY = useTransform(scrollYProgress, [0.15, 0.55], reduce ? [0, 0] : [60, 0]);
  const copyO = useTransform(scrollYProgress, [0.15, 0.5], reduce ? [1, 1] : [0, 1]);

  return (
    <section ref={ref} className="relative px-3 sm:px-5" aria-labelledby="street-title">
      <div className="relative mx-auto h-[78vh] min-h-[520px] max-w-[1600px] overflow-hidden rounded-[2rem]">
        <motion.div style={{ scale, y }} className="absolute inset-[-10%]">
          <Image src={photos.van.src} alt={photos.van.alt} fill sizes="100vw" className="grade object-cover" />
          <div className="grade-tint absolute inset-0" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/70 to-transparent" />

        <motion.div style={{ y: copyY, opacity: copyO }} className="absolute inset-x-0 bottom-0 p-6 sm:p-12 lg:p-16">
          <h2
            id="street-title"
            className="font-wide max-w-[16ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-steel-50 sm:text-6xl lg:text-7xl"
          >
            On every street, every day.
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-steel-200">
            England, Scotland, Wales and Northern Ireland. The last mile is where parcels go missing, so that is where NREX
            puts the care: a slot, a photo and a second attempt.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
