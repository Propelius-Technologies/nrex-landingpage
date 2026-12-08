"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CaretDown, Lightning, Timer, Truck } from "@phosphor-icons/react";
import { formatPrice, incVat, services, weightBands, type ServiceId } from "@/content/nrex";
import { Eyebrow } from "@/components/ui/Brand";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const icons = { standard: Truck, nextDay: Timer, sameDay: Lightning };

function Price({ value, vat }: { value: number | null; vat: boolean }) {
  if (value === null) return <span className="font-display text-[28px] font-bold leading-none">Call to book</span>;
  const text = formatPrice(vat ? incVat(value) : value);
  return (
    <span className="font-display inline-flex overflow-hidden text-[clamp(2.6rem,5vw,3.6rem)] font-extrabold leading-none">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function PriceExplorer() {
  const [i, setI] = useState(0);
  const [vat, setVat] = useState(true);
  const [table, setTable] = useState(false);
  const band = weightBands[i];
  const fill = (i / (weightBands.length - 1)) * 100;
  const size = 70 + (i / (weightBands.length - 1)) * 110;

  return (
    <section id="prices" className="scroll-mt-24 bg-paper-200/60 py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-[680px]">
            <Eyebrow>Honest prices</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,5.5vw,4.4rem)] font-extrabold leading-[0.95] text-forest-900">
              Slide it. See it.
              <br />
              No surprises later.
            </h2>
          </Reveal>
          <div className="flex rounded-full bg-paper-50 p-1 ring-1 ring-ink-900/10" role="group" aria-label="VAT display">
            {[
              { v: true, l: "Inc. VAT" },
              { v: false, l: "Ex. VAT" },
            ].map((o) => (
              <button
                key={o.l}
                onClick={() => setVat(o.v)}
                aria-pressed={vat === o.v}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                  vat === o.v ? "bg-forest-900 text-white" : "text-ink-500 hover:text-ink-900"
                }`}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>

        <div className="card mt-12 grid gap-10 p-6 md:p-10 lg:grid-cols-[0.9fr_1.4fr]">
          <div className="flex flex-col">
            <div className="flex flex-1 items-end justify-center rounded-[24px] bg-paper-100 px-6 pb-8 pt-10 dots-light">
              <motion.div
                animate={{ width: size, height: size * 0.75 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                className="kraft relative rounded-md shadow-[0_24px_30px_-18px_rgba(60,40,10,0.6)]"
              >
                <span className="tape absolute inset-y-0 left-1/2 w-[24%] -translate-x-1/2" />
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-forest-900 px-3 py-1 font-mono text-[12px] font-semibold text-volt-400">
                  {band.short}
                </span>
              </motion.div>
            </div>
            <div className="mt-6">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="font-display text-[22px] font-bold text-forest-900">{band.label}</span>
                <span className="text-[13px] text-ink-500">Drag to change weight</span>
              </div>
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
                style={{ ["--fill" as string]: `${fill}%` }}
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-ink-400">
                <span>0kg</span>
                <span>30kg</span>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {(Object.keys(services) as ServiceId[]).map((id) => {
              const Icon = icons[id];
              const featured = id === "nextDay";
              return (
                <div
                  key={id}
                  className={`flex flex-col justify-between gap-4 rounded-[24px] p-6 lg:flex-row lg:items-center ${
                    featured ? "bg-forest-900 text-white" : "bg-paper-100"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        featured ? "bg-volt-400 text-forest-950" : "bg-paper-50 text-forest-900"
                      }`}
                    >
                      <Icon size={22} weight="duotone" />
                    </span>
                    <div>
                      <div className="text-[17px] font-semibold">{services[id].name}</div>
                      <div className={`text-[13px] ${featured ? "text-white/60" : "text-ink-500"}`}>{services[id].eta}</div>
                    </div>
                  </div>
                  <div className={featured ? "text-volt-400" : "text-forest-900"}>
                    <Price value={band.prices[id]} vat={vat} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <button
            onClick={() => setTable((v) => !v)}
            aria-expanded={table}
            className="flex items-center gap-2 text-[15px] font-semibold text-forest-900 underline-offset-4 hover:underline"
          >
            {table ? "Hide" : "See"} the full price list
            <CaretDown size={14} weight="bold" className={`transition-transform ${table ? "rotate-180" : ""}`} />
          </button>
          <Button href="#quote">Get my price</Button>
        </div>

        <AnimatePresence>
          {table && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="card mt-6 overflow-x-auto p-2">
                <table className="w-full min-w-[560px] text-left text-[15px]">
                  <thead>
                    <tr className="text-[12px] uppercase tracking-[0.12em] text-ink-500">
                      <th className="px-5 py-4 font-semibold">Weight</th>
                      <th className="px-5 py-4 font-semibold">Standard</th>
                      <th className="px-5 py-4 font-semibold">Next Day</th>
                      <th className="px-5 py-4 font-semibold">Same Day</th>
                    </tr>
                  </thead>
                  <tbody>
                    {weightBands.map((b, bi) => (
                      <tr
                        key={b.id}
                        onClick={() => setI(bi)}
                        className={`cursor-pointer border-t border-ink-900/[0.06] transition-colors ${
                          bi === i ? "bg-brand-50" : "hover:bg-paper-100"
                        }`}
                      >
                        <td className="px-5 py-3.5 font-semibold">{b.short}</td>
                        {(Object.keys(services) as ServiceId[]).map((id) => (
                          <td key={id} className="px-5 py-3.5 tabular-nums">
                            {b.prices[id] === null ? "Call to book" : formatPrice(vat ? incVat(b.prices[id]!) : b.prices[id]!)}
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
      </div>
    </section>
  );
}
