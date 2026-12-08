"use client";

import { forwardRef, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/** Shared palette for every 3D scene. Graphite and steel, one NREX green. */
export const C = {
  body: "#dfe5e1",
  bodyDark: "#b4bdb7",
  frame: "#0c110e",
  steel: "#8b968f",
  rubber: "#0a0c0b",
  glass: "#0e1512",
  signal: "#22b35e",
  carton: "#c9a77c",
  cartonDark: "#a8865c",
};

export function Wheel({
  position,
  spin,
}: {
  position: [number, number, number];
  spin: MutableRefObject<number>;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.rotation.y = spin.current;
  });
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <group ref={ref}>
        <mesh castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
          <meshStandardMaterial color={C.rubber} roughness={0.92} metalness={0.05} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.18, 0.18, 0.205, 24]} />
          <meshStandardMaterial color={C.steel} metalness={0.85} roughness={0.32} />
        </mesh>
        {Array.from({ length: 5 }).map((_, i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1]}>
              <cylinderGeometry args={[0.016, 0.016, 0.22, 6]} />
              <meshStandardMaterial color={C.frame} metalness={0.6} roughness={0.4} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/**
 * The NREX parcel: a kraft carton with a green tape band and a white label.
 * The same object rides out of the hero van and then travels down the page.
 */
export const PackageBox = forwardRef<THREE.Group, { size?: number }>(function PackageBox({ size = 1 }, ref) {
  return (
    <group ref={ref} scale={size}>
      <mesh castShadow>
        <boxGeometry args={[1, 0.78, 0.9]} />
        <meshStandardMaterial color={C.carton} roughness={0.85} metalness={0.02} />
      </mesh>
      {/* Tape band over the top and down two faces */}
      <mesh position={[0, 0.392, 0]}>
        <boxGeometry args={[0.24, 0.01, 0.905]} />
        <meshStandardMaterial color={C.signal} roughness={0.4} emissive={C.signal} emissiveIntensity={0.3} />
      </mesh>
      {[0.452, -0.452].map((z) => (
        <mesh key={z} position={[0, 0.1, z]}>
          <boxGeometry args={[0.24, 0.6, 0.01]} />
          <meshStandardMaterial color={C.signal} roughness={0.4} emissive={C.signal} emissiveIntensity={0.3} />
        </mesh>
      ))}
      {/* Shipping label */}
      <mesh position={[0.502, 0.05, 0.18]}>
        <boxGeometry args={[0.01, 0.3, 0.34]} />
        <meshStandardMaterial color="#f3f6f4" roughness={0.9} />
      </mesh>
    </group>
  );
});

/** Studio reflections built from light panels, so nothing is fetched from a CDN. */
export function StudioLights({ green = 0.8 }: { green?: number }) {
  return (
    <Environment resolution={128} frames={1}>
      <Lightformer form="rect" intensity={2.2} color="#e7ece9" position={[0, 5, 2]} scale={[12, 2, 1]} rotation-x={Math.PI / 2} />
      <Lightformer form="rect" intensity={1.2} color="#aab4ae" position={[6, 1, 4]} scale={[4, 3, 1]} rotation-y={-Math.PI / 3} />
      <Lightformer form="rect" intensity={green} color="#22b35e" position={[-6, 1, -2]} scale={[5, 2, 1]} rotation-y={Math.PI / 2.5} />
    </Environment>
  );
}
