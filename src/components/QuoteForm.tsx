"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowsDownUp, ArrowsLeftRight } from "@phosphor-icons/react";
import { contact, formatPrice, incVat, services, site, weightBands, type ServiceId } from "@/content/nrex";
import { Barcode } from "@/components/ui/Barcode";
import { Logo } from "@/components/ui/Logo";

const POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
type Tab = "send" | "track" | "return";
const codes: Record<ServiceId, string> = { standard: "STD", nextDay: "NXT", sameDay: "SDY" };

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
    <div className="flex min-w-0 flex-col gap-1 px-5 py-4 sm:px-6">
      <label htmlFor={id} className="field text-lnk-2">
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
        className="font-label w-full bg-transparent text-[clamp(2rem,3.4vw,2.75rem)] text-lnk outline-none placeholder:text-lnk/20 focus:placeholder:text-lnk/10"
      />
      <div className={`h-0.5 w-full origin-left transition-colors ${invalid ? "bg-danger" : "bg-lnk/10"}`} />
      {invalid && (
        <p id={`${id}-err`} className="pt-1 text-[13px] font-medium text-danger">
          Enter a full UK postcode, like {placeholder}.
        </p>
      )}
    </div>
  );
}

/**
 * The quote form, printed as a shipping label. Every field the visitor fills
 * in is a field on the label, and the barcode reprints as they type.
 */
