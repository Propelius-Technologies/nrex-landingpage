"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowClockwise, Check } from "@phosphor-icons/react";
import { photos } from "@/content/nrex";
import { Reveal } from "@/components/ui/Reveal";

const events = [
  { title: "Booked", detail: "Label created", time: "Mon 09:12" },
  { title: "Dropped at locker", detail: "Bradford BD6", time: "Mon 09:41" },
  { title: "At the sorting hub", detail: "Leeds", time: "Mon 21:05" },
  { title: "Out for delivery", detail: "Your slot: 14:00 to 15:00", time: "Tue 08:30" },
  { title: "Delivered", detail: "Photo taken, left in safe place", time: "Tue 14:22" },
];

const STEP_MS = 900;

/**
 * A working miniature of the tracking timeline, played once when it
 * scrolls into view. It tells the story of one parcel instead of
 * listing tracking features.
 */
export function Tracking() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);
  const [run, setRun] = useState(0);
  const last = events.length - 1;

  useEffect(() => {
    if (!inView) return;
    if (step >= last) return;
    const t = setTimeout(() => setStep((s) => (reduce ? last : s + 1)), reduce ? 0 : step < 0 ? 200 : STEP_MS);
    return () => clearTimeout(t);
  }, [inView, step, run, reduce, last]);

  return (
    <section id="track" className="mx-auto max-w-[1280px] scroll-mt-20 px-5 py-20 md:py-28">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <Reveal>
            <h2 className="font-display max-w-[16ch] text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] text-ink">
              Know where it is at every scan
            </h2>
            <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-ink-2">
              A one-hour delivery slot, a photo when it lands, and a link your recipient can follow too.
            </p>
          </Reveal>

          <div ref={ref} className="mt-10 rounded-[20px] bg-surface p-6 ring-1 ring-line md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="text-[13px] text-ink-3">Example parcel, Bradford to Leeds</div>
                <div className="mt-1 font-mono text-[15px] text-ink">NRX 4821 0093 GB</div>
              </div>
              <button
                onClick={() => {
                  setStep(-1);
                  setRun((r) => r + 1);
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold text-accent-text hover:bg-accent-soft"
              >
                <ArrowClockwise size={14} weight="bold" /> Replay
              </button>
            </div>

            <ol className="relative mt-6">
              <span className="absolute bottom-3 left-[11px] top-3 w-px bg-line-strong" aria-hidden />
              <motion.span
                className="absolute left-[11px] top-3 w-px origin-top bg-accent"
                style={{ height: "calc(100% - 24px)" }}
                initial={false}
                animate={{ scaleY: Math.max(0, step) / last }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden
              />
              {events.map((e, i) => {
                const reached = i <= step;
                return (
                  <li key={e.title} className="relative flex gap-4 py-2.5">
                    <span
                      className={`relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
                        reached ? "bg-accent text-accent-ink" : "bg-surface ring-2 ring-inset ring-line-strong"
                      }`}
                    >
                      {reached && <Check size={12} weight="bold" />}
                    </span>
                    <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4">
                      <div>
                        <div className={`text-[15px] font-semibold transition-colors ${reached ? "text-ink" : "text-ink-3"}`}>
                          {e.title}
                        </div>
                        <div className="text-[14px] text-ink-3">{e.detail}</div>
                      </div>
                      <div className="font-mono text-[12px] text-ink-3">{e.time}</div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-[20px] bg-sunken lg:min-h-full">
          <Image
            src={photos.tracking.src}
            alt={photos.tracking.alt}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
