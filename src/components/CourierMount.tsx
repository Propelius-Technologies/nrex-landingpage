"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";

const PackageCourier = dynamic(() => import("@/components/three/PackageCourier"), { ssr: false });

/** The travelling package is decoration: skipped entirely under reduced motion. */
export function CourierMount() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return <PackageCourier />;
}
