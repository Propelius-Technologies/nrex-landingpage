"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle, WarningCircle, XCircle, MagnifyingGlass } from "@phosphor-icons/react";
import { sendables, site, type Verdict } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";
import { Stamp } from "@/components/ui/Stamp";

const look: Record<Verdict, { icon: typeof CheckCircle; stamp: string; tone: "green" | "ink" | "red"; dot: string }> = {
  yes: { icon: CheckCircle, stamp: "Accepted", tone: "green", dot: "text-brand" },
  restricted: { icon: WarningCircle, stamp: "Conditions", tone: "ink", dot: "text-lnk-2" },
  no: { icon: XCircle, stamp: "Refused", tone: "red", dot: "text-danger" },
};

/** A contents declaration that stamps a verdict on whatever you type. */
export function CanISend() {
  const inputId = useId();
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<string>("Perfume");

  const matches = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? sendables.filter((x) => x.item.toLowerCase().includes(s)) : sendables;
  }, [q]);

  const current = q.trim() ? matches[0] : sendables.find((x) => x.item === picked);

  return (
    <section className="mx-auto max-w-[1360px] px-5 py-24 md:py-32">
      <SectionHead lines={["Can I", "send it?"]} aside="Type what's going in the box. You'll get an answer before you book, not after." />

      <div className="mt-12 grid gap-5 lg:grid-cols-12">
        {/* Declaration */}
        <div className="relative overflow-hidden rounded-[10px] bg-paper text-lnk shadow-label lg:col-span-6">
          <div className="border-b-2 border-lnk px-6 py-3 md:px-8">
            <span className="field text-lnk-2">Contents declaration</span>
          </div>
          <div className="p-6 md:p-8">
            <label htmlFor={inputId} className="field text-lnk-2">
              What&apos;s in the box?
            </label>
            <div className="relative mt-1">
              <MagnifyingGlass size={22} className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-lnk-2" />
              <input
                id={inputId}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Perfume, laptop..."
                size={1}
                className="font-label w-full bg-transparent py-2 pl-9 text-[clamp(2rem,4vw,2.75rem)] text-lnk outline-none placeholder:text-lnk/20"
              />
              <div className="h-0.5 w-full bg-lnk/10" />
            </div>

            <div className="relative mt-8 min-h-[180px]" aria-live="polite">
              {current ? (
                <div>
                  <div className="field text-lnk-2">Item</div>
                  <div className="mt-1 text-[22px] font-semibold">{current.item}</div>
                  <p className="mt-2 max-w-[34ch] text-[16px] leading-relaxed text-lnk-2">{current.note}</p>
                  <div className="absolute -top-2 right-0 md:right-2">
                    <Stamp key={current.item} tone={look[current.verdict].tone} rotate={-9}>
                      {look[current.verdict].stamp}
                    </Stamp>
                  </div>
                </div>
              ) : (
                <p className="text-[16px] text-lnk-2">
                  That&apos;s not on our quick list. Check the{" "}
                  <a href={`${site}/prohibited-items`} className="font-semibold text-brand underline">
                    full guide
                  </a>{" "}
                  or ask our support team.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Quick picks */}
        <div className="flex flex-col gap-8 lg:col-span-6 lg:pl-6">
          <ul className="flex flex-wrap gap-2">
            <AnimatePresence initial={false}>
              {matches.map((x) => {
                const L = look[x.verdict];
                const on = current?.item === x.item;
                return (
                  <motion.li key={x.item} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <button
                      onClick={() => {
                        setQ("");
                        setPicked(x.item);
                      }}
                      className={`inline-flex h-11 items-center gap-2 rounded-md px-4 text-[15px] font-medium transition-colors ${
                        on ? "bg-carbon text-white" : "bg-paper text-lnk shadow-label hover:bg-white"
                      }`}
                    >
                      <L.icon size={17} weight="fill" className={on ? "text-white" : L.dot} />
                      {x.item}
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-ink-2">
            <span className="flex items-center gap-1.5">
              <CheckCircle size={16} weight="fill" className="text-accent-text" /> Accepted
            </span>
            <span className="flex items-center gap-1.5">
              <WarningCircle size={16} weight="fill" /> With conditions
            </span>
            <span className="flex items-center gap-1.5">
              <XCircle size={16} weight="fill" className="text-danger" /> Refused
            </span>
            <a href={`${site}/prohibited-items`} className="font-semibold text-accent-text hover:underline sm:ml-auto">
              Full prohibited list
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
