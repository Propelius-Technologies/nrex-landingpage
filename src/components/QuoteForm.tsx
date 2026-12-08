"use client";

import { useId, useRef, useState } from "react";
import { ArrowsLeftRight, ArrowUpRight, CaretDown } from "@phosphor-icons/react";
import { contact, formatPrice, incVat, services, site, weightBands, type ServiceId } from "@/content/nrex";

const POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

const field =
  "h-[52px] w-full rounded-2xl bg-white/[0.03] px-4 font-mono text-[16px] text-steel-50 ring-1 ring-inset ring-steel-200/10 outline-none transition-shadow placeholder:text-steel-600 focus:ring-2 focus:ring-signal-500";

function PostcodeField({
  label,
  value,
  onChange,
  placeholder,
  showError,
  inputRef,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  showError: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
}) {
  const id = useId();
  const [touched, setTouched] = useState(false);
  const bad = !POSTCODE.test(value.trim());
  const invalid = (touched && value.trim() !== "" && bad) || (showError && bad);
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-sm text-steel-400">
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        autoComplete="postal-code"
        size={1}
        maxLength={8}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-err` : undefined}
        className={`${field} ${invalid ? "ring-danger/70" : ""}`}
      />
      {invalid && (
        <p id={`${id}-err`} className="mt-2 text-[13px] text-danger">
          Enter a full UK postcode, like {placeholder}.
        </p>
      )}
    </div>
  );
}

/** Get-a-price form: two postcodes, a weight and a service. */
export function QuoteForm() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState(weightBands[0].id);
  const [service, setService] = useState<ServiceId>("nextDay");
  const [showErrors, setShowErrors] = useState(false);
  const fromRef = useRef<HTMLInputElement>(null);
  const toRef = useRef<HTMLInputElement>(null);
  const weightId = useId();

  const band = weightBands.find((b) => b.id === weight)!;
  const price = band.prices[service];
  const ready = POSTCODE.test(from.trim()) && POSTCODE.test(to.trim());

  const book = (e: React.MouseEvent) => {
    if (price === null || ready) return;
    e.preventDefault();
    setShowErrors(true);
    (POSTCODE.test(from.trim()) ? toRef : fromRef).current?.focus();
  };

  return (
    <div className="bezel" data-pkg="quote">
      <div className="bezel-core relative overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_100%_0%,rgba(34,179,94,0.12),transparent_60%)]"
        />
        <div className="relative">
          <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <PostcodeField label="From" value={from} onChange={setFrom} placeholder="BD6 3AH" showError={showErrors} inputRef={fromRef} />
            <PostcodeField label="To" value={to} onChange={setTo} placeholder="LS1 4AP" showError={showErrors} inputRef={toRef} />
            <button
              type="button"
              aria-label="Swap postcodes"
              onClick={() => {
                setFrom(to);
                setTo(from);
              }}
              className="absolute left-1/2 top-[42px] hidden h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-ink-800 text-steel-300 ring-1 ring-inset ring-steel-200/15 transition-[color,transform] duration-500 ease-[var(--ease-heavy)] hover:rotate-180 hover:text-steel-50 sm:flex"
            >
              <ArrowsLeftRight size={15} />
            </button>
          </div>

          <div className="mt-4">
            <label htmlFor={weightId} className="mb-2 block text-sm text-steel-400">
              Weight
            </label>
            <div className="relative">
              <select
                id={weightId}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className={`${field} appearance-none pr-10 font-sans`}
              >
                {weightBands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.short.replace("-", " to ")}, {b.label.toLowerCase()}
                  </option>
                ))}
              </select>
              <CaretDown size={14} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-steel-400" />
            </div>
          </div>

          <fieldset className="mt-6">
            <legend className="mb-2 text-sm text-steel-400">Service</legend>
            <div className="grid gap-2">
              {(Object.keys(services) as ServiceId[]).map((id) => {
                const p = band.prices[id];
                const on = id === service;
                return (
                  <label
                    key={id}
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl px-4 py-3.5 ring-1 ring-inset transition-[background-color,box-shadow] duration-500 ease-[var(--ease-heavy)] ${
                      on ? "bg-signal-500/[0.09] ring-signal-500/50" : "bg-white/[0.02] ring-steel-200/[0.08] hover:bg-white/[0.05]"
                    }`}
                  >
                    <input type="radio" name="service" value={id} checked={on} onChange={() => setService(id)} className="sr-only" />
                    <span
                      aria-hidden
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ring-1 ring-inset transition-colors ${
                        on ? "bg-signal-500 ring-signal-400" : "ring-steel-500"
                      }`}
                    >
                      {on && <span className="h-1.5 w-1.5 rounded-full bg-ink-950" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold leading-tight text-steel-50">{services[id].name}</span>
                      <span className="block text-[13px] leading-snug text-steel-400">{services[id].eta}</span>
                    </span>
                    <span className="font-semiwide text-lg font-bold tracking-[-0.02em] text-steel-50">
                      {p === null ? <span className="text-[15px] font-medium text-steel-400">Call us</span> : formatPrice(incVat(p))}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <a
            href={price === null ? contact.phoneHref : site}
            onClick={book}
            className="group mt-6 flex h-14 items-center justify-between rounded-full bg-signal-500 py-2 pl-6 pr-2 text-[15px] font-semibold text-ink-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_30px_-12px_rgba(34,179,94,0.5)] transition-[transform,background-color] duration-500 ease-[var(--ease-heavy)] hover:bg-signal-400 active:scale-[0.99]"
          >
            <span>
              {price === null ? `Call to book ${services[service].name}` : `Book ${services[service].name} for ${formatPrice(incVat(price))}`}
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-950/90 text-signal-300 transition-transform duration-500 ease-[var(--ease-heavy)] group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
              <ArrowUpRight size={16} weight="bold" />
            </span>
          </a>
          <p className="mt-4 text-center text-[13px] text-steel-500">Prices include VAT. Tracking and parcel cover included.</p>
        </div>
      </div>
    </div>
  );
}
