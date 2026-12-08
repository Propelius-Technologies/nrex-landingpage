"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Lockers, Storefront, Van } from "@phosphor-icons/react";
import { photos } from "@/content/nrex";
import { Reveal } from "@/components/ui/Reveal";

const ways = [
  {
    id: "locker",
    name: "Locker",
    icon: Lockers,
    photo: photos.locker,
    pitch: "No queue and no counter. Over 2,800 lockers across the UK, many open early till late.",
    steps: ["Book and pay online", "Scan the code at any NREX locker", "Put the parcel in and close the door"],
  },
  {
    id: "shop",
    name: "ParcelShop",
    icon: Storefront,
    photo: photos.shop,
    pitch: "Hand it over at a local shop and get a receipt on the spot.",
    steps: ["Book online and get your code", "Take it to a ParcelShop near you", "Tracking starts when it's scanned"],
  },
  {
    id: "collect",
    name: "Collection",
    icon: Van,
    photo: photos.collect,
    pitch: "A driver picks it up from your home or office. Good for heavy or awkward parcels.",
    steps: ["Pick a collection slot", "A driver collects from your door", "Follow it live to the recipient"],
  },
];

export function WaysToSend() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const w = ways[active];

  return (
    <section id="ways" className="mx-auto max-w-[1280px] scroll-mt-20 px-5 py-20 md:py-28">
      <Reveal>
        <h2 className="font-display max-w-[18ch] text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] text-ink">
          Three ways to hand it over
        </h2>
      </Reveal>

      <div role="tablist" aria-label="Ways to send" className="mt-8 flex flex-wrap gap-2">
        {ways.map((o, i) => (
          <button
            key={o.id}
            role="tab"
            aria-selected={i === active}
            aria-controls={`way-${o.id}`}
            onClick={() => setActive(i)}
            className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-[15px] font-semibold transition-colors ${
              i === active ? "bg-ink text-bg" : "bg-surface text-ink-2 ring-1 ring-inset ring-line hover:text-ink"
            }`}
          >
            <o.icon size={18} weight={i === active ? "fill" : "regular"} />
            {o.name}
          </button>
        ))}
      </div>

      <div id={`way-${w.id}`} role="tabpanel" className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[20px] bg-sunken">
          <AnimatePresence initial={false}>
            <motion.div
              key={w.id}
              initial={reduce ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image src={w.photo.src} alt={w.photo.alt} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={w.id}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col justify-center"
          >
            <p className="text-[18px] leading-relaxed text-ink">{w.pitch}</p>
            <ol className="mt-8 space-y-5">
              {w.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[14px] font-semibold text-accent-text">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-[16px] text-ink-2">{s}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
