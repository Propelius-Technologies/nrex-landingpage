"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileCsv, ChartLineUp, Headset, Plugs, Printer, Receipt } from "@phosphor-icons/react";
import { bulkTiers, formatPrice, STANDARD_RATE } from "@/content/nrex";
import { Eyebrow } from "@/components/ui/Brand";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** Slider is logarithmic so 5–50 parcels get as much travel as 250–1,000. */
const toParcels = (v: number) => Math.round(5 * Math.pow(200, v / 100));

function Odometer({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={`inline-flex overflow-hidden ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const csvRows = [
  ["#1042", "M. Okafor", "M1 2AB", "1.2kg"],
  ["#1043", "J. Byrne", "G2 4PL", "0.6kg"],
  ["#1044", "S. Khan", "B5 7RT", "2.4kg"],
  ["#1045", "L. Evans", "CF10 1EP", "0.9kg"],
];

const features = [
  { icon: Printer, title: "Every label in one go", body: "Upload once, print the whole batch at home or in the office." },
  { icon: ChartLineUp, title: "Delivery analytics", body: "See delivery performance across every order from the web dashboard." },
  { icon: Headset, title: "A named contact", body: "A real person who knows your account when something needs attention." },
  { icon: Plugs, title: "Marketplace sync", body: "Connect your store so orders import themselves. Rolling out now." },
];

export function Business() {
  const [v, setV] = useState(45);
  const [door, setDoor] = useState(false);
  const parcels = toParcels(v);
  const tier = bulkTiers.find((t) => parcels >= t.min && parcels <= t.max)!;
  const rate = door ? tier.door : tier.shop;
  const monthly = rate * parcels;
  const saving = (STANDARD_RATE - tier.shop) * parcels;

  return (
    <section id="business" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-24 md:py-32">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal className="max-w-[720px]">
          <Eyebrow>For online sellers</Eyebrow>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5.5vw,4.4rem)] font-extrabold leading-[0.95] text-forest-900">
            The more you send,
            <br />
            the less you pay.
          </h2>
        </Reveal>
        <p className="max-w-[38ch] text-[16px] leading-relaxed text-ink-500">
          Bulk rates kick in from your fifth parcel. No contracts, no minimums. VAT-registered? Reclaim the VAT on every
          shipment.
        </p>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        {/* calculator */}
        <div className="relative overflow-hidden rounded-[32px] bg-forest-900 p-7 text-white md:p-10">
          <div className="dots-dark absolute inset-0 opacity-60" />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-volt-300">Savings calculator</span>
              <div className="flex rounded-full bg-white/[0.06] p-1 ring-1 ring-inset ring-white/10">
                {[
                  { v: false, l: "To a ParcelShop" },
                  { v: true, l: "To the door" },
                ].map((o) => (
                  <button
                    key={o.l}
                    aria-pressed={door === o.v}
                    onClick={() => setDoor(o.v)}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                      door === o.v ? "bg-volt-400 text-forest-950" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[clamp(3.5rem,8vw,5.5rem)] font-extrabold leading-none tabular-nums">
                  {parcels.toLocaleString("en-GB")}
                </span>
                <span className="text-[18px] text-white/60">parcels in a batch</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={v}
                onChange={(e) => setV(Number(e.target.value))}
                aria-label="Parcels per batch"
                aria-valuetext={`${parcels} parcels`}
                className="range range-dark mt-6"
                style={{ ["--fill" as string]: `${v}%` }}
              />
              <div className="mt-3 flex flex-wrap gap-1.5">
                {bulkTiers.map((t) => {
                  const on = t === tier;
                  return (
                    <span
                      key={t.min}
                      className={`rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors duration-300 ${
                        on ? "bg-volt-400 text-forest-950" : "bg-white/[0.05] text-white/45"
                      }`}
                    >
                      {t.max === Infinity ? `${t.min}+` : `${t.min}–${t.max}`} · {formatPrice(door ? t.door : t.shop)}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid gap-px overflow-hidden rounded-[22px] bg-white/10 sm:grid-cols-3">
              <div className="bg-forest-850 p-5">
                <div className="text-[12px] text-white/50">Per parcel</div>
                <Odometer value={formatPrice(rate)} className="font-display mt-1 text-[30px] font-extrabold" />
                <div className="text-[11px] text-white/40">+ VAT</div>
              </div>
              <div className="bg-forest-850 p-5">
                <div className="text-[12px] text-white/50">This batch</div>
                <Odometer
                  value={`£${monthly.toLocaleString("en-GB", { maximumFractionDigits: 0 })}`}
                  className="font-display mt-1 text-[30px] font-extrabold"
                />
                <div className="text-[11px] text-white/40">+ VAT</div>
              </div>
              <div className="bg-volt-400 p-5 text-forest-950">
                <div className="text-[12px] font-medium text-forest-950/70">
                  {door ? "Bulk rate to the door" : "You save vs £3.49"}
                </div>
                <Odometer
                  value={door ? formatPrice(tier.door) : `£${saving.toLocaleString("en-GB", { maximumFractionDigits: 0 })}`}
                  className="font-display mt-1 text-[30px] font-extrabold"
                />
                <div className="text-[11px] text-forest-950/60">{door ? "per parcel, + VAT" : "on this batch"}</div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="https://nrex.uk/" variant="volt">
                Open a business account
              </Button>
              <span className="flex items-center gap-2 text-[13px] text-white/55">
                <Receipt size={16} /> Parcels up to 15kg · upload before 12pm for next day
              </span>
            </div>
          </div>
        </div>

        {/* CSV card */}
        <div className="card flex flex-col p-7 md:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-900 text-volt-400">
              <FileCsv size={22} weight="duotone" />
            </span>
            <div>
              <div className="font-display text-[22px] font-bold text-forest-900">Upload a CSV. That&apos;s it.</div>
              <div className="text-[13px] text-ink-500">orders-december.csv · 4 rows</div>
            </div>
          </div>
          <div className="mt-6 flex-1 overflow-hidden rounded-2xl bg-paper-100 ring-1 ring-ink-900/[0.06]">
            {csvRows.map((r, i) => (
              <motion.div
                key={r[0]}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i + 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-between gap-3 border-b border-ink-900/[0.06] px-4 py-3 font-mono text-[12px] last:border-0"
              >
                <span className="text-ink-400">{r[0]}</span>
                <span className="flex-1 truncate text-ink-900">{r[1]}</span>
                <span className="text-ink-700">{r[2]}</span>
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i + 0.9, type: "spring", stiffness: 400, damping: 18 }}
                  className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold text-white"
                >
                  LABEL ✓
                </motion.span>
              </motion.div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-paper-100 p-4">
                <f.icon size={20} weight="duotone" className="text-brand-600" />
                <div className="mt-2 text-[14px] font-semibold text-forest-900">{f.title}</div>
                <div className="mt-1 text-[12px] leading-snug text-ink-500">{f.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
