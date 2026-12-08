"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Lockers, Storefront, Van } from "@phosphor-icons/react";
import { photos } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";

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

const ease = [0.16, 1, 0.3, 1] as const;

/** Three luggage tags pick a hand-over method; its checklist ticks itself off. */
export function WaysToSend() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const w = ways[active];

  return (
    <section id="ways" className="mx-auto max-w-[1360px] scroll-mt-20 px-5 py-16 md:py-24">
      <SectionHead
        lines={["Three ways", "to hand it over"]}
        aside="Pick whatever fits your day. Every option gets the same price and the same tracking."
      />

      <div role="tablist" aria-label="Ways to send" className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
        {ways.map((o, i) => {
          const on = i === active;
          return (
            <button
              key={o.id}
              role="tab"
              aria-selected={on}
              aria-controls={`way-${o.id}`}
              onClick={() => setActive(i)}
              className={`group relative flex items-center justify-center gap-3 rounded-[10px] px-2 py-4 text-center transition-[background-color,transform] duration-300 sm:justify-start sm:pl-12 sm:pr-4 sm:text-left ${
                on ? "-translate-y-1 bg-carbon text-white shadow-label dark:ring-1 dark:ring-white/20" : "bg-paper text-lnk shadow-label hover:-translate-y-0.5"
              }`}
            >
              {/* Tag eyelet */}
              <span
                aria-hidden
                className={`absolute left-4 top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full ring-2 sm:block ${
                  on ? "bg-bg ring-white/40" : "bg-bg ring-lnk/25"
                }`}
              />
              <o.icon size={26} weight={on ? "fill" : "regular"} className={`hidden shrink-0 sm:block ${on ? "text-[#5fd08f]" : ""}`} />
              <span className="font-label truncate text-[14px] tracking-[-0.03em] sm:text-[clamp(0.95rem,2vw,1.6rem)] sm:tracking-[-0.045em]">{o.name}</span>
            </button>
          );
        })}
      </div>

      <div id={`way-${w.id}`} role="tabpanel" className="relative mt-6 grid lg:grid-cols-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-bg-2 sm:aspect-[16/9] lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:aspect-auto lg:h-[560px]">
          <AnimatePresence initial={false}>
            <motion.div
              key={w.id}
              initial={reduce ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease }}
              className="absolute inset-0"
            >
              <Image src={w.photo.src} alt={w.photo.alt} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Checklist label, stuck over the photo's edge */}
        <div className="relative z-10 -mt-10 px-3 sm:px-8 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-0 lg:flex lg:items-center lg:px-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={w.id}
              initial={reduce ? false : { opacity: 0, y: 24, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease }}
              className="w-full rounded-[10px] bg-paper text-lnk shadow-label"
            >
              <div className="flex items-center justify-between border-b-2 border-lnk px-6 py-3">
                <span className="field text-lnk-2">Drop-off checklist</span>
                <span className="font-label text-[22px]">{w.name}</span>
              </div>
              <div className="p-6 md:p-8">
                <p className="text-[18px] leading-relaxed">{w.pitch}</p>
                <ol className="mt-6 divide-y divide-lnk/10 border-y border-lnk/10">
                  {w.steps.map((s, i) => (
                    <li key={s} className="flex items-center gap-4 py-3.5">
                      <motion.span
                        initial={reduce ? false : { backgroundColor: "rgba(13,16,14,0)", scale: 0.8 }}
                        animate={{ backgroundColor: "#14793f", scale: 1 }}
                        transition={{ delay: 0.35 + i * 0.35, duration: 0.3 }}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] text-white ring-2 ring-inset ring-brand"
                      >
                        <motion.span
                          initial={reduce ? false : { opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.45 + i * 0.35, type: "spring", stiffness: 500, damping: 20 }}
                        >
                          <Check size={14} weight="bold" />
                        </motion.span>
                      </motion.span>
                      <span className="text-[16px]">{s}</span>
                      <span className="field ml-auto text-lnk-2">{String(i + 1).padStart(2, "0")}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
