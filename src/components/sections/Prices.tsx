"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CaretDown } from "@phosphor-icons/react";
import { formatPrice, incVat, services, weightBands, type ServiceId } from "@/content/nrex";
import { Reveal } from "@/components/ui/Reveal";

function RollingPrice({ text }: { text: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={reduce ? false : { y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Prices() {
  const [i, setI] = useState(0);
  const [vat, setVat] = useState(true);
  const [table, setTable] = useState(false);
  const band = weightBands[i];
  const show = (n: number | null) => (n === null ? "Call to book" : formatPrice(vat ? incVat(n) : n));

  return (
    <section id="prices" className="mx-auto max-w-[1280px] scroll-mt-20 px-5 py-20 md:py-28">
      <Reveal>
        <h2 className="font-display max-w-[16ch] text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] text-ink">
          One price, set by weight
        </h2>
        <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-ink-2">
          The price you see is the price you pay. Drag to your parcel&apos;s weight.
        </p>
      </Reveal>

      <div className="mt-10 grid overflow-hidden rounded-[20px] bg-surface ring-1 ring-line lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col justify-between gap-10 border-b border-line p-6 md:p-10 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[14px] font-semibold text-ink-2">Parcel weight</span>
            <div className="flex rounded-full bg-sunken p-1" role="group" aria-label="Show prices">
              {[
                { v: true, l: "Inc. VAT" },
                { v: false, l: "Ex. VAT" },
              ].map((o) => (
                <button
                  key={o.l}
                  onClick={() => setVat(o.v)}
                  aria-pressed={vat === o.v}
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                    vat === o.v ? "bg-surface text-ink shadow-soft" : "text-ink-3 hover:text-ink"
                  }`}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="font-display text-[clamp(3.5rem,8vw,5.5rem)] font-bold leading-none text-ink">{band.short}</div>
            <div className="mt-2 text-[16px] text-ink-2">{band.label}</div>
          </div>
          <div>
            <input
              type="range"
              min={0}
              max={weightBands.length - 1}
              step={1}
              value={i}
              onChange={(e) => setI(Number(e.target.value))}
              aria-label="Parcel weight"
              aria-valuetext={band.short}
              className="range"
              style={{ ["--fill" as string]: `${(i / (weightBands.length - 1)) * 100}%` }}
            />
            <div className="mt-3 flex justify-between text-[12px] text-ink-3">
              <span>0kg</span>
              <span>30kg</span>
            </div>
          </div>
        </div>

        <ul className="divide-y divide-line">
          {(Object.keys(services) as ServiceId[]).map((id) => (
            <li key={id} className="flex items-center justify-between gap-6 p-6 md:px-10 md:py-8">
              <div>
                <div className="text-[18px] font-semibold text-ink">{services[id].name}</div>
                <div className="mt-1 text-[14px] text-ink-3">{services[id].eta}</div>
              </div>
              <div
                className={`font-display text-right font-bold leading-none ${
                  band.prices[id] === null ? "text-[20px] text-ink-2" : "text-[clamp(2rem,4vw,3rem)] text-ink"
                }`}
              >
                <RollingPrice text={show(band.prices[id])} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => setTable((v) => !v)}
        aria-expanded={table}
        className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-accent-text hover:underline"
      >
        {table ? "Hide" : "View"} every weight and price
        <CaretDown size={14} weight="bold" className={`transition-transform ${table ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence initial={false}>
        {table && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 overflow-x-auto rounded-[20px] bg-surface ring-1 ring-line">
              <table className="w-full min-w-[520px] text-left text-[15px]">
                <thead>
                  <tr className="text-[13px] text-ink-3">
                    <th className="px-6 py-4 font-medium">Weight</th>
                    {(Object.keys(services) as ServiceId[]).map((id) => (
                      <th key={id} className="px-6 py-4 font-medium">
                        {services[id].name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {weightBands.map((b, bi) => (
                    <tr
                      key={b.id}
                      onClick={() => setI(bi)}
                      className={`cursor-pointer transition-colors ${bi === i ? "bg-accent-soft" : "hover:bg-sunken"}`}
                    >
                      <td className="px-6 py-3 font-semibold text-ink">{b.short}</td>
                      {(Object.keys(services) as ServiceId[]).map((id) => (
                        <td key={id} className="px-6 py-3 tabular-nums text-ink-2">
                          {show(b.prices[id])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
