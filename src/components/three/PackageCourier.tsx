"use client";

/* eslint-disable react-hooks/immutability -- three.js scene objects are mutable by design and are updated every frame. */

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { C, PackageBox } from "./parts";
import { heroHandoff, setDocked } from "@/lib/courier";

gsap.registerPlugin(ScrollTrigger);

/*
  The travelling NREX parcel.

  A fixed, click-through, transparent layer with an orthographic camera in
  pixel units. The package's path is a list of stops, each tied to a DOM
  marker ([data-pkg="..."]) and a scroll position. Between stops it flies on
  an arc; at a stop it sits on its marker and follows it, so it stays attached
  even when the marker moves (sticky rail).

  Desktop stops: hero -> status rail (5) -> shipping label -> quote form -> Get a price
  Mobile stops:  hero -> step icons (5)
*/

type Point = { x: number; y: number };
type Stop = { id: string; arrive: number; leave: number; point: () => Point | null };

const docY = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
const visible = (el: Element | null): el is HTMLElement =>
  !!el && (el as HTMLElement).offsetParent !== null && el.getBoundingClientRect().width > 0;
const topOf = (el: HTMLElement, dx = 0, dy = 0) => () => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2 + dx, y: r.top + dy };
};
const all = (sel: string) => Array.from(document.querySelectorAll<HTMLElement>(sel)).filter(visible);