export function QuoteForm() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<Tab>("send");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState(weightBands[0].id);
  const [service, setService] = useState<ServiceId>("nextDay");
  const [showErrors, setShowErrors] = useState(false);
  const [tracking, setTracking] = useState("");
  const fromRef = useRef<HTMLInputElement>(null);
  const toRef = useRef<HTMLInputElement>(null);
  const trackId = useId();

  const band = weightBands.find((b) => b.id === weight)!;
  const price = band.prices[service];
  const ready = POSTCODE.test(from.trim()) && POSTCODE.test(to.trim());
  const ref = `${from || "FROM"}${to || "TO"}${weight}${service}`;

  const tabs: { id: Tab; label: string }[] = [
    { id: "send", label: "Send" },
    { id: "track", label: "Track" },
    { id: "return", label: "Return" },
  ];

  const book = (e: React.MouseEvent) => {
    if (price === null || ready) return;
    e.preventDefault();
    setShowErrors(true);
    (POSTCODE.test(from.trim()) ? toRef : fromRef).current?.focus();
  };

  return (
    <div id="quote" className="relative scroll-mt-24 overflow-hidden rounded-[10px] bg-paper text-lnk shadow-label">
      {/* Header strip */}
      <div className="flex items-center justify-between gap-3 border-b-2 border-lnk px-5 py-3 sm:px-6">
        <span className="hidden sm:block">
          <Logo tone="label" />
        </span>
        <div role="tablist" aria-label="What do you want to do?" className="flex gap-1 rounded-md bg-paper-2 p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`relative rounded-[4px] px-3.5 py-1.5 text-[14px] font-semibold transition-colors ${
                tab === t.id ? "text-white" : "text-lnk-2 hover:text-lnk"
              }`}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="quote-tab"
                  className="absolute inset-0 rounded-[4px] bg-lnk"
                  transition={{ type: "spring", stiffness: 480, damping: 36 }}
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <div className="font-label flex h-10 min-w-14 items-center justify-center rounded-[4px] bg-lnk px-2 text-[24px] text-white">
          {tab === "track" ? "TRK" : codes[service]}
        </div>
      </div>

      {tab === "track" ? (
        <form action={site} className="flex flex-col gap-4 px-5 py-6 sm:px-6">
          <div className="flex flex-col gap-1">
            <label htmlFor={trackId} className="field text-lnk-2">
              Tracking number
            </label>
            <input
              id={trackId}
              value={tracking}
              onChange={(e) => setTracking(e.target.value.toUpperCase())}
              placeholder="NRX 0000 0000 GB"
              size={1}
              className="w-full bg-transparent py-1 font-mono text-[clamp(1.4rem,3vw,2rem)] font-medium text-lnk outline-none placeholder:text-lnk/20"
            />
            <div className="h-0.5 w-full bg-lnk/10" />
          </div>
          <p className="text-[14px] text-lnk-2">It&apos;s in your booking email. Share the tracking link with your recipient.</p>
          <button
            type="submit"
            className="inline-flex h-14 items-center justify-center gap-2.5 rounded-md bg-brand text-[16px] font-semibold text-white transition-colors hover:bg-brand-deep"
          >
            Track parcel <ArrowRight size={16} weight="bold" />
          </button>
        </form>
      ) : (
        <>
          {/* Addresses */}
          <div className="relative grid grid-cols-1 border-b-2 border-lnk sm:grid-cols-2">
            <PostcodeField
              label={tab === "return" ? "Collect from" : "From"}
              value={from}
              onChange={setFrom}
              placeholder="BD6 3AH"
              showError={showErrors}
              inputRef={fromRef}
            />
            <div className="border-t border-lnk/15 sm:border-l sm:border-t-0">
              <PostcodeField
                label={tab === "return" ? "Send back to" : "To"}
                value={to}
                onChange={setTo}
                placeholder="LS1 4AP"
                showError={showErrors}
                inputRef={toRef}
              />
            </div>
            <button
              type="button"
              aria-label="Swap postcodes"
              onClick={() => {
                setFrom(to);
                setTo(from);
              }}
              className="absolute right-5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md bg-paper text-lnk ring-1 ring-lnk/20 transition-colors hover:bg-lnk hover:text-white sm:left-1/2 sm:right-auto sm:-translate-x-1/2"
            >
              <ArrowsLeftRight size={16} weight="bold" className="hidden sm:block" />
              <ArrowsDownUp size={16} weight="bold" className="sm:hidden" />
            </button>
          </div>

          {/* Weight */}
          <div className="border-b-2 border-lnk px-5 py-4 sm:px-6">
            <div className="flex items-baseline justify-between">
              <span id="weight-label" className="field text-lnk-2">
                Weight
              </span>
              <span className="text-[13px] text-lnk-2">{band.label}</span>
            </div>
            <div role="radiogroup" aria-labelledby="weight-label" className="mt-2.5 flex flex-wrap gap-1.5">
              {weightBands.map((b) => (
                <button
                  key={b.id}
                  role="radio"
                  aria-checked={b.id === weight}
                  onClick={() => setWeight(b.id)}
                  className={`h-9 rounded-md px-2.5 font-mono text-[13px] font-medium transition-colors ${
                    b.id === weight ? "bg-lnk text-white" : "bg-paper-2 text-lnk-2 hover:text-lnk"
                  }`}
                >
                  {b.short}
                </button>
              ))}
            </div>
          </div>

          {/* Service */}
          <div role="radiogroup" aria-label="Service" className="grid grid-cols-3 border-b-2 border-lnk">
            {(Object.keys(services) as ServiceId[]).map((id, i) => {
              const p = band.prices[id];
              const on = id === service;
              return (
                <button
                  key={id}
                  role="radio"
                  aria-checked={on}
                  onClick={() => setService(id)}
                  className={`relative flex flex-col items-start px-3 py-3.5 text-left transition-colors sm:px-5 ${
                    i > 0 ? "border-l border-lnk/15" : ""
                  } ${on ? "bg-brand text-white" : "hover:bg-paper-2"}`}
                >
                  <span className={`field ${on ? "text-white/75" : "text-lnk-2"}`}>{services[id].name}</span>
                  <span className="font-label mt-1.5 text-[clamp(1.6rem,3vw,2.25rem)]">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={`${id}-${weight}`}
                        initial={reduce ? false : { y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={reduce ? undefined : { y: -14, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-block"
                      >
                        {p === null ? "Call" : formatPrice(incVat(p))}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className={`mt-1 text-[12px] leading-tight ${on ? "text-white/80" : "text-lnk-2"}`}>{services[id].eta}</span>
                </button>
              );
            })}
          </div>

          {/* Footer: barcode + book */}
          <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <Barcode value={ref} className="h-11 w-36 text-lnk" />
              <div className="font-mono text-[11px] leading-snug text-lnk-2">
                Prices inc. VAT
                <br />
                Tracking included
              </div>
            </div>
            <a
              href={price === null ? contact.phoneHref : site}
              onClick={book}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-md bg-lnk px-6 text-[16px] font-semibold text-white transition-colors hover:bg-brand"
            >
              {price === null
                ? `Call to book ${services[service].name}`
                : `Book ${services[service].name} for ${formatPrice(incVat(price))}`}
              <ArrowRight size={16} weight="bold" />
            </a>
          </div>
        </>
      )}
    </div>
  );
}
