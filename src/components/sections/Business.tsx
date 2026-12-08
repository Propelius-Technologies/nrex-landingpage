"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FileCsv, ChartLineUp, Headset, Receipt } from "@phosphor-icons/react";
import { bulkTiers, formatPrice, photos, site, STANDARD_RATE } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { Tape } from "@/components/ui/Tape";

/** Logarithmic slider: 5 to 50 parcels get as much travel as 250 to 1,000. */
const toParcels = (v: number) => Math.round(5 * Math.pow(200, v / 100));

function Rolling({ text }: { text: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={reduce ? false : { y: "70%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: "-70%", opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const perks = [
  { icon: FileCsv, title: "Upload a CSV", body: "Add every order at once and print all the labels together." },
  { icon: ChartLineUp, title: "Delivery reports", body: "See how every order performed from the web dashboard." },
  { icon: Headset, title: "A named contact", body: "One person who knows your account when something needs sorting." },
  { icon: Receipt, title: "Reclaim the VAT", body: "VAT-registered businesses reclaim it on every shipment." },
];

/** A bulk calculator printed as a dispatch manifest. */
export function Business() {
  const [v, setV] = useState(45);
  const [door, setDoor] = useState(false);
  const parcels = toParcels(v);
  const tier = bulkTiers.find((t) => parcels >= t.min && parcels <= t.max)!;
  const rate = door ? tier.door : tier.shop;
  const total = rate * parcels;
  const saving = Math.max(0, (STANDARD_RATE - rate) * parcels);
  const money = (n: number) => `£${n.toLocaleString("en-GB", { maximumFractionDigits: 0 })}`;
  const tierLabel = tier.max === Infinity ? `${tier.min}+` : `${tier.min}-${tier.max}`;

  return (
    <section id="business" className="mx-auto max-w-[1360px] scroll-mt-20 px-5 py-24 md:py-32">
      <SectionHead
        lines={["Bulk rates", "from parcel five"]}
        aside="No contract and no minimum spend. The more you send in one batch, the less each parcel costs."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-12">
        {/* Manifest */}
        <div className="overflow-hidden rounded-[10px] bg-paper text-lnk shadow-label lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-lnk px-6 py-3 md:px-8">
            <span className="field text-lnk-2">Dispatch manifest</span>
            <div className="flex rounded-md bg-paper-2 p-1" role="group" aria-label="Delivered to">
              {[
                { v: false, l: "To a ParcelShop" },
                { v: true, l: "To the door" },
              ].map((o) => (
                <button
                  key={o.l}
                  aria-pressed={door === o.v}
                  onClick={() => setDoor(o.v)}
                  className={`rounded-[4px] px-3 py-1 text-[12px] font-semibold transition-colors ${
                    door === o.v ? "bg-lnk text-white" : "text-lnk-2 hover:text-lnk"
                  }`}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="field text-lnk-2">Parcels in this batch</div>
                <div className="font-label mt-2 text-[clamp(5rem,12vw,9rem)] tabular-nums">{parcels.toLocaleString("en-GB")}</div>
              </div>
              <div className="pb-3 text-right">
                <div className="field text-lnk-2">Rate band</div>
                <div className="mt-1 font-mono text-[15px] font-semibold">{tierLabel}</div>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={v}
              onChange={(e) => setV(Number(e.target.value))}
              aria-label="Parcels in one batch"
              aria-valuetext={`${parcels} parcels`}
              className="range mt-6"
              style={{ ["--fill" as string]: `${v}%` }}
            />
            <div className="mt-2 flex justify-between font-mono text-[11px] text-lnk-2">
              <span>5</span>
              <span>1,000</span>
            </div>

            {/* Line items */}
            <dl className="mt-8 font-mono text-[15px]">
              <div className="flex justify-between border-t border-lnk/15 py-3">
                <dt className="text-lnk-2">Rate per parcel</dt>
                <dd className="font-semibold">
                  <Rolling text={formatPrice(rate)} />
                </dd>
              </div>
              <div className="flex justify-between border-t border-lnk/15 py-3">
                <dt className="text-lnk-2">
                  {parcels.toLocaleString("en-GB")} x {formatPrice(rate)}
                </dt>
                <dd className="font-semibold">
                  <Rolling text={money(total)} />
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-y-[3px] border-double border-lnk py-4">
                <dt className="font-sans text-[15px] font-semibold">You save vs £{STANDARD_RATE.toFixed(2)} each</dt>
                <dd className="font-label text-[clamp(2.5rem,5vw,3.75rem)] text-brand">
                  <Rolling text={money(saving)} />
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-[13px] text-lnk-2">All prices + VAT. Parcels up to 15kg. Upload before 12pm for next day delivery.</p>

            <Button href={site} variant="ink" className="mt-8 w-full sm:w-auto">
              Open a business account
            </Button>
          </div>
        </div>

        {/* Photo + perks */}
        <div className="grid gap-5 lg:col-span-5">
          <div className="relative min-h-[300px] overflow-hidden rounded-[10px] bg-bg-2">
            <Image src={photos.seller.src} alt={photos.seller.alt} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
            <Tape className="absolute -left-6 bottom-8 h-9 w-48 rotate-[-8deg]" repeat={3} />
          </div>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[10px] bg-white/10 dark:ring-1 dark:ring-white/15">
            {perks.map((p) => (
              <li key={p.title} className="bg-carbon p-4 text-white sm:p-6">
                <p.icon size={24} className="text-[#5fd08f]" />
                <div className="mt-4 text-[16px] font-semibold">{p.title}</div>
                <div className="mt-1 text-[13px] leading-snug text-white/70 sm:text-[14px]">{p.body}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
