"use client";

import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import Image from "next/image";
import { cities, cityHref, photos } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";
import { Barcode } from "@/components/ui/Barcode";
import { Tape } from "@/components/ui/Tape";

/* Rough coastline polygons (lng, lat). Only used to decide which grid dots are land. */
const GB: [number, number][] = [
  [-5.7, 50.05],
  [-5.2, 49.96],
  [-4.1, 50.35],
  [-3.0, 50.7],
  [-2.45, 50.55],
  [-1.3, 50.7],
  [-0.1, 50.8],
  [1.4, 51.15],
  [1.45, 51.38],
  [0.9, 51.55],
  [1.15, 51.8],
  [1.75, 52.48],
  [1.3, 52.93],
  [0.3, 52.85],
  [0.35, 53.15],
  [0.12, 53.58],
  [-0.08, 54.12],
  [-0.6, 54.49],
  [-1.2, 54.7],
  [-1.42, 55.0],
  [-2.0, 55.77],
  [-2.5, 56.0],
  [-3.0, 55.98],
  [-2.6, 56.28],
  [-2.45, 56.7],
  [-2.07, 57.15],
  [-1.78, 57.5],
  [-2.0, 57.69],
  [-3.6, 57.65],
  [-4.0, 57.58],
  [-3.08, 58.44],
  [-3.03, 58.64],
  [-5.0, 58.62],
  [-5.3, 58.2],
  [-5.6, 57.9],
  [-5.8, 57.3],
  [-5.85, 56.95],
  [-6.2, 56.72],
  [-5.5, 56.4],
  [-5.7, 55.3],
  [-5.2, 55.45],
  [-4.65, 55.45],
  [-5.15, 54.85],
  [-4.85, 54.64],
  [-3.5, 54.95],
  [-3.6, 54.5],
  [-2.9, 54.05],
  [-3.05, 53.8],
  [-3.05, 53.45],
  [-3.4, 53.35],
  [-4.6, 53.4],
  [-4.75, 52.8],
  [-4.1, 52.4],
  [-4.7, 52.1],
  [-5.3, 51.88],
  [-5.0, 51.65],
  [-4.0, 51.6],
  [-3.15, 51.45],
  [-2.7, 51.6],
  [-3.0, 51.25],
  [-3.5, 51.2],
  [-4.2, 51.2],
  [-4.55, 51.0],
  [-5.0, 50.55],
];
const NI: [number, number][] = [
  [-5.45, 54.4],
  [-5.55, 54.7],
  [-5.9, 55.05],
  [-6.2, 55.2],
  [-6.95, 55.2],
  [-7.4, 55.05],
  [-7.55, 54.75],
  [-8.15, 54.45],
  [-7.6, 54.15],
  [-7.0, 54.2],
  [-6.6, 54.05],
  [-6.0, 54.0],
  [-5.6, 54.2],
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

/** City name tag beside a map point. Flips to the left when it would run off the east edge. */
function MapTag({ x, y, name }: { x: number; y: number; name: string }) {
  const w = name.length * 10 + 20;
  const left = x + 14 + w > W - 4;
  const bx = left ? x - 14 - w : x + 14;
  return (
    <g pointerEvents="none">
      <rect x={x - 6.5} y={y - 6.5} width={13} height={13} rx={1.5} className="fill-brand" />
      <rect x={bx} y={y - 15} width={w} height={30} rx={4} className="fill-lnk" />
      <text x={bx + w / 2} y={y + 5.5} textAnchor="middle" className="fill-white" fontSize={16} fontWeight={600}>
        {name}
      </text>
    </g>
  );
}

/** The UK printed as a delivery-zone map. Hovering a city tag marks it on the map. */
export function Coverage() {
  const [hover, setHover] = useState<string | null>(null);
  const active = pts.find((p) => p.name === hover);

  return (
    <section id="coverage" className="mx-auto max-w-[1360px] scroll-mt-20 px-5 py-12 md:py-16">
      <SectionHead
        lines={["Same price", "to any UK address"]}
        aside="City centres and rural postcodes alike, across England, Scotland, Wales and Northern Ireland. Pick a city for local drop-off and collection options."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-12">
        <div className="overflow-hidden rounded-[10px] bg-paper text-lnk shadow-label lg:col-span-5">
          <div className="flex items-center justify-between border-b-2 border-lnk px-6 py-3">
            <span className="field text-lnk-2">Delivery zone</span>
            <span className="font-label text-[22px]">All UK</span>
          </div>
          <div className="relative px-6 py-8">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="mx-auto h-auto w-full max-w-[260px] sm:max-w-[380px]"
              role="img"
              aria-label="Map of UK cities NREX serves"
            >
              {DOTS.map((d, i) => (
                <circle key={i} cx={d.x} cy={d.y} r={2.3} className="fill-lnk/20" />
              ))}
              {pts.map((p) => {
                const on = hover === p.name;
                return (
                  <g key={p.name}>
                    <circle cx={p.x} cy={p.y} r={on ? 16 : 0} className="fill-brand/20" style={{ transition: "r 300ms" }} />
                    <rect
                      x={p.x - (on ? 6.5 : 4.5)}
                      y={p.y - (on ? 6.5 : 4.5)}
                      width={on ? 13 : 9}
                      height={on ? 13 : 9}
                      rx={1.5}
                      className={on ? "fill-brand" : "fill-lnk"}
                      style={{ transition: "all 200ms" }}
                    />
                  </g>
                );
              })}
              {/* The name tag is drawn last so no other city square sits on top of it. */}
              {active && <MapTag x={active.x} y={active.y} name={active.name} />}
            </svg>
          </div>
          <div className="flex items-center justify-between border-t-2 border-lnk px-6 py-3">
            <span className="font-mono text-[12px] text-lnk-2">{cities.length} cities with local pages</span>
            <Barcode value="coverage" className="h-6 w-24 text-lnk" bars={26} />
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-7 lg:pl-6">
          <ul className="flex flex-wrap content-start gap-2">
            {cities.map((c) => (
              <li key={c.name}>
                <a
                  href={cityHref(c.slug)}
                  onMouseEnter={() => setHover(c.name)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(c.name)}
                  onBlur={() => setHover(null)}
                  className="group inline-flex h-12 items-center gap-2 rounded-md bg-paper pl-4 pr-3 text-[16px] font-semibold text-lnk shadow-label transition-colors hover:bg-carbon hover:text-white"
                >
                  {c.name}
                  <ArrowUpRight size={14} weight="bold" className="text-lnk-2 transition-colors group-hover:text-[#5fd08f]" />
                </a>
              </li>
            ))}
          </ul>
          <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-[10px] bg-bg-2">
            <Image src={photos.van.src} alt={photos.van.alt} fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" />
            <Tape className="absolute -right-6 top-8 h-9 w-48 rotate-[7deg]" repeat={3} />
          </div>
        </div>
      </div>
    </section>
  );
}
