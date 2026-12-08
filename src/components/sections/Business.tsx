"use client";

import { useState } from "react";
import Image from "next/image";
import { bulkTiers, formatPrice, photos, site, STANDARD_RATE } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";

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
  const parcels = toParcels(v);
  const tier = bulkTiers.find((t) => parcels >= t.min && parcels <= t.max)!;
  const rate = door ? tier.door : tier.shop;
  const saving = Math.max(0, (STANDARD_RATE - rate) * parcels);
  const money = (n: number) => `£${n.toLocaleString("en-GB", { maximumFractionDigits: 0 })}`;

  return (
    <section id="business" className="scroll-mt-20 bg-surface">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHead
              title="Sending in bulk? Rates drop from parcel five."
              intro="No contract and no minimum spend. The more you send in one batch, the less each parcel costs."
            />
            <ul className="mt-8 space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex gap-3 text-[17px] text-ink-2">
                  <span aria-hidden className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-ink-3" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="relative mt-10 hidden aspect-[16/10] overflow-hidden rounded-2xl bg-surface-2 lg:block">
              <Image src={photos.seller.src} alt={photos.seller.alt} fill sizes="560px" className="object-cover" />
            </div>
          </div>

          <div className="self-start rounded-2xl bg-bg p-6 ring-1 ring-line md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[17px] text-ink">Estimate your rate</h3>
              <div role="group" aria-label="Delivered to" className="flex rounded-full bg-surface p-1">
                {[
                  { v: false, l: "To a ParcelShop" },
                  { v: true, l: "To the door" },
                ].map((o) => (
                  <button
                    key={o.l}
                    aria-pressed={door === o.v}
                    onClick={() => setDoor(o.v)}
                    className={`h-8 rounded-full px-3.5 text-[13px] transition-colors ${
                      door === o.v ? "bg-bg font-medium text-ink ring-1 ring-line" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-baseline justify-between">
              <label htmlFor="parcels" className="text-[15px] text-ink-2">
                Parcels in one batch
              </label>
              <span className="text-[28px] font-medium tracking-[-0.02em] text-ink">{parcels.toLocaleString("en-GB")}</span>
            </div>
            <input
              id="parcels"
              type="range"
              min={0}
              max={100}
              value={v}
              onChange={(e) => setV(Number(e.target.value))}
              aria-valuetext={`${parcels} parcels`}
              className="range mt-4"
              style={{ ["--fill" as string]: `${v}%` }}
            />
            <div className="mt-2 flex justify-between text-[13px] text-ink-3">
              <span>5</span>
              <span>1,000</span>
            </div>

            <dl className="mt-8 text-[17px]">
              <div className="flex justify-between border-t border-line py-4">
                <dt className="text-ink-2">Rate per parcel</dt>
                <dd className="font-medium text-ink">{formatPrice(rate)}</dd>
              </div>
              <div className="flex justify-between border-t border-line py-4">
                <dt className="text-ink-2">Batch total</dt>
                <dd className="font-medium text-ink">{money(rate * parcels)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-4">
                <dt className="text-ink-2">You save vs £{STANDARD_RATE.toFixed(2)} each</dt>
                <dd className="font-medium text-accent-text">{money(saving)}</dd>
              </div>
            </dl>
            <p className="mt-6 text-[13px] leading-relaxed text-ink-3">
              Prices + VAT. Parcels up to 15kg. Upload before 12pm for next day delivery.
            </p>
            <Button href={site} className="mt-6 w-full">
              Open a business account
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
