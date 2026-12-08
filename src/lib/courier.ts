"use client";

import { useSyncExternalStore } from "react";

/*
  Shared state for the travelling NREX parcel.

  - The hero canvas writes where its package currently is on screen, so the
    page-level courier can take over at exactly that point.
  - The courier writes which stop the package is docked at. Sections read it
    to react (the shipping label stamps "Delivered", the journey strip opens,
    the Sign up button lights).

  Plain mutable object for per-frame values (no React renders), plus a tiny
  subscribable store for the docked stop.
*/

export const heroHandoff = {
  x: 0,
  y: 0,
  /** On-screen size of the package in px at the moment of handoff. */
  size: 40,
  ready: false,
};

type Listener = () => void;
const listeners = new Set<Listener>();
let current = "";
let visited = "|";

export function setDocked(id: string) {
  if (id === current) return;
  current = id;
  if (id && !visited.includes(`|${id}|`)) visited += `${id}|`;
  listeners.forEach((l) => l());
}

function subscribe(l: Listener) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/** Id of the stop the package is sitting on right now, or "" while travelling. */
export function useDocked() {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => "",
  );
}

/** True once the package has docked at `id` at least once this visit. */
export function useVisited(id: string) {
  return useSyncExternalStore(
    subscribe,
    () => visited.includes(`|${id}|`),
    () => false,
  );
}
