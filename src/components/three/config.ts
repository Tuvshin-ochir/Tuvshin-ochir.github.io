import * as THREE from "three";
import { anchorScreen, voyage } from "@/lib/voyage";

// ── camera ────────────────────────────────────────────────────────────────────
export const CAM_Z = 7;
export const FOV = 35;
export const HALF_TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
export const BG = "#05060a";

// ── planets ───────────────────────────────────────────────────────────────────
// Where a planet sits and how big it is comes from its DOM anchor ([data-anchor]);
// this is only how it looks.
export type PlanetDef = {
  key: string;
  tex?: string;
  night?: string;
  clouds?: string;
  procedural?: "pluto";
  /** atmosphere colour, strength, shell radius (× planet radius) */
  atmo: [string, number, number];
  spin: number;
  /** axial tilt (rad) */
  tilt: number;
  /** starting longitude rotation (rad) */
  base?: number;
  ring?: boolean;
  rain?: boolean;
  /** [lat, lon] pin on the surface */
  marker?: [number, number];
  /** rock gently around `base` instead of spinning (keeps a feature in view) */
  sway?: boolean;
  spec?: number;
  /** soft fill from the viewer's side */
  fill?: number;
};

export const PLANETS: PlanetDef[] = [
  { key: "mercury", tex: "mercury.jpg", atmo: ["#c9c1b6", 0.25, 1.04], spin: 0.05, tilt: 0.03, fill: 0.06 },
  { key: "venus", tex: "venus.jpg", atmo: ["#ffd79a", 1.1, 1.08], spin: 0.03, tilt: 0.05 },
  {
    key: "earth",
    tex: "earth.jpg",
    night: "earth-night.jpg",
    clouds: "earth-clouds.jpg",
    atmo: ["#6fb2ff", 1.3, 1.07],
    spin: 0,
    tilt: 0.2,
    // turns Ulaanbaatar (47.92° N, 106.92° E) toward the camera, on the sunlit side
    base: 2.5,
    marker: [47.92, 106.92],
    sway: true,
    spec: 0.55,
  },
  { key: "mars", tex: "mars.jpg", atmo: ["#ff8a5c", 0.6, 1.05], spin: 0.06, tilt: 0.44 },
  { key: "jupiter", tex: "jupiter.jpg", atmo: ["#ffd9b0", 0.45, 1.03], spin: 0.06, tilt: 0.05 },
  { key: "saturn", tex: "saturn.jpg", atmo: ["#ffe7b0", 0.35, 1.04], spin: 0.08, tilt: 0.42, ring: true },
  { key: "uranus", tex: "uranus.jpg", atmo: ["#a8f0ff", 1.0, 1.07], spin: 0.05, tilt: 1.71 },
  { key: "neptune", tex: "neptune.jpg", atmo: ["#6f95ff", 1.2, 1.07], spin: 0.06, tilt: 0.49, rain: true },
  { key: "pluto", procedural: "pluto", atmo: ["#cfd8ff", 0.3, 1.04], spin: 0, tilt: 0.2, base: -2.2, sway: true, fill: 0.08 },
];

// ── DOM anchor → world ────────────────────────────────────────────────────────
const scr = { x: 0, y: 0 };

/** Pixel → world scale on the z = 0 plane. */
export const worldPerPx = (height: number) => (2 * CAM_Z * HALF_TAN) / height;

/**
 * World position on the z = 0 plane and radius for a DOM anchor, so the
 * sphere's silhouette lands exactly on the anchor box. Returns null when the
 * anchor is unknown or (with `cull`) well outside the viewport.
 */
export function anchorWorld(key: string, size: { width: number; height: number }, out: THREE.Vector3, margin = 0.7, cull = true) {
  const a = voyage.anchors.get(key);
  if (!a || !voyage.ready) return null;
  anchorScreen(a, scr);
  if (cull) {
    const m = a.d * margin + 40;
    if (scr.x < -m || scr.x > size.width + m || scr.y < -m || scr.y > size.height + m) return null;
  }
  const k = worldPerPx(size.height);
  out.set((scr.x - size.width / 2) * k, (size.height / 2 - scr.y) * k, 0);
  const R = (a.d / 2) * k;
  // a sphere looks a little bigger than its radius under perspective — compensate
  return R / Math.sqrt(1 + (R / CAM_Z) ** 2);
}
