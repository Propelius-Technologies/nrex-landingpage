"use client";

import { useState } from "react";
import Image from "next/image";
import { Check } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { bulkTiers, formatPrice, photos, site, STANDARD_RATE } from "@/content/nrex";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Logarithmic slider: 5 to 50 parcels get as much travel as 250 to 1,000. */
const toParcels = (v: number) => Math.round(5 * Math.pow(200, v / 100));

const perks = [
  "Upload a CSV and print every label at once",
  "Delivery reports in the web dashboard",
  "A named contact for your account",
  "Reclaim the VAT on every shipment",
];

export function Business() {
  const [v, setV] = useState(45);
  const [door, setDoor] = useState(false);
  const reduce = useReducedMotion();
  const parcels = toParcels(v);
  const tier = bulkTiers.find((t) => parcels >= t.min && parcels <= t.max)!;
  const rate = door ? tier.door : tier.shop;
  const saving = Math.max(0, (STANDARD_RATE - rate) * parcels);
  const money = (n: number) => `£${n.toLocaleString("en-GB", { maximumFractionDigits: 0 })}`;

  return (
    <section id="business" className="relative scroll-mt-24 px-3 sm:px-5" aria-labelledby="business-title">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[2rem] bg-ink-900 ring-1 ring-inset ring-steel-200/[0.06]">
        <div className="absolute inset-y-0 right-0 hidden w-[36%] lg:block" aria-hidden>
          <Image src={photos.seller.src} alt="" fill sizes="36vw" className="grade object-cover" />
          <div className="grade-tint absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/50 to-transparent" />
        </div>

        <div className="relative grid grid-cols-1 gap-14 px-6 py-20 sm:px-12 sm:py-28 lg:grid-cols-12 lg:px-16">
          <Reveal className="lg:col-span-5">
            <p className="mb-7 inline-flex items-center rounded-full bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-steel-300 ring-1 ring-inset ring-steel-200/10">
              For sellers and businesses
            </p>
            <h2
              id="business-title"
              className="font-wide max-w-[14ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-steel-50 sm:text-6xl"
            >
              Send more, pay less.
            </h2>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-steel-400">
              Rates drop from parcel five. No contract and no minimum spend.
            </p>
            <ul className="mt-10 space-y-3.5">
              {perks.map((p) => (
                <li key={p} className="flex gap-3 text-[16px] text-steel-200">
                  <Check size={16} weight="bold" className="mt-1 shrink-0 text-signal-400" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-7" delay={0.1}>
            <div className="bezel">
              <div className="bezel-core p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-semiwide text-xl font-bold tracking-[-0.02em] text-steel-50">Estimate your rate</h3>
                  <div role="group" aria-label="Delivered to" className="flex rounded-full bg-white/[0.04] p-1 ring-1 ring-inset ring-steel-200/10">
                    {[
                      { v: false, l: "ParcelShop" },
                      { v: true, l: "Door" },
                    ].map((o) => (
                      <button
                        key={o.l}
                        aria-pressed={door === o.v}
                        onClick={() => setDoor(o.v)}
                        className={`h-8 rounded-full px-3.5 text-[13px] font-semibold transition-colors duration-500 ${
                          door === o.v ? "bg-steel-50 text-ink-950" : "text-steel-400 hover:text-steel-100"
                        }`}
                      >
                        {o.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-10 flex items-baseline justify-between">
                  <label htmlFor="parcels" className="text-sm text-steel-400">
                    Parcels in one batch
                  </label>
                  <span className="font-wide text-4xl font-extrabold tracking-[-0.03em] text-steel-50">
                    {parcels.toLocaleString("en-GB")}
                  </span>
                </div>
                <input
                  id="parcels"
                  type="range"
                  min={0}
                  max={100}
                  value={v}
                  onChange={(e) => setV(Number(e.target.value))}
                  aria-valuetext={`${parcels} parcels`}
                  className="range mt-5"
                  style={{ ["--fill" as string]: `${v}%` }}
                />
                <div className="mt-2 flex justify-between font-mono text-[11px] text-steel-500">
                  <span>5</span>
                  <span>1,000</span>
                </div>

                <dl className="mt-8">
                  <div className="flex justify-between border-t border-steel-200/[0.08] py-4">
                    <dt className="text-steel-400">Rate per parcel</dt>
                    <dd className="font-semibold text-steel-50">{formatPrice(rate)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-steel-200/[0.08] py-4">
                    <dt className="text-steel-400">Batch total</dt>
                    <dd className="font-semibold text-steel-50">{money(rate * parcels)}</dd>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-signal-500/[0.09] px-4 py-4 ring-1 ring-inset ring-signal-500/30">
                    <dt className="text-steel-200">You save vs £{STANDARD_RATE.toFixed(2)} each</dt>
                    <motion.dd
                      key={Math.round(saving)}
                      initial={reduce ? false : { opacity: 0.4 }}
                      animate={{ opacity: 1 }}
                      className="font-semiwide text-xl font-bold text-signal-300"
                    >
                      {money(saving)}
                    </motion.dd>
                  </div>
                </dl>
                <p className="mt-5 text-[13px] leading-relaxed text-steel-500">
                  Prices + VAT. Parcels up to 15kg. Upload before 12pm for next day delivery.
                </p>
                <Button href={site} className="mt-6 w-full justify-between">
                  Open a business account
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
