"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { cities, cityHref } from "@/content/nrex";
import { Eyebrow } from "@/components/ui/Brand";
import { Reveal } from "@/components/ui/Reveal";

/* Rough coastline polygons (lng, lat). Only used to decide which grid dots are land. */
const GB: [number, number][] = [
  [-5.7, 50.05], [-5.2, 49.96], [-4.1, 50.35], [-3.0, 50.7], [-2.45, 50.55], [-1.3, 50.7], [-0.1, 50.8],
  [1.4, 51.15], [1.45, 51.38], [0.9, 51.55], [1.15, 51.8], [1.75, 52.48], [1.3, 52.93], [0.3, 52.85],
  [0.35, 53.15], [0.12, 53.58], [-0.08, 54.12], [-0.6, 54.49], [-1.2, 54.7], [-1.42, 55.0], [-2.0, 55.77],
  [-2.5, 56.0], [-3.0, 55.98], [-2.6, 56.28], [-2.45, 56.7], [-2.07, 57.15], [-1.78, 57.5], [-2.0, 57.69],
  [-3.6, 57.65], [-4.0, 57.58], [-3.08, 58.44], [-3.03, 58.64], [-5.0, 58.62], [-5.3, 58.2], [-5.6, 57.9],
  [-5.8, 57.3], [-5.85, 56.95], [-6.2, 56.72], [-5.5, 56.4], [-5.7, 55.3], [-5.2, 55.45], [-4.65, 55.45],
  [-5.15, 54.85], [-4.85, 54.64], [-3.5, 54.95], [-3.6, 54.5], [-2.9, 54.05], [-3.05, 53.8], [-3.05, 53.45],
  [-3.4, 53.35], [-4.6, 53.4], [-4.75, 52.8], [-4.1, 52.4], [-4.7, 52.1], [-5.3, 51.88], [-5.0, 51.65],
  [-4.0, 51.6], [-3.15, 51.45], [-2.7, 51.6], [-3.0, 51.25], [-3.5, 51.2], [-4.2, 51.2], [-4.55, 51.0],
  [-5.0, 50.55],
];
const NI: [number, number][] = [
  [-5.45, 54.4], [-5.55, 54.7], [-5.9, 55.05], [-6.2, 55.2], [-6.95, 55.2], [-7.4, 55.05], [-7.55, 54.75],
  [-8.15, 54.45], [-7.6, 54.15], [-7.0, 54.2], [-6.6, 54.05], [-6.0, 54.0], [-5.6, 54.2],
];

function inside([x, y]: [number, number], poly: [number, number][]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

const MIN_LNG = -8.4;
const MAX_LAT = 58.9;
const K = Math.cos((54 * Math.PI) / 180);
const S = 60;
const r2 = (n: number) => Math.round(n * 100) / 100;
const project = (lng: number, lat: number) => ({ x: r2((lng - MIN_LNG) * K * S + 10), y: r2((MAX_LAT - lat) * S + 10) });

const DOTS = (() => {
  const out: { x: number; y: number }[] = [];
  const step = 0.17;
  for (let lat = 49.9; lat <= 58.8; lat += step) {
    for (let lng = -8.3; lng <= 1.9; lng += step / K) {
      if (inside([lng, lat], GB) || inside([lng, lat], NI)) out.push(project(lng, lat));
    }
  }
  return out;
})();

const W = (1.9 - MIN_LNG) * K * S + 20;
const H = (MAX_LAT - 49.8) * S + 20;
const pts = cities.map((c) => ({ ...c, ...project(c.lng, c.lat) }));

function arc(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * 0.3;
  return `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
}

const pairs: [number, number][] = [
  [2, 6], [13, 0], [3, 0], [14, 1], [15, 2], [4, 9], [11, 5], [12, 7],
];

export function Coverage() {
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setK((v) => (v + 1) % pairs.length), 1900);
    return () => clearInterval(t);
  }, [reduce]);

  const active = [pairs[k], pairs[(k + 3) % pairs.length]];

  return (
    <section id="coverage" className="relative scroll-mt-24 overflow-hidden bg-forest-950 py-24 text-white md:py-32">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <Reveal>
            <Eyebrow dark>Every corner of the UK</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,5.5vw,4.4rem)] font-extrabold leading-[0.95]">
              City centre or
              <br />
              <span className="text-volt-400">croft at the end of the lane.</span>
            </h2>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-white/60">
              Same price to any UK address, including the rural ones other couriers overlook. Pick your city to see local
              drop-off and collection options.
            </p>
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-2">
            {cities.map((c) => (
              <a
                key={c.name}
                href={cityHref(c.slug)}
                onMouseEnter={() => setHover(c.name)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(c.name)}
                onBlur={() => setHover(null)}
                className="group flex items-center gap-1 rounded-full bg-white/[0.05] px-3.5 py-2 text-[14px] text-white/75 ring-1 ring-inset ring-white/10 transition-colors hover:bg-volt-400 hover:text-forest-950"
              >
                {c.name}
                <ArrowUpRight size={12} weight="bold" className="opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Map of NREX UK coverage">
            {DOTS.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={2.3} fill="rgba(200,245,106,0.24)" />
            ))}
            <AnimatePresence>
              {active.map(([a, b]) => (
                <motion.path
                  key={`${a}-${b}-${k}`}
                  d={arc(pts[a], pts[b])}
                  fill="none"
                  stroke="#c8f56a"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 1 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
                />
              ))}
            </AnimatePresence>
            {pts.map((p) => {
              const on = hover === p.name || active.some(([a, b]) => pts[a].name === p.name || pts[b].name === p.name);
              return (
                <g key={p.name}>
                  <circle cx={p.x} cy={p.y} r={on ? 11 : 0} fill="rgba(200,245,106,0.2)" style={{ transition: "r 400ms" }} />
                  <circle cx={p.x} cy={p.y} r={4.5} fill={on ? "#c8f56a" : "#3dbb6c"} stroke="#03140c" strokeWidth={2} />
                  {hover === p.name && (
                    <text x={p.x + 12} y={p.y + 5} fill="white" fontSize={16} fontWeight={700} fontFamily="var(--font-geist)">
                      {p.name}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
