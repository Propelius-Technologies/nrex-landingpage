"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowClockwise } from "@phosphor-icons/react";
import { photos } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";
import { Barcode } from "@/components/ui/Barcode";
import { Stamp } from "@/components/ui/Stamp";
import { Tape } from "@/components/ui/Tape";

const events = [
  { title: "Booked", detail: "Label created", time: "MON 09:12" },
  { title: "Dropped at locker", detail: "Bradford BD6", time: "MON 09:41" },
  { title: "At the sorting hub", detail: "Leeds", time: "MON 21:05" },
  { title: "Out for delivery", detail: "Your slot: 14:00 to 15:00", time: "TUE 08:30" },
  { title: "Delivered", detail: "Photo taken, left in safe place", time: "TUE 14:22" },
];

const STEP_MS = 850;

/**
 * One parcel's journey, played once on view. Each scan prints its time and
 * the label is stamped DELIVERED at the end. Replay runs it again.
 */
export function Tracking() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);
  const [run, setRun] = useState(0);
  const last = events.length - 1;

  useEffect(() => {
    if (!inView || step >= last) return;
    const t = setTimeout(() => setStep((s) => (reduce ? last : s + 1)), reduce ? 0 : step < 0 ? 250 : STEP_MS);
    return () => clearTimeout(t);
  }, [inView, step, run, reduce, last]);

  return (
    <section id="track" className="mx-auto max-w-[1360px] scroll-mt-20 px-5 py-24 md:py-32">
      <SectionHead
        lines={["Proof at", "every scan"]}
        aside="A one-hour delivery slot, a photo when it lands, and a link your recipient can follow too. Tracking is free on every parcel."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-0">
        <div className="relative lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <div className="relative aspect-square overflow-hidden rounded-[10px] bg-bg-2 lg:aspect-auto lg:h-full">
            <Image
              src={photos.tracking.src}
              alt={photos.tracking.alt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <Tape className="absolute -top-3 right-12 h-9 w-36 rotate-[5deg]" repeat={3} />
        </div>

        <div ref={ref} className="relative z-10 lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:py-14 lg:pr-0">
          <div className="relative overflow-hidden rounded-[10px] bg-paper text-lnk shadow-label lg:mr-0">
            {/* Label header */}
            <div className="grid grid-cols-[1fr_auto] border-b-2 border-lnk">
              <div className="px-6 py-4 md:px-8">
                <div className="field text-lnk-2">Tracking number</div>
                <div className="mt-1 font-mono text-[clamp(1.1rem,2.4vw,1.6rem)] font-semibold tracking-wide">NRX 4821 0093 GB</div>
                <div className="mt-1 text-[13px] text-lnk-2">Example parcel, Bradford to Leeds</div>
              </div>
              <div className="flex flex-col items-end justify-between border-l-2 border-lnk px-5 py-4">
                <Barcode value="NRX48210093GB" className="h-10 w-28 text-lnk md:w-36" />
                <button
                  onClick={() => {
                    setStep(-1);
                    setRun((r) => r + 1);
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-[4px] px-2 py-1 text-[13px] font-semibold text-brand hover:bg-paper-2"
                >
                  <ArrowClockwise size={14} weight="bold" /> Replay
                </button>
              </div>
            </div>

            {/* Scans */}
            <ol className="px-6 pb-28 pt-3 md:px-8 md:pb-3">
              {events.map((e, i) => {
                const reached = i <= step;
                return (
                  <li
                    key={e.title}
                    className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-dashed border-lnk/15 py-3.5 last:border-0"
                  >
                    <span className={`font-mono text-[12px] tabular-nums ${reached ? "text-lnk" : "text-lnk/25"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <div className={`text-[16px] font-semibold transition-colors duration-300 ${reached ? "text-lnk" : "text-lnk/30"}`}>
                        {e.title}
                      </div>
                      <div className={`text-[14px] transition-colors duration-300 ${reached ? "text-lnk-2" : "text-lnk/25"}`}>
                        {e.detail}
                      </div>
                    </div>
                    <AnimatePresence>
                      {reached ? (
                        <motion.span
                          key={`${run}-t`}
                          initial={reduce ? false : { opacity: 0, x: 8 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="rounded-[3px] bg-lnk px-2 py-1 font-mono text-[12px] font-medium text-white"
                        >
                          {e.time}
                        </motion.span>
                      ) : (
                        <span className="rounded-[3px] px-2 py-1 font-mono text-[12px] text-lnk/25">--- --:--</span>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ol>

            {/* The stamp */}
            <div className="pointer-events-none absolute bottom-5 left-8 md:left-auto md:right-[26%]">
              {step >= last && (
                <Stamp key={run} tone="green" rotate={-11} sub="Tue 14:22, safe place">
                  Delivered
                </Stamp>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
