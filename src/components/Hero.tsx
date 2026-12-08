"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle, Camera, MapPinLine, ShieldCheck } from "@phosphor-icons/react";
import { Parcel3D } from "@/components/Parcel3D";
import { QuoteWidget } from "@/components/QuoteWidget";
import { useMode } from "@/lib/mode";

const copy = {
  individual: {
    eyebrow: "Free live tracking on every parcel",
    line1: "Send a parcel",
    line2: "from £2.53.",
    sub: "Drop it at one of 2,800+ lockers and ParcelShops, or have it collected. See every price upfront and book in under two minutes.",
  },
  business: {
    eyebrow: "Bulk rates from the 5th parcel",
    line1: "Ship orders",
    line2: "from £1.85.",
    sub: "Upload a CSV, print every label at once and let your customers track each order live. Reclaim the VAT on every shipment.",
  },
};

function Chip({
  className,
  icon,
  title,
  meta,
  delay,
}: {
  className: string;
  icon: React.ReactNode;
  title: string;
  meta: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute z-10 flex items-center gap-3 rounded-2xl bg-forest-900/80 py-2.5 pl-2.5 pr-4 ring-1 ring-white/10 backdrop-blur-md ${className}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-volt-400 text-forest-950">{icon}</span>
      <span className="leading-tight">
        <span className="block text-[13px] font-semibold text-white">{title}</span>
        <span className="block text-[11px] text-white/55">{meta}</span>
      </span>
    </motion.div>
  );
}

export function Hero() {
  const { mode } = useMode();
  const c = copy[mode];

  return (
    <section id="top" className="relative overflow-hidden bg-forest-900 pb-16 pt-28 text-white md:pb-24 md:pt-36">
      <div className="dots-dark absolute inset-0 opacity-70 [mask-image:radial-gradient(70%_60%_at_60%_30%,black,transparent)]" />
      <div className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-brand-500/25 blur-[120px]" />
      <div className="absolute -bottom-40 left-1/4 h-[400px] w-[600px] rounded-full bg-volt-400/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-[1240px] px-5">
        <div className="grid items-center gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] py-1.5 pl-2 pr-4 text-[13px] font-medium text-white/80 ring-1 ring-inset ring-white/10">
                  <span className="live-dot h-2 w-2 rounded-full bg-volt-400" />
                  {c.eyebrow}
                </span>
                <h1 className="font-display mt-6 text-[clamp(3rem,8vw,6.6rem)] font-extrabold leading-[0.9]">
                  {c.line1}
                  <br />
                  <span className="relative inline-block text-volt-400">
                    {c.line2}
                    <motion.svg
                      viewBox="0 0 300 20"
                      className="absolute -bottom-3 left-0 h-4 w-full text-volt-400/60"
                      preserveAspectRatio="none"
                    >
                      <motion.path
                        d="M3 14 C 60 4, 140 4, 297 10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 0.5, duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
                      />
                    </motion.svg>
                  </span>
                </h1>
                <p className="mt-7 max-w-[54ch] text-[17px] leading-relaxed text-white/70 md:text-[19px]">{c.sub}</p>
              </motion.div>
            </AnimatePresence>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/70">
              {["No hidden fees", "Parcel cover included", "Photo proof on delivery"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle size={18} weight="fill" className="text-volt-400" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden h-[460px] lg:block">
            <Parcel3D className="h-full" />
            <Chip
              className="left-0 top-[14%]"
              icon={<MapPinLine size={18} weight="bold" />}
              title="Out for delivery"
              meta="Leeds LS1 · 14:00–15:00"
              delay={0.6}
            />
            <Chip
              className="bottom-[16%] right-0"
              icon={<Camera size={18} weight="bold" />}
              title="Delivered · photo taken"
              meta="Left in safe place"
              delay={0.85}
            />
            <Chip
              className="right-[4%] top-[2%]"
              icon={<ShieldCheck size={18} weight="bold" />}
              title="Cover included"
              meta="On every parcel"
              delay={1.1}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 lg:mt-4"
        >
          <QuoteWidget />
        </motion.div>
      </div>
    </section>
  );
}
