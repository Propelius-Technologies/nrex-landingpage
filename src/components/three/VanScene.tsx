"use client";

/* eslint-disable react-hooks/immutability -- three.js textures and scene objects are mutable by design and are updated every frame. */

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { C, PackageBox, StudioLights, Wheel } from "./parts";
import { heroHandoff } from "@/lib/courier";

/*
  Procedural NREX box van. Ground at y = 0, front (cab) at -X, rear doors at +X.

  The hero is pinned for 1.5 screens; `progress` is that pin's 0..1.
    on load    the van drives in from the right and stops
    0.00-0.50  the van turns its rear toward the camera
    0.20-0.55  rear doors swing open, the load bay lights up
    0.45-0.78  camera moves up to the opening, the parcels become readable
    0.80-1.00  one NREX parcel slides out of the door onto the road
  At 1.0 the page-level courier takes the parcel over at the same screen point.
*/

type SceneProps = {
  progress: MutableRefObject<number>;
  reduced: boolean;
};

/** Load bay footprint. */
const BX0 = -1.0;
const BX1 = 2.6;
const BL = BX1 - BX0;
const BCX = (BX0 + BX1) / 2;
const Y0 = 0.55;
const H = 1.6;
const W = 1.5;

const smooth = (v: number, a: number, b: number) => THREE.MathUtils.smoothstep(v, a, b);

function useDecalTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 2048;
    canvas.height = 768;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, []);

  useEffect(() => {
    const draw = () => {
      const canvas = texture.image as HTMLCanvasElement;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const family =
        getComputedStyle(document.documentElement).getPropertyValue("--font-archivo").trim() || "sans-serif";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Wordmark
      ctx.textBaseline = "alphabetic";
      ctx.font = `800 330px ${family}`;
      ctx.fillStyle = "#0b0f0d";
      ctx.fillText("NRE", 70, 390);
      const nre = ctx.measureText("NRE").width;
      ctx.fillStyle = C.signal;
      ctx.fillText("X", 70 + nre, 390);
      // Green band with the line
      ctx.fillStyle = C.signal;
      ctx.fillRect(0, 470, 2048, 110);
      ctx.fillStyle = "#07210f";
      ctx.font = `700 62px ${family}`;
      ctx.fillText("W E   D E L I V E R   T R U S T", 78, 548);
      ctx.fillStyle = "rgba(11,15,13,0.7)";
      ctx.font = `600 64px ${family}`;
      const url = "nrex.uk";
      ctx.fillText(url, 2048 - 80 - ctx.measureText(url).width, 690);
      texture.needsUpdate = true;
    };
    draw();
    document.fonts?.ready.then(draw);
  }, [texture]);

  return texture;
}

function useLaneTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 16;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "rgba(170,180,174,0.55)";
    ctx.fillRect(0, 4, 150, 8);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.repeat.set(10, 1);
    return tex;
  }, []);
}

