"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Package, Lockers, Warehouse, Van, Camera, Play, ArrowClockwise, BellRinging } from "@phosphor-icons/react";
import { Eyebrow } from "@/components/ui/Brand";
import { Reveal } from "@/components/ui/Reveal";

const events = [
  { icon: Package, title: "Booked", meta: "Label created · Mon 09:12", place: "Bradford BD6" },
  { icon: Lockers, title: "Dropped at locker", meta: "Scanned in · Mon 09:41", place: "Locker 0482, Bradford" },
  { icon: Warehouse, title: "At sorting hub", meta: "On the move · Mon 21:05", place: "Leeds hub" },
  { icon: Van, title: "Out for delivery", meta: "Your slot: 14:00–15:00", place: "Leeds LS1" },
  { icon: Camera, title: "Delivered", meta: "Photo taken · Tue 14:22", place: "Left in safe place" },
];

const STEP_MS = 1100;

export function TrackDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);

  const run = () => {
    setStep(-1);
    setRunning(true);
  };

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(run, 0);
    return () => clearTimeout(t);
  }, [inView]);

  useEffect(() => {
    if (!running) return;
    const last = events.length - 1;
    const t = setTimeout(
      () => {
        if (reduce) {
          setStep(last);
          setRunning(false);
        } else if (step >= last) {
          setRunning(false);
        } else {
          setStep((s) => s + 1);
        }
      },
      reduce ? 0 : step < 0 ? 300 : STEP_MS,
    );
    return () => clearTimeout(t);
  }, [running, step, reduce]);

  const progress = Math.max(0, step) / (events.length - 1);
  const done = step === events.length - 1;

  return (
    <section id="track" className="relative scroll-mt-24 overflow-hidden bg-forest-900 py-24 text-white md:py-32">
      <div className="dots-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <Eyebrow dark>Tracking that actually tells you things</Eyebrow>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5.5vw,4.4rem)] font-extrabold leading-[0.95]">
            Know where it is.
            <br />
            <span className="text-volt-400">Every single scan.</span>
          </h2>
          <p className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-white/65">
            A clean timeline, a one-hour delivery slot and a photo when it lands. Share the link and your recipient sees it
            too, so nobody needs to ask &ldquo;where&apos;s my parcel?&rdquo;
          </p>

          <div className="mt-8 flex max-w-[460px] items-center gap-2 rounded-full bg-white/[0.06] p-1.5 pl-5 ring-1 ring-inset ring-white/10">
            <span className="flex-1 font-mono text-[15px] tracking-wider text-white/80">NRX 4821 0093 GB</span>
            <button
              onClick={run}
              className="flex items-center gap-2 rounded-full bg-volt-400 px-5 py-3 text-[14px] font-semibold text-forest-950 transition-colors hover:bg-volt-300"
            >
              {done ? <ArrowClockwise size={15} weight="bold" /> : <Play size={15} weight="fill" />}
              {done ? "Replay" : "Track demo parcel"}
            </button>
          </div>
          <p className="mt-3 text-[12px] text-white/40">Demo parcel. Your real tracking number arrives the moment you book.</p>
        </Reveal>

        <div ref={ref} className="relative">
          <div className="card-dark relative overflow-hidden p-6 md:p-8">
            {/* route header */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">Bradford → Leeds</div>
                <div className="font-display mt-1 text-[26px] font-bold">
                  {done ? "Delivered" : step >= 0 ? events[step].title : "Ready"}
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-[12px] font-bold uppercase tracking-wider ${
                  done ? "bg-volt-400 text-forest-950" : "bg-white/[0.08] text-volt-300"
                }`}
              >
                {done ? "Done" : "Live"}
              </span>
            </div>

            {/* route line */}
            <div className="relative mt-6 h-2 rounded-full bg-white/[0.08]">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-volt-400"
                animate={{ width: `${progress * 100}%` }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.span
                className="absolute top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-volt-400 text-forest-950 shadow-[0_0_0_6px_rgba(200,245,106,0.18)]"
                animate={{ left: `${progress * 100}%` }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <Van size={14} weight="fill" />
              </motion.span>
            </div>

            {/* timeline */}
            <ol className="mt-8 space-y-1">
              {events.map((e, i) => {
                const reached = i <= step;
                const Icon = e.icon;
                return (
                  <motion.li
                    key={e.title}
                    animate={{ opacity: reached ? 1 : 0.28 }}
                    transition={{ duration: 0.4 }}
                    className="relative flex items-start gap-4 rounded-2xl px-2 py-2.5"
                  >
                    {i < events.length - 1 && (
                      <span className="absolute left-[27px] top-12 h-[calc(100%-28px)] w-px bg-white/10" />
                    )}
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${
                        reached ? "bg-volt-400 text-forest-950" : "bg-white/[0.06] text-white/60"
                      }`}
                    >
                      <Icon size={18} weight="bold" />
                    </span>
                    <div className="flex flex-1 items-start justify-between gap-3">
                      <div>
                        <div className="text-[15px] font-semibold">{e.title}</div>
                        <div className="text-[13px] text-white/50">{e.place}</div>
                        <div className="mt-0.5 font-mono text-[11px] text-white/40 sm:hidden">{e.meta}</div>
                      </div>
                      <div className="hidden text-right font-mono text-[12px] text-white/50 sm:block">{e.meta}</div>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          <AnimatePresence>
            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="absolute -right-2 -top-6 flex items-center gap-3 rounded-2xl bg-paper-50 py-2.5 pl-2.5 pr-4 text-ink-900 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)] md:-right-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <BellRinging size={18} weight="fill" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[13px] font-semibold">{done ? "Your parcel's arrived" : "Arriving 14:00–15:00"}</span>
                  <span className="block text-[11px] text-ink-500">NREX · now</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
