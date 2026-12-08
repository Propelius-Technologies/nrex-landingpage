"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { stats } from "@/content/nrex";

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = `${to.toLocaleString("en-GB")}${suffix}`;
      return;
    }
    const c = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v).toLocaleString("en-GB")}${suffix}`),
    });
    return () => c.stop();
  }, [inView, to, suffix, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {`${to.toLocaleString("en-GB")}${suffix}`}
    </span>
  );
}

/** Four facts printed as the fields of one long manifest label. */
export function Stats() {
  return (
    <section className="mx-auto max-w-[1360px] px-5 pb-10 pt-8 md:pb-12 md:pt-12">
      <dl className="grid grid-cols-2 overflow-hidden rounded-[10px] bg-paper text-lnk shadow-label lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col justify-between gap-6 p-5 md:p-7 ${i % 2 ? "border-l-2 border-lnk" : ""} ${
              i > 1 ? "border-t-2 border-lnk lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l-2" : ""}`}
          >
            <dt className="field text-lnk-2">
              {String(i + 1).padStart(2, "0")}&nbsp;&nbsp;{s.label}
            </dt>
            <dd className="font-label text-[clamp(1.875rem,3vw,2.75rem)]">
              {s.value !== undefined ? <Count to={s.value} suffix={s.suffix} /> : s.display}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
