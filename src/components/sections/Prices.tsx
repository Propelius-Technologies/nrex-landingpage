"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CaretDown } from "@phosphor-icons/react";
import { formatPrice, incVat, services, weightBands, type ServiceId } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";

const codes: Record<ServiceId, string> = { standard: "STD", nextDay: "NXT", sameDay: "SDY" };

function Rolling({ text }: { text: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={reduce ? false : { y: "100%" }}
          animate={{ y: 0 }}
          exit={reduce ? undefined : { y: "-100%" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Rate card: a parcel scale on the left, three tear-off tickets on the right. */
export function Prices() {
  const [i, setI] = useState(0);
  const [vat, setVat] = useState(true);
  const [table, setTable] = useState(false);
  const band = weightBands[i];
  const show = (n: number | null) => (n === null ? "Call" : formatPrice(vat ? incVat(n) : n));

  return (
    <section id="prices" className="mx-auto max-w-[1360px] scroll-mt-20 px-5 py-24 md:py-32">
      <SectionHead
        lines={["One price.", "Set by weight."]}
        aside="No surcharges for postcode or size band. Drag the scale to your parcel's weight and the price you see is the price you pay."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.15fr]">
        {/* Scale */}
        <div className="flex flex-col overflow-hidden rounded-[10px] bg-paper text-lnk shadow-label">
          <div className="flex items-center justify-between border-b-2 border-lnk px-6 py-3">
            <span className="field text-lnk-2">Parcel scale</span>
            <div className="flex rounded-md bg-paper-2 p-1" role="group" aria-label="Show prices">
              {[
                { v: true, l: "Inc. VAT" },
                { v: false, l: "Ex. VAT" },
              ].map((o) => (
                <button
                  key={o.l}
                  onClick={() => setVat(o.v)}
                  aria-pressed={vat === o.v}
                  className={`rounded-[4px] px-3 py-1 text-[12px] font-semibold transition-colors ${
                    vat === o.v ? "bg-lnk text-white" : "text-lnk-2 hover:text-lnk"
                  }`}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-8 p-6 md:p-8">
            {/* Readout */}
            <div className="rounded-md bg-carbon px-6 py-5 text-white">
              <div className="flex items-baseline justify-between">
                <span className="field text-white/55">Weight</span>
                <span className="field text-white/55">{band.label}</span>
              </div>
              <div className="font-label mt-2 text-[clamp(4rem,9vw,7rem)] text-[#5fd08f]">
                <Rolling text={band.short.toUpperCase()} />
              </div>
            </div>

            {/* Scale rule */}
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
              <div className="mt-3 flex justify-between">
                {weightBands.map((b, bi) => (
                  <button
                    key={b.id}
                    onClick={() => setI(bi)}
                    className={`flex flex-col items-center gap-1 font-mono text-[11px] transition-colors ${
                      bi === i ? "font-semibold text-lnk" : "text-lnk-2 hover:text-lnk"
                    }`}
                  >
                    <span className={`w-px ${bi === i ? "h-3 bg-lnk" : "h-2 bg-lnk/30"}`} />
                    {b.maxKg}kg
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tickets */}
        <ul className="grid gap-3">
          {(Object.keys(services) as ServiceId[]).map((id, n) => {
            const p = band.prices[id];
            const hot = id === "nextDay";
            return (
              <motion.li
                key={id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: n * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="[filter:drop-shadow(0_1px_1px_rgba(13,30,20,.08))_drop-shadow(0_14px_20px_rgba(13,40,24,.16))]"
              >
                <div
                  className={`ticket grid grid-cols-[1fr_auto] items-stretch rounded-[10px] ${
                    hot ? "bg-brand text-white" : "bg-paper text-lnk"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-4 py-5 pl-6 pr-3 md:gap-5 md:px-8">
                    <span
                      className={`font-label hidden h-14 w-16 shrink-0 sm:flex items-center justify-center rounded-[4px] text-[28px] ${
                        hot ? "bg-white text-brand" : "bg-lnk text-white"
                      }`}
                    >
                      {codes[id]}
                    </span>
                    <div>
                      <div className="text-[19px] font-semibold">{services[id].name}</div>
                      <div className={`text-[14px] ${hot ? "text-white/80" : "text-lnk-2"}`}>{services[id].eta}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-0">
                    <div className={`perf-y h-[70%] ${hot ? "opacity-60 [--lnk-line:rgba(255,255,255,.5)]" : ""}`} />
                    <div className="font-label pl-4 pr-6 text-right text-[clamp(2.25rem,4.6vw,3.75rem)] md:px-8">
                      <Rolling text={show(p)} />
                    </div>
                  </div>
                </div>
              </motion.li>
            );
          })}
          <li className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1">
            <button
              onClick={() => setTable((v) => !v)}
              aria-expanded={table}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-accent-text hover:underline"
            >
              {table ? "Hide" : "View"} every weight and price
              <CaretDown size={14} weight="bold" className={`transition-transform ${table ? "rotate-180" : ""}`} />
            </button>
            <span className="text-[13px] text-ink-3">Same Day over 5kg: call to book</span>
          </li>
        </ul>
      </div>

      <AnimatePresence initial={false}>
        {table && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-5 overflow-x-auto rounded-[10px] bg-paper text-lnk shadow-label">
              <table className="w-full min-w-[520px] text-left text-[15px]">
                <thead>
                  <tr className="border-b-2 border-lnk">
                    <th className="field px-6 py-4 font-medium text-lnk-2">Weight</th>
                    {(Object.keys(services) as ServiceId[]).map((id) => (
                      <th key={id} className="field px-6 py-4 font-medium text-lnk-2">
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
                      className={`cursor-pointer border-b border-lnk/10 transition-colors last:border-0 ${
                        bi === i ? "bg-brand text-white" : "hover:bg-paper-2"
                      }`}
                    >
                      <td className="px-6 py-3 font-mono font-semibold">{b.short}</td>
                      {(Object.keys(services) as ServiceId[]).map((id) => (
                        <td key={id} className="px-6 py-3 font-mono tabular-nums">
                          {b.prices[id] === null ? "Call to book" : show(b.prices[id])}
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
