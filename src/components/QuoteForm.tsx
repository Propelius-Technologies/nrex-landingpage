"use client";

import { useId, useRef, useState } from "react";
import { ArrowsLeftRight, CaretDown } from "@phosphor-icons/react";
import { contact, formatPrice, incVat, services, site, weightBands, type ServiceId } from "@/content/nrex";

const POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

const field =
  "h-12 w-full rounded-xl bg-bg px-4 text-[17px] text-ink ring-1 ring-inset ring-line outline-none transition-shadow placeholder:text-ink-3 focus:ring-2 focus:ring-accent";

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
      <label htmlFor={id} className="mb-1.5 block text-[13px] text-ink-2">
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
        className={`${field} ${invalid ? "ring-danger" : ""}`}
      />
      {invalid && (
        <p id={`${id}-err`} className="mt-1.5 text-[13px] text-danger">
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
    <div id="quote" className="scroll-mt-24 rounded-2xl bg-surface p-5 sm:p-7">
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
          className="absolute left-1/2 top-[38px] hidden h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-surface text-ink-2 ring-1 ring-line transition-colors hover:text-ink sm:flex"
        >
          <ArrowsLeftRight size={14} />
        </button>
      </div>

      <div className="mt-4">
        <label htmlFor={weightId} className="mb-1.5 block text-[13px] text-ink-2">
          Weight
        </label>
        <div className="relative">
          <select id={weightId} value={weight} onChange={(e) => setWeight(e.target.value)} className={`${field} appearance-none pr-10`}>
            {weightBands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.short.replace("-", " to ")}, {b.label.toLowerCase()}
              </option>
            ))}
          </select>
          <CaretDown size={14} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-2" />
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-1.5 text-[13px] text-ink-2">Service</legend>
        <div className="overflow-hidden rounded-xl bg-bg ring-1 ring-inset ring-line">
          {(Object.keys(services) as ServiceId[]).map((id) => {
            const p = band.prices[id];
            const on = id === service;
            return (
              <label
                key={id}
                className={`flex cursor-pointer items-center gap-3.5 border-b border-line px-4 py-3.5 transition-colors last:border-0 ${
                  on ? "bg-accent-soft" : "hover:bg-surface"
                }`}
              >
                <input type="radio" name="service" value={id} checked={on} onChange={() => setService(id)} className="sr-only" />
                <span
                  aria-hidden
                  className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ring-1 ring-inset transition-colors ${
                    on ? "bg-accent ring-accent" : "ring-ink-3"
                  }`}
                >
                  {on && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-medium leading-tight text-ink">{services[id].name}</span>
                  <span className="block text-[13px] leading-snug text-ink-2">{services[id].eta}</span>
                </span>
                <span className="text-[17px] font-medium text-ink">{p === null ? "Call us" : formatPrice(incVat(p))}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <a
        href={price === null ? contact.phoneHref : site}
        onClick={book}
        className="mt-5 flex h-12 items-center justify-center rounded-full bg-accent px-6 text-[15px] font-medium text-white transition-colors hover:bg-accent-hover"
      >
        {price === null ? `Call to book ${services[service].name}` : `Book ${services[service].name} for ${formatPrice(incVat(price))}`}
      </a>
      <p className="mt-3 text-center text-[13px] text-ink-3">Prices include VAT. Tracking and parcel cover included.</p>
    </div>
  );
}