/** Cab with a raked windscreen, extruded from its side profile. */
function Cab() {
  const { body, side } = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-2.42, 0.42);
    s.lineTo(-2.42, 1.02);
    s.lineTo(-2.06, 1.68);
    s.lineTo(BX0, 1.72);
    s.lineTo(BX0, 0.42);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: W - 0.04, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
    g.translate(0, 0, -(W - 0.04) / 2);

    const win = new THREE.Shape();
    win.moveTo(-2.02, 1.08);
    win.lineTo(-1.8, 1.58);
    win.lineTo(-1.14, 1.6);
    win.lineTo(-1.14, 1.08);
    win.closePath();
    return { body: g, side: new THREE.ShapeGeometry(win) };
  }, []);

  // Windscreen sits on the raked face: from (-2.42, 1.02) to (-2.06, 1.68).
  const rake = Math.atan2(1.68 - 1.02, -2.06 - -2.42);
  const len = Math.hypot(0.36, 0.66);

  return (
    <group>
      <mesh geometry={body} castShadow receiveShadow>
        <meshStandardMaterial color={C.body} metalness={0.35} roughness={0.38} />
      </mesh>
      <mesh position={[(-2.42 + -2.06) / 2 - 0.035, (1.02 + 1.68) / 2, 0]} rotation={[0, 0, rake - Math.PI / 2]}>
        <boxGeometry args={[0.02, len - 0.08, W - 0.2]} />
        <meshStandardMaterial color={C.glass} metalness={0.9} roughness={0.08} />
      </mesh>
      {[1, -1].map((s) => (
        <mesh key={s} geometry={side} position={[0, 0, s * (W / 2 + 0.012)]} rotation={[0, s === 1 ? 0 : Math.PI, 0]} scale={[s === 1 ? 1 : -1, 1, 1]}>
          <meshStandardMaterial color={C.glass} metalness={0.9} roughness={0.08} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {/* Grille, bumper, headlights */}
      <mesh position={[-2.46, 0.72, 0]}>
        <boxGeometry args={[0.03, 0.22, W - 0.5]} />
        <meshStandardMaterial color={C.frame} metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[-2.47, 0.47, 0]} castShadow>
        <boxGeometry args={[0.08, 0.14, W + 0.04]} />
        <meshStandardMaterial color="#1a211d" metalness={0.3} roughness={0.7} />
      </mesh>
      {[0.56, -0.56].map((z) => (
        <mesh key={z} position={[-2.455, 0.9, z]}>
          <boxGeometry args={[0.03, 0.1, 0.24]} />
          <meshStandardMaterial color="#f3f6f4" emissive="#f3f6f4" emissiveIntensity={1.6} />
        </mesh>
      ))}
      {/* Mirrors */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[-1.98, 1.32, s * (W / 2 + 0.12)]}>
          <boxGeometry args={[0.06, 0.2, 0.08]} />
          <meshStandardMaterial color={C.frame} roughness={0.6} />
        </mesh>
      ))}
      {/* Stripe that carries the green band forward onto the cab */}
      {[1, -1].map((s) => (
        <mesh key={`st${s}`} position={[-1.7, 0.86, s * (W / 2 + 0.008)]}>
          <boxGeometry args={[1.42, 0.1, 0.004]} />
          <meshStandardMaterial color={C.signal} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function Door({ hinge, open }: { hinge: 1 | -1; open: MutableRefObject<number> }) {
  const pivot = useRef<THREE.Group>(null);
  useFrame(() => {
    if (pivot.current) pivot.current.rotation.y = -hinge * open.current * 1.95;
  });
  const dw = W / 2 - 0.02;
  return (
    <group position={[BX1, 0, hinge * (W / 2)]}>
      <group ref={pivot}>
        <group position={[0.02, 0, -hinge * (dw / 2)]}>
          <mesh position={[0, Y0 + H / 2, 0]} castShadow>
            <boxGeometry args={[0.04, H - 0.06, dw]} />
            <meshStandardMaterial color={C.body} metalness={0.35} roughness={0.4} />
          </mesh>
          <mesh position={[0.022, Y0 + H / 2, -hinge * (dw / 2 - 0.08)]}>
            <boxGeometry args={[0.02, 0.5, 0.04]} />
            <meshStandardMaterial color={C.steel} metalness={0.9} roughness={0.3} />
          </mesh>
          <mesh position={[0.022, Y0 + 0.32, 0]}>
            <boxGeometry args={[0.006, 0.06, dw - 0.06]} />
            <meshStandardMaterial color={C.signal} roughness={0.5} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/** Shelved parcels in the load bay: kraft cartons, each with a green tape band. */
function Load() {
  const boxes = useMemo(() => {
    const out: { p: [number, number, number]; s: [number, number, number] }[] = [];
    const sizes: [number, number, number][] = [
      [0.42, 0.3, 0.38],
      [0.34, 0.24, 0.3],
      [0.5, 0.36, 0.44],
      [0.3, 0.22, 0.28],
    ];
    let k = 0;
    for (const z of [0.4, -0.4]) {
      for (let x = BX1 - 0.75; x > BX0 + 0.2; x -= 0.52) {
        let y = Y0;
        for (let row = 0; row < 3; row++) {
          const s = sizes[k++ % sizes.length];
          if (y + s[1] > Y0 + H - 0.12) break;
          out.push({ p: [x + ((k % 3) - 1) * 0.03, y + s[1] / 2, z + ((k % 2) - 0.5) * 0.05], s });
          y += s[1] + 0.01;
        }
      }
    }
    return out;
  }, []);
  return (
    <group>
      {boxes.map((b, i) => (
        <group key={i} position={b.p}>
          <mesh castShadow>
            <boxGeometry args={b.s} />
            <meshStandardMaterial color={i % 3 === 0 ? C.cartonDark : C.carton} roughness={0.88} />
          </mesh>
          <mesh position={[0, b.s[1] / 2 + 0.002, 0]}>
            <boxGeometry args={[0.08, 0.004, b.s[2]]} />
            <meshStandardMaterial color={C.signal} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Van({ progress, reduced }: SceneProps) {
  const root = useRef<THREE.Group>(null);
  const van = useRef<THREE.Group>(null);
  const pkg = useRef<THREE.Group>(null);
  const open = useRef(0);
  const spin = useRef(0);
  const arrival = useRef(reduced ? 1 : 0);
  const interior = useRef<THREE.PointLight>(null);
  const fill = useRef<THREE.PointLight>(null);
  const decal = useDecalTexture();
  const lane = useLaneTexture();
  const { camera, gl } = useThree();
  const tmp = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3() }), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const p = reduced ? 0 : progress.current;

    // Arrival: drives in forwards from the right, easing to a stop.
    let velocity = 0;
    if (arrival.current < 1) {
      const prev = arrival.current;
      arrival.current = Math.min(1, arrival.current + dt / 2.4);
      const ease = (t: number) => 1 - Math.pow(1 - t, 3);
      velocity = ((ease(arrival.current) - ease(prev)) * 11) / dt;
    }
    if (van.current) van.current.position.x = Math.pow(1 - arrival.current, 3) * 11;
    spin.current += (velocity * dt) / 0.3;
    lane.offset.x += (velocity * dt) / 6;

    open.current = THREE.MathUtils.damp(open.current, smooth(p, 0.2, 0.55), 7, dt);
    const lit = open.current * 2.4 + smooth(p, 0.45, 0.78) * 3.2;
    if (interior.current) interior.current.intensity = lit;
    if (fill.current) fill.current.intensity = open.current * 1.2;

    // The parcel slides out of the doorway and drops to the road.
    if (pkg.current) {
      const out = smooth(p, 0.8, 1);
      pkg.current.position.set(BX1 - 0.2 + out * 1.5, Y0 + 0.17 + Math.sin(out * Math.PI) * 0.35 - out * 0.55, 0);
      pkg.current.rotation.y = out * 0.6;
      pkg.current.visible = reduced || p < 0.995;

      // Publish its screen position and size for the page courier.
      pkg.current.getWorldPosition(tmp.a);
      tmp.b.copy(tmp.a);
      tmp.b.y += 0.42;
      tmp.a.project(camera);
      tmp.b.project(camera);
      const r = gl.domElement.getBoundingClientRect();
      heroHandoff.x = r.left + ((tmp.a.x + 1) / 2) * r.width;
      heroHandoff.y = r.top + ((1 - tmp.a.y) / 2) * r.height;
      heroHandoff.size = Math.max(16, Math.abs(tmp.a.y - tmp.b.y) * 0.5 * r.height);
      heroHandoff.ready = true;
    }

    if (!root.current) return;
    const px = reduced ? 0 : state.pointer.x * (1 - smooth(p, 0.4, 0.7));
    const py = reduced ? 0 : state.pointer.y * (1 - smooth(p, 0.4, 0.7));
    const targetY = 0.12 + px * 0.14 - smooth(p, 0.02, 0.5) * 0.95;
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, targetY, 4, dt);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, py * -0.035, 3.2, dt);
  });

  return (
    <group ref={root}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 1.25]}>
        <planeGeometry args={[34, 0.05]} />
        <meshBasicMaterial map={lane} transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, -1.35]}>
        <planeGeometry args={[34, 0.025]} />
        <meshBasicMaterial color="#2a352f" />
      </mesh>

      <group ref={van}>
        {/* Load bay shell */}
        {[1, -1].map((s) => (
          <mesh key={s} position={[BCX, Y0 + H / 2, s * (W / 2)]} castShadow receiveShadow>
            <boxGeometry args={[BL, H, 0.03]} />
            <meshStandardMaterial color={C.body} metalness={0.35} roughness={0.38} />
          </mesh>
        ))}
        <mesh position={[BCX - 0.36, Y0 + H + 0.02, 0]} castShadow>
          <boxGeometry args={[BL + 0.72, 0.05, W + 0.02]} />
          <meshStandardMaterial color={C.body} metalness={0.35} roughness={0.4} />
        </mesh>
        {/* Luton peak over the cab */}
        <mesh position={[BX0 - 0.36, Y0 + H - 0.2, 0]} castShadow>
          <boxGeometry args={[0.72, 0.42, W]} />
          <meshStandardMaterial color={C.body} metalness={0.35} roughness={0.4} />
        </mesh>
        <mesh position={[BCX, Y0 + 0.02, 0]}>
          <boxGeometry args={[BL, 0.04, W]} />
          <meshStandardMaterial color="#3a3026" roughness={0.85} />
        </mesh>
        <mesh position={[BX0 + 0.02, Y0 + H / 2, 0]}>
          <boxGeometry args={[0.04, H, W]} />
          <meshStandardMaterial color={C.body} metalness={0.35} roughness={0.4} />
        </mesh>
        {/* Interior lining, lighter so the lit load reads */}
        <mesh position={[BCX, Y0 + H / 2, 0]}>
          <boxGeometry args={[BL - 0.06, H - 0.06, W - 0.06]} />
          <meshStandardMaterial color="#3a4640" side={THREE.BackSide} roughness={0.7} metalness={0.2} />
        </mesh>
        {/* Rear frame */}
        {[1, -1].map((s) => (
          <mesh key={`rf${s}`} position={[BX1 - 0.02, Y0 + H / 2, s * (W / 2 - 0.01)]} castShadow>
            <boxGeometry args={[0.07, H + 0.04, 0.07]} />
            <meshStandardMaterial color={C.bodyDark} metalness={0.4} roughness={0.45} />
          </mesh>
        ))}
        <mesh position={[BX1 - 0.02, Y0 + H, 0]}>
          <boxGeometry args={[0.07, 0.08, W]} />
          <meshStandardMaterial color={C.bodyDark} metalness={0.4} roughness={0.45} />
        </mesh>
        {[W / 2 - 0.01, -(W / 2 - 0.01)].map((z) => (
          <mesh key={`tl${z}`} position={[BX1 + 0.02, Y0 + 0.22, z]}>
            <boxGeometry args={[0.02, 0.26, 0.06]} />
            <meshStandardMaterial color="#ff3b2f" emissive="#ff3b2f" emissiveIntensity={2.2} />
          </mesh>
        ))}

        <Load />
        <pointLight ref={interior} position={[BX1 - 0.3, Y0 + H - 0.2, 0]} color="#e9fff1" intensity={0} distance={4.5} decay={1.4} />
        <pointLight ref={fill} position={[BX1 - 1.4, Y0 + H - 0.3, 0]} color={C.signal} intensity={0} distance={3} decay={1.6} />

        <PackageBox ref={pkg} size={0.42} />

        <Door hinge={1} open={open} />
        <Door hinge={-1} open={open} />

        <mesh position={[BCX - 0.05, Y0 + H * 0.5, W / 2 + 0.018]}>
          <planeGeometry args={[BL - 0.4, (BL - 0.4) * (768 / 2048)]} />
          <meshStandardMaterial map={decal} transparent roughness={0.6} metalness={0.1} polygonOffset polygonOffsetFactor={-1} />
        </mesh>

        <Cab />

        {/* Chassis and wheels */}
        <mesh position={[0.05, 0.42, 0]}>
          <boxGeometry args={[4.9, 0.2, W - 0.3]} />
          <meshStandardMaterial color={C.frame} metalness={0.5} roughness={0.6} />
        </mesh>
        <mesh position={[BX1 - 0.05, 0.36, 0]}>
          <boxGeometry args={[0.1, 0.1, W]} />
          <meshStandardMaterial color="#1a211d" roughness={0.7} />
        </mesh>
        {[-1.75, 1.7].map((x) =>
          [W / 2 - 0.08, -(W / 2 - 0.08)].map((z) => <Wheel key={`${x}${z}`} position={[x, 0.3, z]} spin={spin} />),
        )}
      </group>
    </group>
  );
}

