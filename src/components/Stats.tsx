"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { stats } from "@/content/nrex";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1600);
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce]);

  return (
    <span ref={ref}>
      {(reduce ? to : n).toLocaleString("en-GB")}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-8 pt-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-ink-900/10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-paper-100 px-6 py-8 md:px-8">
            <div className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-extrabold leading-none text-forest-900">
              {s.value !== undefined ? <CountUp to={s.value} suffix={s.suffix} /> : s.display}
            </div>
            <div className="mt-2 text-[14px] font-medium text-ink-500">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
