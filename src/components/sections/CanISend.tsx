"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle, WarningCircle, XCircle, MagnifyingGlass } from "@phosphor-icons/react";
import { sendables, site, type Verdict } from "@/content/nrex";

const look: Record<Verdict, { icon: typeof CheckCircle; label: string; tone: string }> = {
  yes: { icon: CheckCircle, label: "You can send this", tone: "text-accent-text" },
  restricted: { icon: WarningCircle, label: "Yes, with conditions", tone: "text-ink-2" },
  no: { icon: XCircle, label: "We can't carry this", tone: "text-danger" },
};

/** Answers the most common pre-booking question as you type. */
export function CanISend() {
  const inputId = useId();
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<string>("Phone or laptop");

  const matches = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? sendables.filter((x) => x.item.toLowerCase().includes(s)) : sendables;
  }, [q]);

  const current = q.trim() ? matches[0] : sendables.find((x) => x.item === picked);

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 md:py-28">
      <div className="grid gap-10 rounded-[20px] bg-sunken p-6 md:p-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.02] text-ink">Can I send it?</h2>
          <div className="mt-6 flex flex-col gap-2">
            <label htmlFor={inputId} className="text-[13px] font-semibold text-ink-2">
              What&apos;s going in the box?
            </label>
            <div className="relative">
              <MagnifyingGlass size={18} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-ink-3" />
              <input
                id={inputId}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Try perfume or laptop"
                className="h-12 w-full rounded-full bg-surface pl-12 pr-5 text-[16px] text-ink outline-none ring-1 ring-inset ring-line placeholder:text-ink-3 focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          <div className="mt-6 min-h-[140px]" aria-live="polite">
            <AnimatePresence mode="wait">
              {current ? (
                <motion.div
                  key={current.item}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-xl bg-surface p-5"
                >
                  {(() => {
                    const L = look[current.verdict];
                    return (
                      <>
                        <div className={`flex items-center gap-2 text-[14px] font-semibold ${L.tone}`}>
                          <L.icon size={18} weight="fill" />
                          {L.label}
                        </div>
                        <div className="mt-2 text-[18px] font-semibold text-ink">{current.item}</div>
                        <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{current.note}</p>
                      </>
                    );
                  })()}
                </motion.div>
              ) : (
                <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[15px] text-ink-2">
                  That&apos;s not on our quick list. Check the{" "}
                  <a href={`${site}/prohibited-items`} className="font-semibold text-accent-text underline">
                    full guide
                  </a>{" "}
                  or ask our support team.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div>
          <ul className="flex flex-wrap gap-2">
            {matches.map((x) => {
              const L = look[x.verdict];
              const on = current?.item === x.item;
              return (
                <li key={x.item}>
                  <button
                    onClick={() => {
                      setQ("");
                      setPicked(x.item);
                    }}
                    className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-colors ${
                      on ? "bg-ink text-bg" : "bg-surface text-ink-2 ring-1 ring-inset ring-line hover:text-ink"
                    }`}
                  >
                    <L.icon size={16} weight="fill" className={on ? "" : L.tone} />
                    {x.item}
                  </button>
                </li>
              );
            })}
          </ul>
          <a href={`${site}/prohibited-items`} className="mt-6 inline-block text-[15px] font-semibold text-accent-text hover:underline">
            Full list of items we can&apos;t carry
          </a>
        </div>
      </div>
    </section>
  );
}
