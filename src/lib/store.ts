// Mutable, render-free state shared between the DOM and the WebGL scene.
// The 3D scene reads these values every frame; nothing here triggers React renders.

export const scene = {
  /** Pointer in normalized device coords (-1 … 1). */
  mouse: { x: 0, y: 0 },
  /** Lenis scroll velocity. */
  velocity: 0,
  /** Seconds (performance.now / 1000) when the intro started; -1 until then. */
  introStart: -1,
  /** True once the WebGL scene has rendered its first frames. */
  ready: false,
  /** True when WebGL is unavailable and we render the HTML fallback. */
  noWebGL: false,
};

type Fn = () => void;
const introListeners = new Set<Fn>();
let introFired = false;

/** Runs `fn` when the loader finishes (immediately if it already has). Returns an unsubscribe. */
export function onIntro(fn: Fn): Fn {
  if (introFired) {
    fn();
    return () => {};
  }
  introListeners.add(fn);
  return () => {
    introListeners.delete(fn);
  };
}

export function fireIntro() {
  if (introFired) return;
  introFired = true;
  scene.introStart = performance.now() / 1000;
  introListeners.forEach((f) => f());
  introListeners.clear();
}

export const hasIntroFired = () => introFired;

/** 0 → 1 over `duration` seconds after the intro fired. */
export function introProgress(duration: number, delay = 0) {
  if (scene.introStart < 0) return 0;
  const t = (performance.now() / 1000 - scene.introStart - delay) / duration;
  return Math.min(Math.max(t, 0), 1);
}
