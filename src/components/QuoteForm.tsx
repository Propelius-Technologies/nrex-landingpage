"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowsLeftRight, CaretDown } from "@phosphor-icons/react";
import { formatPrice, incVat, services, site, weightBands, type ServiceId } from "@/content/nrex";

const POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
type Tab = "send" | "track" | "return";

function PostcodeField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  const id = useId();
  const [touched, setTouched] = useState(false);
  const invalid = touched && value.trim() !== "" && !POSTCODE.test(value.trim());
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-semibold text-ink-2">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        autoComplete="postal-code"
        maxLength={8}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-err` : undefined}
        className={`h-12 w-full rounded-full bg-sunken px-5 text-[16px] font-medium text-ink outline-none ring-1 ring-inset transition-shadow placeholder:text-ink-3 focus:ring-2 focus:ring-accent ${
          invalid ? "ring-danger" : "ring-transparent"
        }`}
      />
      {invalid && (
        <p id={`${id}-err`} className="px-1 text-[13px] text-danger">
          Enter a full UK postcode, like BD6 3AH.
        </p>
      )}
    </div>
  );
}

export function QuoteForm() {
  const [tab, setTab] = useState<Tab>("send");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState("");
  const [tracking, setTracking] = useState("");
  const sizeId = useId();
  const trackId = useId();

  const band = weightBands.find((b) => b.id === weight);
  const ready = POSTCODE.test(from.trim()) && POSTCODE.test(to.trim()) && !!band;

  const rows = useMemo(
    () => (band ? (["standard", "nextDay", "sameDay"] as ServiceId[]).map((id) => ({ id, price: band.prices[id] })) : []),
    [band],
  );

  const tabs: { id: Tab; label: string }[] = [
    { id: "send", label: "Send" },
    { id: "track", label: "Track" },
    { id: "return", label: "Return" },
  ];

  return (
    <div id="quote" className="scroll-mt-24 rounded-[20px] bg-surface p-5 shadow-soft ring-1 ring-line sm:p-6">
      <div role="tablist" aria-label="What do you want to do?" className="flex w-max gap-1 rounded-full bg-sunken p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`relative rounded-full px-4 py-1.5 text-[14px] font-semibold transition-colors ${
              tab === t.id ? "text-ink" : "text-ink-3 hover:text-ink"
            }`}
          >
            {tab === t.id && (
              <motion.span
                layoutId="quote-tab"
                className="absolute inset-0 rounded-full bg-surface shadow-soft"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      {tab === "track" ? (
        <form action={site} className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex flex-1 flex-col gap-2">
            <label htmlFor={trackId} className="text-[13px] font-semibold text-ink-2">
              Tracking number
            </label>
            <input
              id={trackId}
              value={tracking}
              onChange={(e) => setTracking(e.target.value.toUpperCase())}
              placeholder="From your booking email"
              className="h-12 w-full rounded-full bg-sunken px-5 font-mono text-[15px] text-ink outline-none placeholder:font-sans placeholder:text-ink-3 focus:ring-2 focus:ring-accent"
            />
          </div>
          <button
            type="submit"
            className="h-12 rounded-full bg-accent px-7 text-[15px] font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            Track
          </button>
        </form>
      ) : (
        <div className="mt-5">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
            <PostcodeField
              label={tab === "return" ? "Collect from" : "From"}
              value={from}
              onChange={setFrom}
              placeholder="e.g. BD6 3AH"
            />
            <button
              type="button"
              aria-label="Swap postcodes"
              onClick={() => {
                setFrom(to);
                setTo(from);
              }}
              className="mx-auto mt-[30px] hidden h-12 w-12 items-center justify-center rounded-full text-ink-3 transition-colors hover:bg-sunken hover:text-ink sm:flex"
            >
              <ArrowsLeftRight size={18} />
            </button>
            <PostcodeField label={tab === "return" ? "Send back to" : "To"} value={to} onChange={setTo} placeholder="e.g. LS1 4AP" />
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <label htmlFor={sizeId} className="text-[13px] font-semibold text-ink-2">
              Weight
            </label>
            <div className="relative">
              <select
                id={sizeId}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="h-12 w-full appearance-none rounded-full bg-sunken px-5 text-[16px] font-medium text-ink outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="">Choose a weight</option>
                {weightBands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.short}, {b.label.toLowerCase()}
                  </option>
                ))}
              </select>
              <CaretDown size={16} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-ink-3" />
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-xl bg-sunken">
            {rows.length === 0 ? (
              <p className="px-5 py-4 text-[14px] text-ink-2">Choose a weight to compare all three services.</p>
            ) : (
              <ul className="divide-y divide-line">
                {rows.map((r, i) => (
                  <motion.li
                    key={`${band?.id}-${r.id}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center justify-between gap-4 px-5 py-3.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                        {services[r.id].name}
                        {r.id === "standard" && (
                          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent-text">
                            Cheapest
                          </span>
                        )}
                      </div>
                      <div className="text-[13px] text-ink-3">{services[r.id].eta}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      {r.price === null ? (
                        <span className="text-[14px] font-semibold text-ink-2">Call to book</span>
                      ) : (
                        <div className="text-right">
                          <div className="font-display text-[22px] font-bold leading-none text-ink">
                            {formatPrice(incVat(r.price))}
                          </div>
                          <div className="mt-1 text-[12px] text-ink-3">{formatPrice(r.price)} + VAT</div>
                        </div>
                      )}
                      <a
                        href={r.price === null ? "tel:03301339817" : site}
                        aria-disabled={!ready && r.price !== null}
                        className={`inline-flex h-9 items-center rounded-full px-4 text-[13px] font-semibold transition-colors ${
                          ready || r.price === null
                            ? "bg-accent text-accent-ink hover:bg-accent-hover"
                            : "bg-surface text-ink-2 ring-1 ring-inset ring-line"
                        }`}
                      >
                        {r.price === null ? "Call" : "Book"}
                      </a>
                    </div>
                  </motion.li>
                ))}
              </ul>
            )}
          </div>
          <AnimatePresence>
            {band && !ready && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-3 px-1 text-[13px] text-ink-3"
              >
                Add both postcodes to book. Prices include VAT.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
