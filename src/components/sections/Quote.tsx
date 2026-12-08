"use client";

import { useState } from "react";
import { formatPrice, incVat, services, weightBands, type ServiceId } from "@/content/nrex";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/ui/Reveal";

const ids = Object.keys(services) as ServiceId[];

/** The conversion point: the form on one side, every price in plain sight on the other. */
export function Quote() {
  const [vat, setVat] = useState(true);
  const show = (p: number | null) => (p === null ? "Call us" : formatPrice(vat ? incVat(p) : p));

  return (
    <section id="quote" className="relative scroll-mt-24 py-28 sm:py-40" aria-labelledby="quote-title">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <p className="mb-7 inline-flex items-center rounded-full bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-steel-300 ring-1 ring-inset ring-steel-200/10">
          Prices
        </p>
        <h2
          id="quote-title"
          className="font-wide max-w-[16ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-steel-50 sm:text-6xl"
        >
          Your price in ten seconds.
        </h2>
        <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-steel-400">
          Set by weight, never by postcode or box size. The price you see is the price you pay.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <QuoteForm />
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
            <div className="flex items-center justify-between gap-4">
              <p className="font-semiwide text-xl font-bold tracking-[-0.02em] text-steel-50">Every price</p>
              <div role="group" aria-label="Show prices" className="flex rounded-full bg-white/[0.04] p-1 ring-1 ring-inset ring-steel-200/10">
                {[
                  { on: true, label: "Inc. VAT" },
                  { on: false, label: "Ex. VAT" },
                ].map((o) => (
                  <button
                    key={o.label}
                    aria-pressed={vat === o.on}
                    onClick={() => setVat(o.on)}
                    className={`h-9 rounded-full px-4 text-[13px] font-semibold transition-colors duration-500 ${
                      vat === o.on ? "bg-steel-50 text-ink-950" : "text-steel-400 hover:text-steel-100"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <table className="mt-8 w-full border-collapse text-left">
              <caption className="sr-only">Parcel prices by weight and service, {vat ? "including" : "excluding"} VAT</caption>
              <thead>
                <tr className="border-b border-steel-200/10">
                  <th scope="col" className="pb-4 pr-2 align-bottom text-[13px] font-normal text-steel-500">
                    Weight
                  </th>
                  {ids.map((id) => (
                    <th key={id} scope="col" className="pb-4 pl-2 text-right align-bottom text-[13px] font-normal text-steel-500 sm:pl-4">
                      <span className={`block text-[14px] font-semibold ${id === "nextDay" ? "text-signal-300" : "text-steel-100"}`}>
                        {services[id].name}
                      </span>
                      <span className="hidden sm:inline">{services[id].eta}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weightBands.map((b) => (
                  <tr key={b.id} className="border-b border-steel-200/[0.07] transition-colors duration-300 hover:bg-white/[0.025]">
                    <th scope="row" className="py-4 pr-2 font-normal">
                      <span className="whitespace-nowrap font-mono text-[14px] text-steel-100 sm:text-[15px]">{b.short}</span>
                      <span className="ml-3 hidden text-[14px] text-steel-500 sm:inline">{b.label}</span>
                    </th>
                    {ids.map((id) => (
                      <td
                        key={id}
                        className={`py-4 pl-2 text-right text-[15px] sm:pl-4 sm:text-[16px] ${
                          b.prices[id] === null ? "text-steel-600" : id === "nextDay" ? "font-semibold text-steel-50" : "text-steel-300"
                        }`}
                      >
                        {show(b.prices[id])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5 text-sm text-steel-500">Same Day over 5kg is booked by phone. Parcels up to 30kg.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
