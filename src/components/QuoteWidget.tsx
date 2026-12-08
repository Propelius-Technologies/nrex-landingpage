"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowsDownUp,
  CaretDown,
  Lightning,
  MapPin,
  Package,
  Timer,
  Truck,
  Check,
  MagnifyingGlass,
  ArrowCounterClockwise,
} from "@phosphor-icons/react";
import { formatPrice, incVat, services, weightBands, type ServiceId } from "@/content/nrex";
import { useMode } from "@/lib/mode";

const BOOK_URL = "https://nrex.uk/";
const POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
const OUTCODE = /^[A-Z]{1,2}\d[A-Z\d]?$/i;

type Tab = "send" | "track" | "return";

function looksLikePostcode(v: string) {
  const s = v.trim();
  return POSTCODE.test(s) || OUTCODE.test(s);
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  icon,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  icon: React.ReactNode;
}) {
  const id = useId();
  const ok = looksLikePostcode(value);
  return (
    <label
      htmlFor={id}
      className="group relative flex min-w-0 flex-1 cursor-text flex-col justify-center rounded-2xl px-4 py-2.5 transition-colors hover:bg-ink-900/[0.03] focus-within:bg-ink-900/[0.04]"
    >
      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">
        {icon}
        {label}
      </span>
      <span className="flex items-center gap-2">
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          placeholder={placeholder}
          autoComplete="postal-code"
          maxLength={8}
          style={{ wordSpacing: "0.25em" }}
          className="w-full min-w-0 bg-transparent font-display text-[20px] font-bold tracking-tight text-ink-900 outline-none placeholder:font-sans placeholder:text-[16px] placeholder:font-medium placeholder:tracking-normal placeholder:text-ink-400"
        />
        <AnimatePresence>
          {ok && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white"
            >
              <Check size={11} weight="bold" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </label>
  );
}

function WeightPicker({ value, onChange }: { value: string | null; onChange: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const band = weightBands.find((b) => b.id === value);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} className="relative flex-1 md:max-w-[230px]">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full flex-col justify-center rounded-2xl px-4 py-2.5 text-left transition-colors hover:bg-ink-900/[0.03]"
      >
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">
          <Package size={13} weight="bold" />
          Parcel size
        </span>
        <span className="flex items-center justify-between gap-2">
          <span
            className={`font-display truncate text-[20px] font-bold tracking-tight ${band ? "text-ink-900" : "text-[16px] font-medium tracking-normal text-ink-400 font-sans"}`}
          >
            {band ? band.short : "Pick a size"}
          </span>
          <CaretDown size={14} weight="bold" className={`text-ink-500 transition-transform ${open ? "rotate-180" : ""}`} />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 grid min-w-[300px] grid-cols-2 gap-1.5 rounded-3xl bg-paper-50 p-2 shadow-[0_30px_60px_-20px_rgba(6,34,23,0.45)] ring-1 ring-ink-900/10 md:-left-10"
          >
            {weightBands.map((b, i) => {
              const scale = 0.55 + (i / (weightBands.length - 1)) * 0.6;
              const active = b.id === value;
              return (
                <li key={b.id} className={i === weightBands.length - 1 ? "col-span-2" : ""}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChange(b.id);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors ${
                      active ? "bg-forest-900 text-white" : "hover:bg-brand-50"
                    }`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center">
                      <span
                        className="kraft relative block rounded-[3px]"
                        style={{ width: 30 * scale, height: 24 * scale }}
                      >
                        <span className="absolute inset-y-0 left-1/2 w-[28%] -translate-x-1/2 bg-brand-600" />
                      </span>
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[14px] font-semibold">{b.short}</span>
                      <span className={`block text-[12px] ${active ? "text-white/60" : "text-ink-500"}`}>
                        {b.label} · from {formatPrice(incVat(b.prices.standard!))}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function ResultCard({
  id,
  price,
  tag,
  index,
  ready,
}: {
  id: ServiceId;
  price: number | null;
  tag?: string;
  index: number;
  ready: boolean;
}) {
  const s = services[id];
  const Icon = id === "sameDay" ? Lightning : id === "nextDay" ? Timer : Truck;
  return (
    <motion.a
      href={BOOK_URL}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.06 * index, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col gap-3 rounded-3xl p-5 ring-1 transition-all duration-500 hover:-translate-y-1 ${
        tag === "Best value"
          ? "bg-forest-900 text-white ring-forest-900 shadow-[0_24px_50px_-24px_rgba(6,34,23,0.8)]"
          : "bg-white/70 text-ink-900 ring-ink-900/[0.07] hover:ring-brand-500/40"
      }`}
    >
      {tag && (
        <span
          className={`absolute -top-2.5 left-5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
            tag === "Best value" ? "bg-volt-400 text-forest-950" : "bg-forest-900 text-volt-400"
          }`}
        >
          {tag}
        </span>
      )}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[15px] font-semibold">
          <Icon size={18} weight="duotone" />
          {s.name}
        </span>
        <span className={`text-[12px] ${tag === "Best value" ? "text-white/60" : "text-ink-500"}`}>{s.eta}</span>
      </div>
      {price !== null ? (
        <div className="flex items-end justify-between gap-2">
          <div>
            <motion.div
              key={price}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`font-display text-[38px] font-extrabold leading-none ${tag === "Best value" ? "text-volt-400" : "text-ink-900"}`}
            >
              {formatPrice(incVat(price))}
            </motion.div>
            <div className={`mt-1 text-[12px] ${tag === "Best value" ? "text-white/50" : "text-ink-500"}`}>
              {formatPrice(price)} + VAT
            </div>
          </div>
          <span
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${
              tag === "Best value"
                ? "bg-volt-400 text-forest-950"
                : "bg-ink-900 text-white group-hover:bg-brand-600"
            }`}
          >
            {ready ? "Book" : "Select"} <ArrowRight size={13} weight="bold" />
          </span>
        </div>
      ) : (
        <div className="flex items-end justify-between">
          <div className="font-display text-[22px] font-bold leading-tight">Call to book</div>
          <span className="text-[13px] font-semibold text-brand-600">0330 133 9817</span>
        </div>
      )}
    </motion.a>
  );
}

export function QuoteWidget() {
  const { mode } = useMode();
  const [tab, setTab] = useState<Tab>("send");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState<string | null>(null);
  const [tracking, setTracking] = useState("");

  const band = weightBands.find((b) => b.id === weight);
  const ready = looksLikePostcode(from) && looksLikePostcode(to) && !!band;

  const results = useMemo(() => {
    if (!band) return null;
    return (["standard", "nextDay", "sameDay"] as ServiceId[]).map((id) => ({ id, price: band.prices[id] }));
  }, [band]);

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "send", label: "Send", icon: <Package size={15} weight="bold" /> },
    { id: "track", label: "Track", icon: <MagnifyingGlass size={15} weight="bold" /> },
    { id: "return", label: "Return", icon: <ArrowCounterClockwise size={15} weight="bold" /> },
  ];

  return (
    <div id="quote" className="relative scroll-mt-28">
      {/* tabs sit on the dark hero, above the card */}
      <div className="mb-3 flex items-center gap-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
              tab === t.id ? "text-forest-950" : "text-white/70 hover:text-white"
            }`}
          >
            {tab === t.id && (
              <motion.span layoutId="quote-tab" className="absolute inset-0 -z-0 rounded-full bg-paper-50" />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {t.icon}
              {t.label}
            </span>
          </button>
        ))}
        {mode === "business" && (
          <a
            href="#business"
            className="ml-auto hidden items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-volt-300 ring-1 ring-inset ring-white/10 hover:bg-white/[0.1] sm:flex"
          >
            Sending 5+? Bulk from £1.85 <ArrowRight size={13} weight="bold" />
          </a>
        )}
      </div>

      <div className="rounded-[32px] bg-paper-50 p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/20">
        <AnimatePresence mode="wait" initial={false}>
          {tab === "track" ? (
            <motion.form
              key="track"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              action={BOOK_URL}
              className="flex flex-col gap-2 md:flex-row md:items-center"
            >
              <label className="flex flex-1 flex-col rounded-2xl px-4 py-2.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">Tracking number</span>
                <input
                  value={tracking}
                  onChange={(e) => setTracking(e.target.value.toUpperCase())}
                  placeholder="e.g. NRX 4821 0093 GB"
                  className="font-display w-full bg-transparent text-[20px] font-bold text-ink-900 outline-none placeholder:font-sans placeholder:text-[16px] placeholder:font-medium placeholder:text-ink-400"
                />
              </label>
              <a
                href="#track"
                className="flex h-[60px] items-center justify-center gap-2 rounded-[24px] bg-brand-600 px-8 text-[16px] font-semibold text-white hover:bg-brand-500"
              >
                Track parcel <ArrowRight size={16} weight="bold" />
              </a>
            </motion.form>
          ) : (
            <motion.div key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex flex-col gap-1 md:flex-row md:items-center">
                <Field
                  label={tab === "return" ? "Collect from" : "From"}
                  value={from}
                  onChange={setFrom}
                  placeholder="Postcode, e.g. BD6 3AH"
                  icon={<MapPin size={13} weight="bold" />}
                />
                <button
                  type="button"
                  aria-label="Swap postcodes"
                  onClick={() => {
                    setFrom(to);
                    setTo(from);
                  }}
                  className="mx-auto -my-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper-100 text-ink-700 ring-1 ring-ink-900/10 transition-transform hover:rotate-180 md:my-0 md:-rotate-90 md:hover:rotate-90"
                >
                  <ArrowsDownUp size={15} weight="bold" />
                </button>
                <Field
                  label={tab === "return" ? "Return to" : "To"}
                  value={to}
                  onChange={setTo}
                  placeholder="Postcode"
                  icon={<MapPin size={13} weight="fill" />}
                />
                <div className="hidden h-10 w-px bg-ink-900/10 md:block" />
                <WeightPicker value={weight} onChange={setWeight} />
                <a
                  href={ready ? BOOK_URL : "#quote-results"}
                  onClick={(e) => {
                    if (!ready) {
                      e.preventDefault();
                      if (!weight) setWeight("xs");
                    }
                  }}
                  className={`flex h-[60px] shrink-0 items-center justify-center gap-2 rounded-[24px] px-7 text-[16px] font-semibold transition-all duration-500 ${
                    ready
                      ? "bg-volt-400 text-forest-950 shadow-[0_14px_30px_-12px_rgba(130,190,40,0.7)]"
                      : "bg-brand-600 text-white hover:bg-brand-500"
                  }`}
                >
                  {ready ? "Book now" : "Get prices"}
                  <ArrowRight size={16} weight="bold" />
                </a>
              </div>

              <AnimatePresence initial={false}>
                {results && (
                  <motion.div
                    id="quote-results"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-3 px-2 pb-2 pt-5 md:grid-cols-3">
                      {results.map((r, i) => (
                        <ResultCard
                          key={`${band?.id}-${r.id}`}
                          id={r.id}
                          price={r.price}
                          index={i}
                          ready={ready}
                          tag={r.id === "standard" ? "Cheapest" : r.id === "nextDay" ? "Best value" : "Fastest"}
                        />
                      ))}
                    </div>
                    <p className="px-4 pb-3 pt-1 text-[12px] text-ink-500">
                      {ready
                        ? "Prices include VAT. Free live tracking and parcel cover on every option."
                        : "Add both postcodes to book. Prices include VAT and free live tracking."}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
