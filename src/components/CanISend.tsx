"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle, WarningCircle, XCircle, MagnifyingGlass } from "@phosphor-icons/react";
import { sendables, site, type Verdict } from "@/content/nrex";
import { Eyebrow } from "@/components/ui/Brand";

const look: Record<Verdict, { icon: typeof CheckCircle; label: string; cls: string }> = {
  yes: { icon: CheckCircle, label: "Good to go", cls: "bg-brand-600 text-white" },
  restricted: { icon: WarningCircle, label: "Yes, with care", cls: "bg-kraft-300 text-ink-900" },
  no: { icon: XCircle, label: "Can't send", cls: "bg-ink-900 text-white" },
};

/** A tiny search toy: answers the most-asked pre-booking question in one keystroke. */
export function CanISend() {
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<string | null>("Phone or laptop");

  const matches = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return sendables;
    return sendables.filter((x) => x.item.toLowerCase().includes(s));
  }, [q]);

  const current = sendables.find((x) => x.item === picked) ?? (q ? matches[0] : undefined);

  return (
    <section className="mx-auto max-w-[1240px] px-5 py-24 md:py-28">
      <div className="card grid gap-10 p-7 md:p-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow>Before you pack</Eyebrow>
          <h2 className="font-display mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[0.95] text-forest-900">
            Can I send it?
          </h2>
          <p className="mt-4 max-w-[40ch] text-[16px] leading-relaxed text-ink-500">
            Type what&apos;s going in the box. You&apos;ll know in a second, not after it&apos;s bounced back.
          </p>

          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={current.item}
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 rounded-[24px] bg-paper-100 p-6"
              >
                {(() => {
                  const L = look[current.verdict];
                  return (
                    <>
                      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-bold ${L.cls}`}>
                        <L.icon size={16} weight="fill" />
                        {L.label}
                      </span>
                      <div className="font-display mt-4 text-[26px] font-bold text-forest-900">{current.item}</div>
                      <p className="mt-1 text-[15px] leading-relaxed text-ink-500">{current.note}</p>
                    </>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
          <a
            href={`${site}/prohibited-items`}
            className="mt-5 inline-block text-[14px] font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            See the full list of what you can&apos;t send →
          </a>
        </div>

        <div>
          <label className="flex items-center gap-3 rounded-full bg-paper-100 px-5 py-4 ring-1 ring-ink-900/[0.06] focus-within:ring-brand-500">
            <MagnifyingGlass size={20} className="text-ink-500" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPicked(null);
              }}
              placeholder="Try “perfume” or “laptop”"
              aria-label="Search an item"
              className="w-full bg-transparent text-[17px] outline-none placeholder:text-ink-400"
            />
          </label>
          <motion.ul layout className="mt-5 flex flex-wrap gap-2">
            <AnimatePresence>
              {matches.map((x) => {
                const L = look[x.verdict];
                const on = current?.item === x.item;
                return (
                  <motion.li
                    layout
                    key={x.item}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <button
                      onClick={() => setPicked(x.item)}
                      className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-medium ring-1 transition-all ${
                        on
                          ? "bg-forest-900 text-white ring-forest-900"
                          : "bg-paper-50 text-ink-700 ring-ink-900/10 hover:-translate-y-0.5 hover:ring-ink-900/25"
                      }`}
                    >
                      <L.icon
                        size={16}
                        weight="fill"
                        className={
                          x.verdict === "yes" ? "text-brand-500" : x.verdict === "no" ? "text-red-500" : "text-kraft-500"
                        }
                      />
                      {x.item}
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
            {matches.length === 0 && (
              <li className="text-[14px] text-ink-500">
                Not on our quick list. Check the{" "}
                <a href={`${site}/prohibited-items`} className="font-semibold text-brand-700 underline">
                  full guide
                </a>{" "}
                or ask support.
              </li>
            )}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
