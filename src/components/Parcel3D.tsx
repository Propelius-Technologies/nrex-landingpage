"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useAnimationFrame, useReducedMotion } from "motion/react";

/**
 * A CSS-3D NREX parcel: kraft box, green tape over the top and down the
 * front, and a shipping label on the side. It sways on its own and tilts
 * toward the pointer. Pure CSS transforms, so it stays crisp and costs
 * no WebGL.
 */
const W = 250;
const H = 180;
const D = 210;

function Face({
  w,
  h,
  transform,
  shade = 0,
  children,
}: {
  w: number;
  h: number;
  transform: string;
  shade?: number;
  children?: React.ReactNode;
}) {
  return (
    <div
      className="kraft absolute overflow-hidden"
      style={{
        width: w,
        height: h,
        left: (W - w) / 2,
        top: (H - h) / 2,
        transform,
        borderRadius: 4,
        boxShadow: "inset 0 0 0 1px rgba(90,60,20,0.18)",
      }}
    >
      {children}
      {shade !== 0 && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: shade > 0 ? `rgba(255,255,255,${shade})` : `rgba(40,25,5,${-shade})` }}
        />
      )}
    </div>
  );
}

function TapeStrip({ vertical = true, text = true }: { vertical?: boolean; text?: boolean }) {
  return (
    <div
      className="tape absolute flex items-center justify-center overflow-hidden"
      style={
        vertical
          ? { left: "50%", top: 0, bottom: 0, width: 58, transform: "translateX(-50%)" }
          : { top: "50%", left: 0, right: 0, height: 58, transform: "translateY(-50%)" }
      }
    >
      {text && (
        <span
          className="font-display whitespace-nowrap text-[13px] font-extrabold uppercase tracking-[0.2em] text-white/90"
          style={vertical ? { writingMode: "vertical-rl", transform: "rotate(180deg)" } : undefined}
        >
          NREX · NREX · NREX
        </span>
      )}
    </div>
  );
}

function Label() {
  const bars = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 2, 1];
  return (
    <div className="absolute left-[18px] top-[22px] w-[150px] rounded-[3px] bg-paper-50 p-2.5 shadow-[0_1px_0_rgba(0,0,0,0.1)]">
      <div className="flex items-center justify-between">
        <span className="font-display text-[11px] font-extrabold text-forest-900">
          NRE<span className="text-brand-600">X</span>
        </span>
        <span className="rounded-sm bg-forest-900 px-1 font-mono text-[8px] font-bold text-volt-400">NEXT DAY</span>
      </div>
      <div className="mt-1.5 font-mono text-[7px] leading-tight text-ink-700">
        TO: A. PATEL
        <br />
        14 HIGH STREET, LEEDS
        <br />
        LS1 4AP
      </div>
      <div className="mt-1.5 flex h-[22px] items-stretch gap-[1.5px]">
        {bars.map((b, i) => (
          <span key={i} className="bg-ink-900" style={{ width: b }} />
        ))}
      </div>
      <div className="mt-1 font-mono text-[7px] tracking-wider text-ink-500">NRX 4821 0093 GB</div>
    </div>
  );
}

export function Parcel3D({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sway = useMotionValue(0);
  const rx = useSpring(useMotionValue(-20), { stiffness: 80, damping: 18 });
  const ry = useSpring(useMotionValue(-34), { stiffness: 80, damping: 18 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py]);

  useAnimationFrame((t) => {
    if (reduce) return;
    sway.set(Math.sin(t / 1800) * 7);
    ry.set(-34 + px.get() * 40 + sway.get());
    rx.set(-20 - py.get() * 22 + Math.cos(t / 2300) * 2);
  });

  return (
    <div ref={wrap} className={`scene relative flex items-center justify-center ${className}`}>
      {/* contact shadow */}
      <div className="absolute bottom-[6%] h-10 w-[300px] rounded-[50%] bg-black/50 blur-2xl" />
      <motion.div className="floaty preserve relative" style={{ width: W, height: H }}>
        <motion.div className="preserve absolute inset-0" style={{ rotateX: rx, rotateY: ry }}>
          {/* front */}
          <Face w={W} h={H} transform={`translateZ(${D / 2}px)`} shade={0.04}>
            <TapeStrip />
          </Face>
          {/* back */}
          <Face w={W} h={H} transform={`rotateY(180deg) translateZ(${D / 2}px)`} shade={-0.2}>
            <TapeStrip />
          </Face>
          {/* right */}
          <Face w={D} h={H} transform={`rotateY(90deg) translateZ(${W / 2}px)`} shade={-0.12}>
            <Label />
          </Face>
          {/* left */}
          <Face w={D} h={H} transform={`rotateY(-90deg) translateZ(${W / 2}px)`} shade={-0.1}>
            <div className="absolute bottom-4 left-4 font-mono text-[9px] font-bold uppercase tracking-widest text-[#7a5a2a]/70">
              This way up ↑↑
            </div>
          </Face>
          {/* top: flap seam + tape across */}
          <Face w={W} h={D} transform={`rotateX(90deg) translateZ(${H / 2}px)`} shade={0.14}>
            <div className="absolute inset-y-0 left-1/2 w-px bg-[#7a5a2a]/40" />
            <TapeStrip />
          </Face>
          {/* bottom */}
          <Face w={W} h={D} transform={`rotateX(-90deg) translateZ(${H / 2}px)`} shade={-0.35} />
        </motion.div>
      </motion.div>
    </div>
  );
}
