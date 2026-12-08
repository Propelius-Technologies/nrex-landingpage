"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Tag, Storefront, Path, Clock, Camera, type Icon } from "@phosphor-icons/react";
import { steps } from "@/content/nrex";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const icons: Icon[] = [Tag, Storefront, Path, Clock, Camera];

/**
 * Sticky status rail. The left rail is the parcel's own tracking: a line that fills as
 * you read, with one node per step lighting up when its copy is in view.
 */
export function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const blocks = gsap.utils.toArray<HTMLElement>("[data-step]");
      blocks.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-rail-fill]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-steps]", start: "top 55%", end: "bottom 55%", scrub: 0.6 },
          },
        );
        blocks.forEach((el) => {
          gsap.from(el.querySelectorAll("[data-reveal]"), {
            y: 36,
            opacity: 0,
            filter: "blur(6px)",
            duration: 1,
            ease: "expo.out",
            stagger: 0.07,
            scrollTrigger: { trigger: el, start: "top 78%" },
          });
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-rail-fill]", { scaleY: 1 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="how" className="relative scroll-mt-24 pb-28 pt-16 sm:pb-36 sm:pt-20" aria-labelledby="how-title">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <h2
          id="how-title"
          className="font-wide max-w-[16ch] text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-steel-50 sm:text-6xl"
        >
          From your hands to their door.
        </h2>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-steel-400">
          Every NREX parcel moves through the same five steps, and you see each one as it happens.
        </p>

        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Sticky rail (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(50vh-240px)]">
              <p className="mb-8 text-sm text-steel-500">Parcel status</p>
              <div className="relative">
                <div className="absolute left-7 top-7 bottom-7 w-px -translate-x-1/2 bg-steel-200/10" />
                <div
                  data-rail-fill
                  className="absolute left-7 top-7 bottom-7 w-px -translate-x-1/2 origin-top bg-gradient-to-b from-signal-500 to-signal-300"
                />
                <ol className="relative flex h-[420px] flex-col justify-between">
                  {steps.map((s, i) => {
                    const I = icons[i];
                    const on = i <= active;
                    const current = i === active;
                    return (
                      <li key={s.verb} className="flex items-center gap-6" aria-current={current ? "step" : undefined}>
                        <span
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ring-1 ring-inset transition-all duration-700 ease-[var(--ease-heavy)] ${
                            current
                              ? "scale-110 bg-signal-500 text-ink-950 ring-signal-300/40"
                              : on
                                ? "bg-ink-800 text-signal-300 ring-signal-500/30"
                                : "bg-ink-900 text-steel-500 ring-steel-200/10"
                          }`}
                          aria-hidden
                          data-pkg={`rail-${i}`}
                        >
                          <I size={22} weight={current ? "bold" : "regular"} />
                        </span>
                        <span
                          className={`font-semiwide text-2xl font-bold tracking-[-0.02em] transition-[color,transform] duration-700 ease-[var(--ease-heavy)] ${
                            current ? "translate-x-1 text-steel-50" : on ? "text-steel-400" : "text-steel-600"
                          }`}
                        >
                          {s.status}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>

          {/* Steps */}
          <ol data-steps className="flex flex-col lg:col-span-6 lg:col-start-7">
            {steps.map((s, i) => {
              const I = icons[i];
              return (
                <li
                  key={s.verb}
                  data-step
                  className="flex min-h-[auto] flex-col justify-center border-t border-steel-200/[0.07] py-12 first:border-t-0 first:pt-0 lg:min-h-[52vh] lg:border-t-0 lg:py-0"
                >
                  <span data-reveal data-pkg={`step-${i}`} className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-ink-800 text-signal-300 lg:hidden">
                    <I size={20} />
                  </span>
                  <h3
                    data-reveal
                    className="font-semiwide text-2xl font-bold tracking-[-0.02em] text-steel-50 sm:text-3xl lg:text-[2rem]"
                  >
                    {s.verb}
                  </h3>
                  <p data-reveal className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-steel-300">
                    {s.body}
                  </p>
                  <ul data-reveal className="mt-8 flex flex-wrap gap-2">
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="rounded-full bg-white/[0.035] px-4 py-2 text-sm text-steel-200 ring-1 ring-inset ring-steel-200/[0.08]"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
