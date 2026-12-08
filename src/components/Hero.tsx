"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "motion/react";
import { hero } from "@/content/nrex";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const VanScene = dynamic(() => import("@/components/three/VanScene"), {
  ssr: false,
  loading: () => <SceneSkeleton />,
});

function SceneSkeleton() {
  // Shape-matched placeholder: a low slab where the van will sit.
  return (
    <div className="absolute inset-0 flex items-end justify-center pb-[22%]">
      <div className="h-[22%] w-[50%] animate-pulse rounded-md bg-ink-800/70" />
    </div>
  );
}

const proof = [
  ["2,800+", "drop-off points"],
  ["1 hour", "delivery slot"],
  ["Free", "tracking and cover"],
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const sceneWrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const reduced = useReducedMotion() ?? false;
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = sceneWrap.current;
    if (!el) return;
    // Stop rendering the WebGL scene once it is fully off-screen.
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Pin for 1.5 screens. Scroll drives the reveal, so the page never
        // waits on WebGL. On phones the hero is taller than the screen, so
        // pin once the van is in view.
        const tl = gsap.timeline({
          scrollTrigger: {
            id: "hero-pin",
            trigger: root.current,
            start: () => (root.current!.offsetHeight > window.innerHeight + 4 ? "bottom bottom" : "top top"),
            end: "+=150%",
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              progress.current = self.progress;
            },
          },
        });
        tl.to("[data-hero-copy]", { yPercent: -14, opacity: 0, ease: "power1.in", duration: 0.32 }, 0);
        tl.to("[data-hero-scene]", { xPercent: window.innerWidth >= 1024 ? -18 : 0, ease: "power2.inOut", duration: 0.5 }, 0.3);
        tl.to({}, { duration: 0.2 }, 0.8);

        gsap.from("[data-hero-line] > span", {
          yPercent: 110,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.09,
          delay: 0.15,
        });
        gsap.from("[data-hero-fade]", {
          y: 24,
          opacity: 0,
          filter: "blur(8px)",
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          delay: 0.45,
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-[100dvh] flex-col overflow-hidden lg:block"
      aria-labelledby="hero-title"
    >
      {/* Quiet street light behind the van */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 45% at 68% 58%, rgba(134,224,168,0.08), transparent 70%), radial-gradient(40% 30% at 70% 72%, rgba(170,180,174,0.07), transparent 70%)",
        }}
      />

      <div
        data-hero-copy
        className="pointer-events-none relative z-10 mx-auto w-full max-w-[1400px] px-5 pt-32 sm:px-8 lg:px-12 lg:pt-40 [&_a]:pointer-events-auto"
      >
        <div className="max-w-[720px]">
          <p
            data-hero-fade
            className="mb-7 inline-flex items-center gap-2 rounded-full bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-steel-300 ring-1 ring-inset ring-steel-200/10"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-signal-400" aria-hidden />
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="font-wide text-[2.25rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-steel-50 sm:text-6xl lg:text-[3.7rem] xl:text-[4rem]"
          >
            {hero.title.map((line, i) => (
              <span key={line} data-hero-line className="block overflow-hidden pb-[0.06em]">
                <span className={`block ${i === 1 ? "text-steel-300" : ""}`}>{line}</span>
              </span>
            ))}
          </h1>
          <p data-hero-fade className="mt-7 max-w-[46ch] text-lg leading-relaxed text-steel-300">
            {hero.sub}
          </p>
          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="#quote">Get a price</Button>
            <Button href="#how" variant="ghost" icon="down">
              See how it works
            </Button>
          </div>
          <dl data-hero-fade className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {proof.map(([k, v]) => (
              <div key={v}>
                <dt className="sr-only">{v}</dt>
                <dd>
                  <span className="font-semiwide block text-xl font-bold tracking-[-0.02em] text-steel-50">{k}</span>
                  <span className="text-sm text-steel-400">{v}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div
        ref={sceneWrap}
        data-hero-scene
        className="relative mt-6 h-[46vh] min-h-[320px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[66%] lg:[mask-image:linear-gradient(to_right,transparent,black_22%)]"
      >
        <VanScene progress={progress} reduced={reduced} active={active} />
      </div>
      {/* Fade the canvas into the page edge */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
    </section>
  );
}