function buildRoute(): Stop[] {
  const heroST = ScrollTrigger.getById("hero-pin");
  if (!heroST) return [];
  const vh = window.innerHeight;
  const raw: { id: string; at: number; point: () => Point | null }[] = [];
  const push = (id: string, at: number, point: () => Point | null) => raw.push({ id, at, point });

  push("hero", heroST.end, () => (heroHandoff.ready ? { x: heroHandoff.x, y: heroHandoff.y } : null));

  if (window.matchMedia("(min-width: 1024px)").matches) {
    const nodes = all("[data-pkg^='rail-']");
    const steps = all("[data-step]");
    nodes.forEach((n, i) => {
      if (steps[i]) push(`rail-${i}`, docY(steps[i]) - 0.55 * vh + 60, topOf(n, 0, -4));
    });

    const label = document.querySelector<HTMLElement>("[data-pkg='label']");
    if (visible(label)) push("label", docY(label) + label.offsetHeight / 2 - 0.5 * vh, topOf(label, label.offsetWidth * 0.3, -6));

    const quote = document.querySelector<HTMLElement>("[data-pkg='quote']");
    if (visible(quote)) push("quote", docY(quote) - 0.35 * vh, topOf(quote, quote.offsetWidth / 2 - 40, -4));

    const signup = document.querySelector<HTMLElement>("[data-pkg='signup']");
    if (visible(signup)) push("signup", docY(signup) - 0.6 * vh, topOf(signup, signup.offsetWidth / 2 - 24, -4));
  } else {
    all("[data-pkg^='step-']").forEach((icon, i) => push(`step-${i}`, docY(icon) - 0.5 * vh, topOf(icon, 0, -4)));
  }

  // Keep stops strictly ordered, then give each one a dwell proportional to the gap after it.
  const stops: Stop[] = [];
  raw.forEach((r, i) => {
    const prev = stops[i - 1];
    const at = prev ? Math.max(r.at, prev.leave + 60) : r.at;
    stops.push({ id: r.id, point: r.point, arrive: at, leave: at });
  });
  for (let i = 0; i < stops.length - 1; i++) {
    if (i === 0) continue; // hand-off from the hero is immediate
    const gap = stops[i + 1].arrive - stops[i].arrive;
    stops[i].leave = stops[i].arrive + Math.min(gap * 0.4, 0.3 * vh);
  }
  if (stops.length) stops[stops.length - 1].leave = Number.POSITIVE_INFINITY;
  return stops;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const TRAIL = 6;
const SIZE = 34;

function Courier({ route }: { route: React.MutableRefObject<Stop[]> }) {
  const { size } = useThree();
  const pkg = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const ghosts = useRef<(THREE.Mesh | null)[]>([]);
  const state = useRef({
    docked: "",
    land: 0,
    ringT: 1,
    ringAt: { x: 0, y: 0 },
    spin: 0,
    history: Array.from({ length: TRAIL * 3 }, () => ({ x: 0, y: 0 })),
    last: { x: 0, y: 0 },
  });
  const ghostMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: C.signal, transparent: true, opacity: 0.2, depthWrite: false }),
    [],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const st = state.current;
    const stops = route.current;
    const g = pkg.current;
    if (!g) return;
    const s = window.scrollY;

    let pos: Point | null = null;
    let px = SIZE;
    let travel = 0;
    let docked = "";

    if (stops.length && s >= stops[0].arrive - 1) {
      let i = 0;
      while (i < stops.length - 1 && s >= stops[i + 1].arrive) i++;
      const cur = stops[i];
      if (s <= cur.leave || i === stops.length - 1) {
        pos = cur.point();
        docked = cur.id;
        if (cur.id === "hero") px = heroHandoff.size;
      } else {
        const next = stops[i + 1];
        const raw = (s - cur.leave) / Math.max(1, next.arrive - cur.leave);
        const t = easeInOut(gsap.utils.clamp(0, 1, raw));
        const a = cur.point();
        const b = next.point();
        if (a && b) {
          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          pos = {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t - Math.sin(Math.PI * t) * Math.min(180, dist * 0.35),
          };
          travel = Math.sin(Math.PI * t);
          if (cur.id === "hero") px = THREE.MathUtils.lerp(heroHandoff.size, SIZE, t);
        } else pos = b ?? a;
      }
    }

    if (docked !== st.docked) {
      if (docked && docked !== "hero" && pos) {
        st.land = 1;
        st.ringT = 0;
        st.ringAt = { ...pos };
      }
      st.docked = docked;
      setDocked(docked === "hero" ? "" : docked);
    }

    g.visible = !!pos;
    if (!pos) {
      ghosts.current.forEach((m) => m && (m.visible = false));
      if (ring.current) ring.current.visible = false;
      return;
    }

    const wx = pos.x - size.width / 2;
    const wy = size.height / 2 - pos.y + px * 0.39; // sit the package on top of its marker
    st.spin += dt * (0.4 + travel * 7);
    st.land = Math.max(0, st.land - dt * 3.2);
    const squash = 1 - Math.sin(st.land * Math.PI) * 0.22;
    g.position.set(wx, wy, 0);
    g.scale.set(px * (2 - squash), px * squash, px * (2 - squash));
    g.rotation.set(0.42 + travel * 0.5, -0.7 + st.spin, travel * 0.25);

    // Motion trail: only while it is actually moving.
    st.history.unshift({ x: wx, y: wy });
    st.history.pop();
    const speed = Math.hypot(wx - st.last.x, wy - st.last.y) / Math.max(dt, 1e-3);
    st.last = { x: wx, y: wy };
    ghosts.current.forEach((m, k) => {
      if (!m) return;
      const h = st.history[(k + 1) * 3 - 1];
      m.visible = speed > 120;
      m.position.set(h.x, h.y, -10 - k);
      const sc = px * 0.7 * (1 - k / TRAIL);
      m.scale.set(sc, sc * 0.78, sc);
      m.rotation.copy(g.rotation);
    });
    ghostMat.opacity = THREE.MathUtils.clamp((speed - 120) / 900, 0, 0.22);

    // Dock pulse ring.
    if (ring.current) {
      st.ringT = Math.min(1, st.ringT + dt * 1.6);
      ring.current.visible = st.ringT < 1;
      const rs = SIZE * (0.8 + st.ringT * 2.2);
      ring.current.scale.set(rs, rs, rs);
      ring.current.position.set(st.ringAt.x - size.width / 2, size.height / 2 - st.ringAt.y, -20);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = (1 - st.ringT) * 0.6;
    }
  });

  return (
    <>
      <PackageBox ref={pkg} />
      {Array.from({ length: TRAIL }).map((_, k) => (
        <mesh key={k} ref={(m) => void (ghosts.current[k] = m)} material={ghostMat} visible={false}>
          <boxGeometry args={[1, 0.78, 0.9]} />
        </mesh>
      ))}
      <mesh ref={ring} visible={false}>
        <ringGeometry args={[0.46, 0.5, 48]} />
        <meshBasicMaterial color={C.signal} transparent opacity={0} depthWrite={false} />
      </mesh>
    </>
  );
}

export default function PackageCourier() {
  const route = useRef<Stop[]>([]);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const rebuild = () => {
      route.current = buildRoute();
    };
    ScrollTrigger.addEventListener("refresh", rebuild);
    const raf = requestAnimationFrame(rebuild);

    // Only render while the package is out of the container.
    let on = false;
    const check = () => {
      const first = route.current[0];
      const next = !!first && window.scrollY >= first.arrive - 2;
      if (next !== on) {
        on = next;
        setActive(next);
      }
    };
    gsap.ticker.add(check);
    return () => {
      cancelAnimationFrame(raf);
      ScrollTrigger.removeEventListener("refresh", rebuild);
      gsap.ticker.remove(check);
      setDocked("");
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: "var(--z-courier)", visibility: active ? "visible" : "hidden" }}
    >
      <Canvas
        frameloop={active ? "always" : "never"}
        orthographic
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 600], zoom: 1, near: 1, far: 2000 }}
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[300, 600, 700]} intensity={2.2} />
        <directionalLight position={[-400, -100, 300]} intensity={0.6} color="#86e0a8" />
        <Courier route={route} />
      </Canvas>
    </div>
  );
}
