"use client";

import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { cities, cityHref } from "@/content/nrex";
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

/** Static coverage map. Hovering or focusing a city highlights it on the map. */
export function Coverage() {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <section id="coverage" className="mx-auto max-w-[1280px] scroll-mt-20 px-5 py-20 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <div className="order-2 mx-auto w-full max-w-[260px] sm:max-w-[360px] lg:order-1 lg:max-w-[460px]">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Map of UK cities NREX serves">
            {DOTS.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={2.4} className="fill-line-strong" />
            ))}
            {pts.map((p) => {
              const on = hover === p.name;
              return (
                <g key={p.name}>
                  <circle cx={p.x} cy={p.y} r={on ? 14 : 0} className="fill-accent/20" style={{ transition: "r 300ms" }} />
                  <circle cx={p.x} cy={p.y} r={on ? 6.5 : 5} className="fill-accent stroke-bg" strokeWidth={2} />
                  {on && (
                    <text x={p.x + 14} y={p.y + 5} className="fill-ink" fontSize={17} fontWeight={600}>
                      {p.name}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal>
            <h2 className="font-display max-w-[16ch] text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] text-ink">
              The same price to any UK address
            </h2>
            <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-ink-2">
              City centres and rural addresses alike. Pick a city for local drop-off and collection options.
            </p>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-2">
            {cities.map((c) => (
              <li key={c.name}>
                <a
                  href={cityHref(c.slug)}
                  onMouseEnter={() => setHover(c.name)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(c.name)}
                  onBlur={() => setHover(null)}
                  className="group inline-flex h-10 items-center gap-1 rounded-full bg-surface px-4 text-[14px] font-medium text-ink-2 ring-1 ring-inset ring-line transition-colors hover:bg-accent hover:text-accent-ink hover:ring-accent"
                >
                  {c.name}
                  <ArrowUpRight size={12} weight="bold" className="opacity-50 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