/**
 * Camera framing. Wide canvases start on a three-quarter view; narrow ones
 * pull back so the whole van fits. As the pin progresses the camera dollies
 * up to the open doors. Aimed every frame because R3F re-aims the default
 * camera at the origin after mount.
 */
function CameraRig({ progress, reduced }: SceneProps) {
  const { size } = useThree();
  const v = useMemo(
    () => ({ from: new THREE.Vector3(), to: new THREE.Vector3(), tFrom: new THREE.Vector3(), tTo: new THREE.Vector3(), t: new THREE.Vector3() }),
    [],
  );
  const aspect = size.width / Math.max(1, size.height);
  const wide = size.width >= 700;
  const k = wide ? 1 : THREE.MathUtils.clamp(1.05 / aspect, 0.9, 1.9);
  useFrame(({ camera }) => {
    const p = reduced ? 0 : progress.current;
    const d = smooth(p, 0.45, 0.8);
    v.from.set((wide ? 9.4 : 8.2) * k, (wide ? 3.9 : 3.6) * k, (wide ? 12.1 : 10.6) * k);
    v.tFrom.set(wide ? -1.45 : 0.2, wide ? 1.2 : 0.9, 0);
    // Rear door centre after the van's ~-0.83 rad turn sits near (1.6, 1.35, 1.95).
    v.to.set(wide ? 5.6 : 6.6, 2.6, wide ? 7.0 : 8.4);
    v.tTo.set(wide ? 1.25 : 1.5, 1.15, 1.6);
    camera.position.lerpVectors(v.from, v.to, d);
    v.t.lerpVectors(v.tFrom, v.tTo, d);
    camera.lookAt(v.t);
  });
  return null;
}

export default function VanScene({ progress, reduced, active }: SceneProps & { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      shadows={{ type: THREE.PCFShadowMap }}
      camera={{ position: [8.2, 3.6, 10.6], fov: 30, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <CameraRig progress={progress} reduced={reduced} />
      <fog attach="fog" args={["#070a09", 13, 30]} />
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[-6, 3, -4]} intensity={1} color="#86e0a8" />
      <StudioLights />
      <Van progress={progress} reduced={reduced} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <shadowMaterial transparent opacity={0.38} />
      </mesh>
    </Canvas>
  );
}
