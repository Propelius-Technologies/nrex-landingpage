"use client";

import { useState } from "react";
import { formatPrice, incVat, services, weightBands, type ServiceId } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

const ids = Object.keys(services) as ServiceId[];

/** Every price on one plain table. The only control is the VAT switch. */
export function Prices() {
  const [vat, setVat] = useState(true);
  const show = (p: number | null) => (p === null ? "Call us" : formatPrice(vat ? incVat(p) : p));

  return (
    <section id="prices" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHead
          title="Simple prices, set by weight."
          intro="No surcharges for postcode or parcel size. Find your weight, and the price you see is the price you pay."
        />
        <div role="group" aria-label="Show prices" className="flex w-max shrink-0 rounded-full bg-surface p-1">
          {[
            { on: true, label: "Inc. VAT" },
            { on: false, label: "Ex. VAT" },
          ].map((o) => (
            <button
              key={o.label}
              aria-pressed={vat === o.on}
              onClick={() => setVat(o.on)}
              className={`h-9 rounded-full px-4 text-[14px] transition-colors ${
                vat === o.on ? "bg-bg font-medium text-ink ring-1 ring-line" : "text-ink-2 hover:text-ink"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <Reveal className="mt-10 md:mt-14">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Parcel prices by weight and service, {vat ? "including" : "excluding"} VAT</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="pb-4 pr-2 align-bottom text-[13px] font-normal text-ink-2">
                Weight
              </th>
              {ids.map((id) => (
                <th key={id} scope="col" className="pb-4 pl-2 text-right text-[13px] font-normal text-ink-2 sm:pl-4">
                  <span className="block text-[14px] font-medium text-ink sm:text-[15px]">{services[id].name}</span>
                  <span className="hidden sm:inline">{services[id].eta}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weightBands.map((b) => (
              <tr key={b.id} className="border-b border-line transition-colors hover:bg-surface">
                <th scope="row" className="py-4 pr-2 font-normal">
                  <span className="whitespace-nowrap text-[15px] text-ink sm:text-[17px]">{b.short.replace("-", " to ")}</span>
                  <span className="ml-3 hidden text-[15px] text-ink-3 sm:inline">{b.label}</span>
                </th>
                {ids.map((id) => (
                  <td
                    key={id}
                    className={`py-4 pl-2 text-right text-[15px] sm:pl-4 sm:text-[17px] ${
                      b.prices[id] === null ? "text-ink-3" : id === "nextDay" ? "font-medium text-accent-text" : "text-ink"
                    }`}
                  >
                    {show(b.prices[id])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
      <p className="mt-5 text-[15px] text-ink-3">Same Day over 5kg is booked by phone. Parcels up to 30kg.</p>
    </section>
  );
}
