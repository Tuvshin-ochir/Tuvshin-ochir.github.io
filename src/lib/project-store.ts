"use client";

import { useSyncExternalStore } from "react";

// Which project's detail overlay is open (slug), or null.
let current: string | null = null;
const listeners = new Set<() => void>();

export function openProject(slug: string | null) {
  current = slug;
  listeners.forEach((l) => l());
}

export const getOpenProject = () => current;

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function useOpenProject() {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
}
