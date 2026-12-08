"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Check, Package, ShieldCheck } from "@phosphor-icons/react";
import { useVisited } from "@/lib/courier";
import { features, photos, type Feature } from "@/content/nrex";

const noopSubscribe = () => () => {};
/** True only after hydration, so time-based values never mismatch the server HTML. */
function useMounted() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

const ease = [0.16, 1, 0.3, 1] as const;

function Cell({
  feature,
  className = "",
  coreClassName = "",
  children,
  index,
}: {
  feature: Feature;
  className?: string;
  coreClassName?: string;
  children?: ReactNode;
  index: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.08, ease }}
      className={`bezel ${className}`}
    >
      <div className={`bezel-core relative flex h-full flex-col overflow-hidden p-7 sm:p-9 ${coreClassName}`}>
        {children}
        <div className="relative mt-auto">
          <h3 className="font-semiwide text-2xl font-bold tracking-[-0.02em] text-steel-50">{feature.title}</h3>
          <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-steel-400">{feature.tagline}</p>
          <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {feature.points.map((p) => (
              <li key={p} className="flex gap-2.5 text-sm leading-snug text-steel-200">
                <Check size={14} weight="bold" className="mt-[3px] shrink-0 text-signal-400" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}

/** Shipping label with pointer tilt. Sample values, labelled as such. Stamps "Delivered" when the parcel lands on it. */
function ShippingLabel() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 140, damping: 18 });
  const sheen = useTransform(mx, [-0.5, 0.5], [20, 80]);
  const sheenBg = useTransform(
    sheen,
    (s) => `linear-gradient(105deg, transparent ${s - 18}%, rgba(255,255,255,0.7) ${s}%, transparent ${s + 18}%)`,
  );
  const delivered = useVisited("label");

  const rows: [string, string][] = [
    ["From", "BD6 3AH"],
    ["To", "LS1 4AP"],
    ["Service", "Next Day"],
    ["Weight", "0-1kg"],
    ["Tracking", "NRX 7731 0482"],
    ["Status", delivered ? "Delivered" : "In transit"],
  ];

  return (
    <div
      className="relative mb-10 flex justify-center py-4 [perspective:1100px]"
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div
        data-pkg="label"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-[460px] rounded-xl p-6 shadow-[0_40px_70px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.8)] sm:p-7"
      >
        <div className="absolute inset-0 rounded-xl bg-[linear-gradient(135deg,#f3f6f4_0%,#dfe5e1_55%,#c9d1cc_100%)]" />
        <motion.div className="absolute inset-0 rounded-xl opacity-50 mix-blend-overlay" style={{ background: sheenBg }} />
        <div className="relative" style={{ transform: "translateZ(30px)" }}>
          <div className="flex items-center justify-between border-b border-ink-950/20 pb-3">
            <span className="font-wide text-sm font-extrabold tracking-[0.02em] text-ink-900">
              NRE<span className="text-signal-600">X</span> SHIPPING LABEL
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-600">Sample</span>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3.5">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-600">{k}</dt>
                <dd className="mt-0.5 font-mono text-[15px] font-semibold text-ink-950">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 h-2 rounded-full bg-signal-500" aria-hidden />
          <AnimatePresence>
            {delivered && (
              <motion.span
                initial={reduce ? false : { opacity: 0, scale: 1.8, rotate: -24 }}
                animate={{ opacity: 1, scale: 1, rotate: -12 }}
                transition={{ type: "spring", stiffness: 260, damping: 14 }}
                className="absolute -right-2 bottom-6 rounded-md border-2 border-signal-600 bg-[#eef2ef]/80 px-2.5 py-1 font-wide text-xs font-extrabold tracking-[0.12em] text-signal-600"
              >
                DELIVERED
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

/** The recipient's one-hour window, counting down. Sample values, set after mount. */
function SlotCountdown() {
  const mounted = useMounted();
  const [target, setTarget] = useState(0);
  const [now, setNow] = useState(0);
  useEffect(() => {
    const first = requestAnimationFrame(() => {
      setTarget(Date.now() + (1 * 3600 + 42 * 60 + 18) * 1000);
      setNow(Date.now());
    });
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(id);
    };
  }, []);

  if (!mounted || !now || !target) {
    return <div className="mb-10 h-[148px] w-full animate-pulse rounded-2xl bg-ink-800/60" />;
  }
  const start = new Date(target);
  const end = new Date(target + 3600e3);
  const hm = (d: Date) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const ms = Math.max(0, target - now);
  const pad = (n: number) => String(n).padStart(2, "0");
  const parts: [string, string][] = [
    [pad(Math.floor(ms / 36e5)), "hrs"],
    [pad(Math.floor((ms % 36e5) / 6e4)), "min"],
    [pad(Math.floor((ms % 6e4) / 1e3)), "sec"],
  ];

  return (
    <div className="mb-10">
      <p className="text-sm text-steel-400">
        Your slot today <span className="font-mono text-steel-100">{hm(start)} to {hm(end)}</span>
      </p>
      <div className="mt-4 flex items-end gap-2 sm:gap-3" role="timer" aria-live="off">
        {parts.map(([v, l], i) => (
          <div key={l} className="flex items-end gap-2 sm:gap-3">
            <div className="flex flex-col">
              <span className="font-mono text-4xl font-medium tabular-nums tracking-tight text-steel-50 sm:text-5xl">{v}</span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">{l}</span>
            </div>
            {i < parts.length - 1 && <span className="pb-6 font-mono text-3xl text-steel-600">:</span>}
          </div>
        ))}
      </div>
      <p className="mt-5 inline-flex rounded-full bg-signal-500/10 px-3 py-1.5 text-xs font-medium text-signal-300 ring-1 ring-inset ring-signal-500/25">
        Recipient can move the slot until the van leaves
      </p>
    </div>
  );
}

/** A parcel moving through its scans on a loop while the card is in view. */
function ScanTrack() {
  const reduce = useReducedMotion();
  const stops = ["Dropped off", "At hub", "Out for delivery", "Delivered"];
  const last = stops.length - 1;
  return (
    <div className="mb-12 pt-4">
      <div className="relative mx-3 h-12">
        <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-steel-200/20" />
        {stops.map((s, i) => (
          <span
            key={s}
            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink-700 ring-2 ring-ink-900"
            style={{ left: `${(i / last) * 100}%` }}
          />
        ))}
        <motion.div
          className="absolute inset-0"
          initial={{ x: "0%" }}
          whileInView={
            reduce ? { x: "100%" } : { x: ["0%", "0%", "33.3%", "33.3%", "66.6%", "66.6%", "100%", "100%"] }
          }
          viewport={{ amount: 0.6 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 8, ease: "easeInOut", repeat: Infinity, times: [0, 0.1, 0.27, 0.37, 0.54, 0.64, 0.82, 1] }
          }
        >
          <span className="absolute left-0 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-signal-500 text-ink-950 shadow-[0_10px_30px_-8px_rgba(34,179,94,0.7)]">
            <Package size={18} weight="fill" aria-hidden />
          </span>
        </motion.div>
      </div>
      <div className="mt-3 flex justify-between">
        {stops.map((s) => (
          <span
            key={s}
            className="w-16 text-center font-mono text-[10px] uppercase leading-tight tracking-[0.12em] text-steel-500 first:text-left last:text-right sm:w-24"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Delivery photos that fan out on hover. */
function PhotoStack() {
  const shots = [
    { p: photos.collect, cap: "Front door, 14:31", r: "-rotate-[7deg] group-hover:-translate-x-[62%] group-hover:-rotate-[10deg]" },
    { p: photos.locker, cap: "Locker 0417, 09:12", r: "rotate-[2deg] group-hover:-translate-y-2" },
    { p: photos.handover, cap: "Neighbour, no. 12", r: "rotate-[8deg] group-hover:translate-x-[62%] group-hover:rotate-[11deg]" },
  ];
  return (
    <div className="relative mb-10 flex h-[220px] items-center justify-center" aria-hidden>
      {shots.map((s, i) => (
        <figure
          key={s.cap}
          className={`absolute w-[180px] rounded-xl bg-steel-100 p-2 pb-3 shadow-[0_24px_40px_-20px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-[var(--ease-heavy)] sm:w-[200px] ${s.r}`}
          style={{ zIndex: i }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-ink-800">
            <Image src={s.p.src} alt="" fill sizes="200px" className="object-cover" />
          </div>
          <figcaption className="mt-2 px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-signal-600">{s.cap}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Features() {
  const reduce = useReducedMotion();
  return (
    <section id="features" className="relative py-28 sm:py-40" aria-labelledby="features-title">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <p className="mb-7 inline-flex items-center rounded-full bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-steel-300 ring-1 ring-inset ring-steel-200/10">
          Included on every parcel
        </p>
        <h2
          id="features-title"
          className="font-wide max-w-[18ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-steel-50 sm:text-6xl"
        >
          Everything a parcel needs. Nothing to add on.
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Cell feature={features.label} index={0} className="lg:col-span-7">
            <ShippingLabel />
          </Cell>
          <Cell
            feature={features.slot}
            index={1}
            className="lg:col-span-5"
            coreClassName="bg-[radial-gradient(120%_80%_at_100%_0%,rgba(34,179,94,0.13),transparent_60%)]"
          >
            <SlotCountdown />
          </Cell>
          <Cell feature={features.tracking} index={2} className="lg:col-span-5">
            <ScanTrack />
          </Cell>
          <Cell
            feature={features.photo}
            index={3}
            className="group lg:col-span-7"
            coreClassName="bg-gradient-to-br from-ink-850 to-signal-950"
          >
            <PhotoStack />
          </Cell>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease }}
            className="bezel lg:col-span-12"
          >
            <div className="bezel-core flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:p-9">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-signal-500/12 text-signal-300 ring-1 ring-inset ring-signal-500/25">
                <ShieldCheck size={26} weight="duotone" aria-hidden />
              </span>
              <div className="flex-1">
                <h3 className="font-semiwide text-2xl font-bold tracking-[-0.02em] text-steel-50">{features.cover.title}</h3>
                <p className="mt-1.5 max-w-[60ch] text-[15px] leading-relaxed text-steel-400">{features.cover.tagline}</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {features.cover.points.map((p) => (
                  <li
                    key={p}
                    className="rounded-full bg-white/[0.035] px-4 py-2 text-sm text-steel-200 ring-1 ring-inset ring-steel-200/[0.08]"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
