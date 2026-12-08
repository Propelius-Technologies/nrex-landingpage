"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Lockers, Storefront, Van, QrCode, CheckCircle, Clock } from "@phosphor-icons/react";
import { Eyebrow } from "@/components/ui/Brand";
import { Reveal } from "@/components/ui/Reveal";

const ways = [
  {
    id: "locker",
    name: "Locker",
    icon: Lockers,
    tag: "2,800+ lockers",
    pitch: "No queue, no counter. Most lockers are open early till late.",
    steps: ["Book and pay online in two minutes", "Scan your code at any NREX locker", "Pop it in, close the door, done"],
  },
  {
    id: "shop",
    name: "ParcelShop",
    icon: Storefront,
    tag: "Round the corner",
    pitch: "Hand it over at a local shop and get a receipt on the spot.",
    steps: ["Book online and get your code", "Take it to a ParcelShop near you", "Tracking starts the moment it's scanned"],
  },
  {
    id: "collect",
    name: "Collection",
    icon: Van,
    tag: "From your door",
    pitch: "A driver collects from your home or office. Perfect for big or bulky parcels.",
    steps: ["Pick a collection slot that suits you", "Driver collects from home or work", "Follow it live all the way to the door"],
  },
];

const STEP_MS = 2800;

function LockerArt({ step }: { step: number }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {Array.from({ length: 12 }).map((_, i) => {
        const target = i === 6;
        return (
          <motion.div
            key={i}
            animate={
              target
                ? {
                    backgroundColor: step >= 1 ? "#c8f56a" : "rgba(255,255,255,0.08)",
                    rotateY: step === 2 ? -55 : 0,
                  }
                : {}
            }
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left center" }}
            className={`flex h-14 items-center justify-center rounded-lg ring-1 ring-inset ring-white/10 ${
              target ? "" : "bg-white/[0.05]"
            }`}
          >
            {target && step === 0 && <QrCode size={26} className="text-white/70" />}
            {target && step === 1 && <QrCode size={26} weight="bold" className="text-forest-950" />}
            {!target && <span className="h-1 w-4 rounded-full bg-white/15" />}
          </motion.div>
        );
      })}
    </div>
  );
}

export function WaysToSend() {
  const reduce = useReducedMotion();
  const [way, setWay] = useState(0);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => {
      if (step < 2) setStep(step + 1);
      else {
        setStep(0);
        setWay((w) => (w + 1) % ways.length);
      }
    }, STEP_MS);
    return () => clearTimeout(t);
  }, [step, way, paused, reduce]);

  const w = ways[way];
  const Icon = w.icon;

  return (
    <section id="ways" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-24 md:py-32">
      <Reveal className="max-w-[720px]">
        <Eyebrow>Three ways to send</Eyebrow>
        <h2 className="font-display mt-5 text-[clamp(2.4rem,5.5vw,4.4rem)] font-extrabold leading-[0.95] text-forest-900">
          Drop it, lock it,
          <br />
          or we&apos;ll come to you.
        </h2>
      </Reveal>

      <div
        className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.15fr]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex flex-col gap-3">
          {ways.map((o, i) => {
            const active = i === way;
            const OIcon = o.icon;
            return (
              <button
                key={o.id}
                onClick={() => {
                  setWay(i);
                  setStep(0);
                }}
                className={`group relative overflow-hidden rounded-[28px] p-6 text-left transition-all duration-500 ${
                  active ? "card" : "bg-transparent ring-1 ring-ink-900/10 hover:bg-paper-50/60"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                      active ? "bg-forest-900 text-volt-400" : "bg-ink-900/[0.05] text-ink-700"
                    }`}
                  >
                    <OIcon size={24} weight="duotone" />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-[24px] font-bold text-forest-900">{o.name}</span>
                      <span className="rounded-full bg-brand-600/10 px-2.5 py-0.5 text-[12px] font-semibold text-brand-700">
                        {o.tag}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pt-2 text-[15px] leading-relaxed text-ink-500"
                        >
                          {o.pitch}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                {active && (
                  <div className="absolute inset-x-6 bottom-0 h-[3px] overflow-hidden rounded-full bg-ink-900/[0.06]">
                    <motion.div
                      key={`${way}-${step}-${paused}`}
                      className="h-full bg-brand-500"
                      initial={{ width: `${(step / 3) * 100}%` }}
                      animate={{ width: paused ? `${(step / 3) * 100}%` : `${((step + 1) / 3) * 100}%` }}
                      transition={{ duration: paused ? 0 : STEP_MS / 1000, ease: "linear" }}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-[32px] bg-forest-900 p-7 text-white md:p-10">
          <div className="dots-dark absolute inset-0" />
          <div className="relative flex h-full flex-col">
            <div className="flex gap-1.5">
              {[0, 1, 2].map((s) => (
                <button
                  key={s}
                  aria-label={`Step ${s + 1}`}
                  onClick={() => setStep(s)}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${s <= step ? "bg-volt-400" : "bg-white/15"}`}
                />
              ))}
            </div>

            <div className="flex flex-1 items-center justify-center py-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={w.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full max-w-[340px]"
                >
                  {w.id === "locker" ? (
                    <LockerArt step={step} />
                  ) : (
                    <div className="relative mx-auto flex h-[200px] items-center justify-center">
                      <motion.div
                        animate={
                          w.id === "collect"
                            ? { x: step === 0 ? -80 : step === 1 ? 0 : 80 }
                            : { scale: step === 1 ? 1.08 : 1 }
                        }
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="flex h-36 w-36 items-center justify-center rounded-[36px] bg-white/[0.06] ring-1 ring-white/10"
                      >
                        <Icon size={72} weight="duotone" className="text-volt-400" />
                      </motion.div>
                      {step === 2 && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute right-6 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-volt-400 text-forest-950"
                        >
                          <CheckCircle size={26} weight="fill" />
                        </motion.span>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${w.id}-${step}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="flex items-end justify-between gap-6"
              >
                <div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-volt-300">
                    {w.name} · step {step + 1} of 3
                  </div>
                  <div className="font-display mt-2 text-[clamp(1.5rem,3vw,2.2rem)] font-bold leading-tight">
                    {w.steps[step]}
                  </div>
                </div>
                <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-[12px] text-white/70 sm:flex">
                  <Clock size={14} /> ~2 min
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
