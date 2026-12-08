"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FileCsv, ChartLineUp, Headset, Receipt } from "@phosphor-icons/react";
import { bulkTiers, formatPrice, photos, site, STANDARD_RATE } from "@/content/nrex";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** Logarithmic slider: 5 to 50 parcels get as much travel as 250 to 1,000. */
const toParcels = (v: number) => Math.round(5 * Math.pow(200, v / 100));

function Rolling({ text }: { text: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={reduce ? false : { y: "60%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: "-60%", opacity: 0 }}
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

export function Business() {
  const [v, setV] = useState(45);
  const [door, setDoor] = useState(false);
  const parcels = toParcels(v);
  const tier = bulkTiers.find((t) => parcels >= t.min && parcels <= t.max)!;
  const rate = door ? tier.door : tier.shop;
  const total = rate * parcels;
  const saving = (STANDARD_RATE - tier.shop) * parcels;
  const money = (n: number) => `£${n.toLocaleString("en-GB", { maximumFractionDigits: 0 })}`;

  return (
    <section id="business" className="mx-auto max-w-[1280px] scroll-mt-20 px-5 py-20 md:py-28">
      <Reveal>
        <h2 className="font-display max-w-[18ch] text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] text-ink">
          Bulk rates from your fifth parcel
        </h2>
        <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-ink-2">
          No contract and no minimum. Move the slider to see your rate.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 lg:grid-cols-[1.3fr_1fr] lg:grid-rows-[auto_auto]">
        {/* Cell 1: calculator */}
        <div className="rounded-[20px] bg-surface p-6 ring-1 ring-line md:p-10 lg:row-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[14px] font-semibold text-ink-2">Parcels in one batch</span>
            <div className="flex rounded-full bg-sunken p-1" role="group" aria-label="Delivered to">
              {[
                { v: false, l: "To a ParcelShop" },
                { v: true, l: "To the door" },
              ].map((o) => (
                <button
                  key={o.l}
                  aria-pressed={door === o.v}
                  onClick={() => setDoor(o.v)}
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                    door === o.v ? "bg-surface text-ink shadow-soft" : "text-ink-3 hover:text-ink"
                  }`}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </div>

          <div className="font-display mt-6 text-[clamp(3.5rem,8vw,5.5rem)] font-bold leading-none tabular-nums text-ink">
            {parcels.toLocaleString("en-GB")}
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={v}
            onChange={(e) => setV(Number(e.target.value))}
            aria-label="Parcels in one batch"
            aria-valuetext={`${parcels} parcels`}
            className="range mt-8"
            style={{ ["--fill" as string]: `${v}%` }}
          />
          <div className="mt-3 flex justify-between text-[12px] text-ink-3">
            <span>5</span>
            <span>1,000</span>
          </div>

          <dl className="mt-10 grid grid-cols-3 divide-x divide-line border-t border-line pt-6">
            <div className="pr-4">
              <dt className="text-[13px] text-ink-3">Per parcel</dt>
              <dd className="font-display mt-1 text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-ink">
                <Rolling text={formatPrice(rate)} />
              </dd>
            </div>
            <div className="px-4">
              <dt className="text-[13px] text-ink-3">Batch total</dt>
              <dd className="font-display mt-1 text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-ink">
                <Rolling text={money(total)} />
              </dd>
            </div>
            <div className="pl-4">
              <dt className="text-[13px] text-ink-3">{door ? "Rate to the door" : "Saved vs £3.49"}</dt>
              <dd className="font-display mt-1 text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-accent-text">
                <Rolling text={door ? formatPrice(tier.door) : money(saving)} />
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-[13px] text-ink-3">
            All prices + VAT. Parcels up to 15kg. Upload before 12pm for next day delivery.
          </p>

          <Button href={site} className="mt-8">
            Open a business account
          </Button>
        </div>

        {/* Cell 2: photo */}
        <div className="relative min-h-[300px] overflow-hidden rounded-[20px] bg-sunken">
          <Image src={photos.seller.src} alt={photos.seller.alt} fill sizes="(min-width: 1024px) 500px, 100vw" className="object-cover" />
        </div>

        {/* Cell 3: what business accounts get */}
        <ul className="grid gap-6 rounded-[20px] bg-accent-soft p-6 sm:grid-cols-2 md:p-8">
          {perks.map((p) => (
            <li key={p.title}>
              <p.icon size={22} className="text-accent-text" />
              <div className="mt-3 text-[15px] font-semibold text-ink">{p.title}</div>
              <div className="mt-1 text-[14px] leading-snug text-ink-2">{p.body}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
