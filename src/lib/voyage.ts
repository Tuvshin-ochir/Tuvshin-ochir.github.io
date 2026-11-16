"use client";

import { useSyncExternalStore } from "react";
import { getLenis } from "./lenis";

// Render-free state for the horizontal voyage. The DOM lays everything out
// (CSS); the WebGL planets follow their DOM "anchors", so text and planets can
// never drift apart, whatever the screen size.
//
//   mode "h" — desktop: vertical scroll drives a sticky, horizontally moving track
//   mode "v" — phones / portrait: plain vertical page

export type Mode = "h" | "v";
/** centre (px, relative to the track's top-left) and diameter of a planet slot */
export type Anchor = { el: HTMLElement; x: number; y: number; d: number };
export type StopBox = { el: HTMLElement; left: number; top: number; width: number; height: number; focus?: string };

export const H_QUERY = "(min-width: 900px) and (min-aspect-ratio: 1/1)";

export const voyage = {
  mode: "h" as Mode,
  /** track offset in px: horizontal (h) or the page scroll (v) */
  x: 0,
  y: 0,
  /** document offset of the track (v mode) */
  trackTop: 0,
  maxX: 0,
  vw: 1,
  vh: 1,
  anchors: new Map<string, Anchor>(),
  stops: [] as StopBox[],
  /** distance from the Sun at the viewport centre (AU), for the ruler */
  au: 0,
  ready: false,
};

/** Screen position (px from the viewport's top-left) of an anchor's centre. */
export function anchorScreen(a: Anchor, out: { x: number; y: number }) {
  if (voyage.mode === "h") {
    out.x = a.x - voyage.x;
    out.y = a.y;
  } else {
    out.x = a.x;
    out.y = voyage.trackTop + a.y - voyage.y;
  }
  return out;
}

// ── current stop (React-subscribable) ────────────────────────────────────────
let current = 0;
const subs = new Set<() => void>();
export function setCurrentStop(i: number) {
  if (i === current) return;
  current = i;
  subs.forEach((f) => f());
}
export const getCurrentStop = () => current;
export function useCurrentStop() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => current,
    () => 0,
  );
}

/** Scroll target (window scrollY) that brings stop `i` into view. */
export function stopScrollTarget(i: number) {
  const s = voyage.stops[i];
  if (!s) return 0;
  if (voyage.mode === "h") {
    // narrow stops centre; wide ones open at their start, or at their end when the
    // copy sits after a giant planet (data-focus="end")
    const x =
      s.width <= voyage.vw ? s.left + s.width / 2 - voyage.vw / 2 : s.focus === "end" ? s.left + s.width - voyage.vw : s.left - voyage.vw * 0.02;
    return Math.min(Math.max(x, 0), voyage.maxX);
  }
  return Math.max(voyage.trackTop + s.top - 40, 0);
}

export function goToStop(i: number) {
  const target = stopScrollTarget(Math.min(Math.max(i, 0), voyage.stops.length - 1));
  const lenis = getLenis();
  const from = window.scrollY;
  // long jumps take a little longer — the starfield streaks past on the way
  const span = Math.abs(target - from) / Math.max(voyage.vw, 1);
  const duration = 1.1 + Math.min(span, 8) * 0.22;
  if (lenis) lenis.scrollTo(target, { duration, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) });
  else window.scrollTo({ top: target, behavior: "smooth" });
}

// ── "stop came into view" events (count-ups etc.) ─────────────────────────────
const inSubs = new Map<HTMLElement, Set<() => void>>();
export function onReveal(el: HTMLElement, fn: () => void) {
  if (el.dataset.in) {
    fn();
    return () => {};
  }
  const set = inSubs.get(el) ?? new Set();
  set.add(fn);
  inSubs.set(el, set);
  return () => set.delete(fn);
}
export function markRevealed(el: HTMLElement) {
  el.dataset.in = "1";
  inSubs.get(el)?.forEach((f) => f());
  inSubs.delete(el);
}

// ── light travel time from the Sun ────────────────────────────────────────────
export function lightTime(au: number, lang: "en" | "mn") {
  const s = Math.round(au * 499);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (lang === "mn") return h ? `${h} ц ${m} мин` : `${m} мин ${sec} сек`;
  return h ? `${h} h ${m} min` : `${m} min ${sec} s`;
}
