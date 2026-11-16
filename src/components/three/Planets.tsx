"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { scene } from "@/lib/store";
import { PLANETS, anchorWorld, type PlanetDef } from "./config";

// ── shaders ───────────────────────────────────────────────────────────────────

const worldVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vPosW = w.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const surfaceFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform sampler2D uNight;
  uniform sampler2D uClouds;
  uniform float uNightAmt;
  uniform float uCloudAmt;
  uniform float uCloudShift;
  uniform float uSpec;
  uniform float uFill;
  uniform vec3 uLightDir;
  uniform float uLight;
  uniform vec3 uAtmo;
  uniform float uAtmoAmt;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;

  void main() {
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(cameraPosition - vPosW);
    float ndl = dot(n, uLightDir);
    float diff = max((ndl + 0.06) / 1.06, 0.0);

    vec3 albedo = texture2D(uMap, vUv).rgb;
    vec3 col = albedo * (diff * uLight + 0.012 + uFill * max(dot(n, v), 0.0));

    float c = 0.0;
    if (uCloudAmt > 0.0) {
      c = texture2D(uClouds, vUv + vec2(uCloudShift, 0.0)).r * uCloudAmt;
      col = mix(col, vec3(0.96) * (diff * uLight + 0.008), c);
    }
    if (uSpec > 0.0) {
      // oceans: bluer than they are red
      float ocean = smoothstep(0.02, 0.1, albedo.b - albedo.r) * (1.0 - c);
      float s = pow(max(dot(reflect(-uLightDir, n), v), 0.0), 38.0);
      col += vec3(1.0, 0.92, 0.8) * s * ocean * uSpec * uLight;
    }
    if (uNightAmt > 0.0) {
      float dark = 1.0 - smoothstep(-0.25, 0.08, ndl);
      col += texture2D(uNight, vUv).rgb * dark * (1.0 - c) * uNightAmt * vec3(1.0, 0.78, 0.5);
    }
    // inner atmosphere: lit limb glow
    float fres = pow(1.0 - max(dot(n, v), 0.0), 2.6);
    col += uAtmo * fres * uAtmoAmt * smoothstep(-0.25, 0.55, ndl);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Back-face shell; brightness from how close each view ray passes to the limb.
const atmoFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uCenter;
  uniform float uR;
  uniform float uRs;
  uniform vec3 uLightDir;
  uniform float uAmt;
  varying vec3 vPosW;
  void main() {
    vec3 rd = normalize(vPosW - cameraPosition);
    vec3 oc = uCenter - cameraPosition;
    vec3 off = cameraPosition + rd * dot(oc, rd) - uCenter;
    float h = length(off);
    float g = pow(1.0 - clamp((h - uR) / (uRs - uR), 0.0, 1.0), 2.4);
    float lit = smoothstep(-0.45, 0.6, dot(off / max(h, 1e-4), uLightDir));
    gl_FragColor = vec4(uColor * g * lit * uAmt, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const ringFragment = /* glsl */ `
  uniform sampler2D uRing;
  uniform vec3 uLightDir;
  uniform vec3 uCenter;
  uniform float uR;
  uniform float uLight;
  varying vec2 vUv;
  varying vec3 vPosW;
  void main() {
    vec4 tex = texture2D(uRing, vec2(vUv.x, 0.5));
    // the planet's shadow across the rings
    vec3 toC = uCenter - vPosW;
    float t = dot(toC, uLightDir);
    float d = length(toC - uLightDir * t);
    float shadow = t > 0.0 ? smoothstep(uR * 0.95, uR * 1.05, d) : 1.0;
    vec3 col = tex.rgb * (0.06 + 0.9 * uLight * shadow);
    gl_FragColor = vec4(col, tex.a * 0.95);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Neptune: tiny diamonds falling through the atmosphere.
const rainVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScale;
  attribute float aSpeed;
  attribute float aRandom;
  varying float vAlpha;
  varying float vGold;
  void main() {
    vec3 p = position;
    p.y = mod(p.y - uTime * aSpeed + 1.5, 3.0) - 1.5;
    float edge = smoothstep(-1.5, -1.0, p.y) * (1.0 - smoothstep(1.0, 1.5, p.y));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.5 + 0.5 * sin(uTime * (2.0 + aRandom * 4.0) + aRandom * 50.0);
    gl_PointSize = (7.0 + aRandom * 11.0) * uScale * uPixelRatio * (0.6 + tw * 0.6) / -mv.z;
    vAlpha = edge * (0.35 + 0.65 * tw);
    vGold = step(0.9, aRandom);
  }
`;
const rainFragment = /* glsl */ `
  uniform float uOpacity;
  varying float vAlpha;
  varying float vGold;
  void main() {
    vec2 q = abs(gl_PointCoord - 0.5) * 2.0;
    float gem = 1.0 - smoothstep(0.55, 0.75, q.x + q.y * 0.75);       // rhombus
    float glint = (1.0 - smoothstep(0.0, 0.08, q.x)) + (1.0 - smoothstep(0.0, 0.08, q.y)); // cross sparkle
    float a = (gem + glint * 0.35) * vAlpha * uOpacity;
    if (a < 0.01) discard;
    vec3 col = mix(vec3(0.82, 0.92, 1.0), vec3(1.0, 0.83, 0.45), vGold);
    gl_FragColor = vec4(col * 1.4, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const sunFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;
  void main() {
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(cameraPosition - vPosW);
    float mu = max(dot(n, v), 0.0);
    vec3 tex = texture2D(uMap, vUv + vec2(uTime * 0.004, 0.0)).rgb;
    vec3 col = tex * vec3(2.6, 2.0, 1.4) * (0.55 + 0.45 * pow(mu, 0.5)) + vec3(1.0, 0.55, 0.2) * pow(1.0 - mu, 3.0) * 1.5;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// ── helpers ───────────────────────────────────────────────────────────────────

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.2, "rgba(255,255,255,0.55)");
  grad.addColorStop(0.5, "rgba(255,255,255,0.12)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Pluto has no free map at this resolution, so we paint one: mottled ice, the dark
// Cthulhu belt and the bright nitrogen-ice heart (Tombaugh Regio).
function plutoTexture(w: number) {
  const h = w / 2;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const G = 64;
  const grid = new Float32Array((G + 1) * (G / 2 + 1)).map(() => Math.random());
  const noise = (x: number, y: number) => {
    // x wraps horizontally so the seam is invisible
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const fx = x - xi;
    const fy = y - yi;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const at = (i: number, j: number) => grid[(((i % G) + G) % G) + Math.min(j, G / 2) * (G + 1)];
    const a = at(xi, yi) + (at(xi + 1, yi) - at(xi, yi)) * sx;
    const b = at(xi, yi + 1) + (at(xi + 1, yi + 1) - at(xi, yi + 1)) * sx;
    return a + (b - a) * sy;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      let n = 0;
      let amp = 0.5;
      let f = 4;
      for (let o = 0; o < 4; o++) {
        n += noise(u * f * (G / 16), v * f * (G / 32)) * amp;
        amp *= 0.5;
        f *= 2;
      }
      // heart, centred on the 0° meridian slightly north of the equator
      const hx = (u - 0.5) / 0.09;
      const hy = -(v - 0.43) / 0.12 + 0.25;
      const heart = Math.pow(hx * hx + hy * hy - 1, 3) - hx * hx * hy * hy * hy;
      const inHeart = heart < 0 ? 1 : Math.max(0, 1 - heart * 6);
      // dark equatorial belt
      const belt = Math.max(0, 1 - Math.abs(v - 0.58) / 0.08) * (n > 0.45 ? 1 : 0.5) * (1 - inHeart);
      let r = 0.62 + (n - 0.5) * 0.45;
      let g = 0.53 + (n - 0.5) * 0.4;
      let b = 0.45 + (n - 0.5) * 0.35;
      r = r * (1 - belt * 0.65) + 0.28 * belt * 0.65;
      g = g * (1 - belt * 0.7) + 0.17 * belt * 0.7;
      b = b * (1 - belt * 0.72) + 0.13 * belt * 0.72;
      const ice = Math.min(1, inHeart) * (0.85 + n * 0.15);
      r = r * (1 - ice) + 0.94 * ice;
      g = g * (1 - ice) + 0.9 * ice;
      b = b * (1 - ice) + 0.85 * ice;
      const i = (y * w + x) * 4;
      img.data[i] = Math.min(255, r * 255);
      img.data[i + 1] = Math.min(255, g * 255);
      img.data[i + 2] = Math.min(255, b * 255);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

function ringGeometry() {
  const geo = new THREE.RingGeometry(1.24, 2.27, 160, 1);
  const pos = geo.getAttribute("position");
  const uv = geo.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    const r = Math.hypot(pos.getX(i), pos.getY(i));
    uv.setXY(i, (r - 1.24) / (2.27 - 1.24), 0.5);
  }
  return geo;
}

function rainGeometry(n: number) {
  const pos = new Float32Array(n * 3);
  const speed = new Float32Array(n);
  const rnd = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    // a curtain over the planet's face, not spilling across the copy beside it
    pos[i * 3] = (Math.random() * 2 - 1) * 1.05 - 0.15;
    pos[i * 3 + 1] = Math.random() * 3 - 1.5;
    pos[i * 3 + 2] = 0.4 + Math.random() * 0.9;
    speed[i] = 0.12 + Math.random() * 0.3;
    rnd[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aSpeed", new THREE.BufferAttribute(speed, 1));
  geo.setAttribute("aRandom", new THREE.BufferAttribute(rnd, 1));
  return geo;
}

const latLon = (lat: number, lon: number, r = 1) => {
  const la = THREE.MathUtils.degToRad(lat);
  const lo = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(Math.cos(la) * Math.cos(lo) * r, Math.sin(la) * r, -Math.cos(la) * Math.sin(lo) * r);
};

// Frames during which every planet renders once off in the distance, so their
// shader programs compile up front instead of stuttering on the first arrival.
let warmFrames = 3;

// ── planet ────────────────────────────────────────────────────────────────────

type Shared = { sphere: THREE.SphereGeometry; ring: THREE.RingGeometry; glow: THREE.Texture; sun: THREE.Vector3 };

function Planet({ def, order, maps, shared, mobile }: { def: PlanetDef; order: number; maps: Record<string, THREE.Texture>; shared: Shared; mobile: boolean }) {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);
  const marker = useRef<THREE.Group>(null);
  const tmp = useMemo(() => ({ p: new THREE.Vector3(), l: new THREE.Vector3() }), []);

  const surface = useMemo(() => {
    const dummy = maps.__black;
    return new THREE.ShaderMaterial({
      vertexShader: worldVertex,
      fragmentShader: surfaceFragment,
      uniforms: {
        uMap: { value: maps[def.key] },
        uNight: { value: def.night ? maps[`${def.key}-night`] : dummy },
        uClouds: { value: def.clouds ? maps[`${def.key}-clouds`] : dummy },
        uNightAmt: { value: def.night ? 1.6 : 0 },
        uCloudAmt: { value: def.clouds ? 0.9 : 0 },
        uCloudShift: { value: 0 },
        uSpec: { value: def.spec ?? 0 },
        uFill: { value: def.fill ?? 0.04 },
        uLightDir: { value: new THREE.Vector3(1, 0, 0) },
        uLight: { value: 1 },
        uAtmo: { value: new THREE.Color(def.atmo[0]) },
        uAtmoAmt: { value: def.atmo[1] * 0.6 },
      },
    });
  }, [def, maps]);

  const atmo = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: worldVertex,
        fragmentShader: atmoFragment,
        uniforms: {
          uColor: { value: new THREE.Color(def.atmo[0]) },
          uCenter: { value: new THREE.Vector3() },
          uR: { value: 1 },
          uRs: { value: 1.1 },
          uLightDir: { value: new THREE.Vector3(1, 0, 0) },
          uAmt: { value: def.atmo[1] },
        },
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [def],
  );

  const ring = useMemo(
    () =>
      def.ring
        ? new THREE.ShaderMaterial({
            vertexShader: worldVertex,
            fragmentShader: ringFragment,
            uniforms: {
              uRing: { value: maps[`${def.key}-ring`] },
              uLightDir: { value: new THREE.Vector3(1, 0, 0) },
              uCenter: { value: new THREE.Vector3() },
              uR: { value: 1 },
              uLight: { value: 1 },
            },
            side: THREE.DoubleSide,
            transparent: true,
            depthWrite: false,
          })
        : null,
    [def, maps],
  );

  const rain = useMemo(() => {
    if (!def.rain) return null;
    const mat = new THREE.ShaderMaterial({
      vertexShader: rainVertex,
      fragmentShader: rainFragment,
      uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 }, uScale: { value: 1 }, uOpacity: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { mat, geo: rainGeometry(mobile ? 160 : 380) };
  }, [def, mobile]);

  const markerPos = useMemo(() => (def.marker ? latLon(def.marker[0], def.marker[1], 1.003) : null), [def]);

  useFrame((state, dt) => {
    const g = root.current;
    const b = body.current;
    if (!g || !b) return;
    const t = state.clock.elapsedTime;

    if (warmFrames > 0) {
      g.visible = true;
      g.position.set(0, 0, -120);
      g.scale.setScalar(0.01);
      return;
    }

    const rr = anchorWorld(def.key, state.size, tmp.p, def.ring ? 1.6 : 0.7);
    g.visible = rr !== null;
    if (rr === null) return;
    g.position.copy(tmp.p);
    g.scale.setScalar(rr);

    // spin (Earth sways around Ulaanbaatar, Pluto around its heart)
    if (def.sway) b.rotation.y = (def.base ?? 0) + Math.sin(t * 0.12) * 0.22;
    else b.rotation.y = (def.base ?? 0) + t * def.spin;

    // sunlight comes from where the voyage started, a little in front of the planet
    if (anchorWorld("sun", state.size, shared.sun, 0, false)) {
      const dx = shared.sun.x - tmp.p.x;
      const dy = shared.sun.y - tmp.p.y;
      const dist = Math.hypot(dx, dy);
      tmp.l.set(dx, dy + dist * 0.16, dist * 0.5).normalize();
    } else tmp.l.set(-0.8, 0.3, 0.5).normalize();
    const light = 1.25 - order * 0.035;

    const u = surface.uniforms;
    u.uLightDir.value.copy(tmp.l);
    u.uLight.value = light;
    u.uCloudShift.value = t * 0.0035;

    const au = atmo.uniforms;
    au.uCenter.value.copy(tmp.p);
    au.uR.value = rr;
    au.uRs.value = rr * def.atmo[2];
    au.uLightDir.value.copy(tmp.l);

    if (ring) {
      ring.uniforms.uLightDir.value.copy(tmp.l);
      ring.uniforms.uCenter.value.copy(tmp.p);
      ring.uniforms.uR.value = rr;
      ring.uniforms.uLight.value = light;
    }
    if (rain) {
      rain.mat.uniforms.uTime.value = t;
      rain.mat.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
      rain.mat.uniforms.uScale.value = rr;
    }
    if (marker.current) {
      const pulse = (t * 0.6) % 1;
      const ringMesh = marker.current.children[1] as THREE.Mesh;
      ringMesh.scale.setScalar(0.02 + pulse * 0.07);
      (ringMesh.material as THREE.MeshBasicMaterial).opacity = (1 - pulse) * 0.9;
    }
  });

  return (
    <group ref={root} visible={false}>
      <group rotation={[0.12, 0, def.tilt]}>
        <mesh ref={body} geometry={shared.sphere} material={surface}>
          {markerPos && (
            <group ref={marker} position={markerPos} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), markerPos.clone().normalize())}>
              <sprite scale={0.07}>
                <spriteMaterial map={shared.glow} color="#ffcf5a" blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
              </sprite>
              <mesh>
                <ringGeometry args={[0.8, 1, 48]} />
                <meshBasicMaterial color="#ffcf5a" transparent depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
              </mesh>
            </group>
          )}
        </mesh>
        {ring && <mesh geometry={shared.ring} material={ring} rotation={[-Math.PI / 2 + 0.45, 0, 0]} />}
      </group>
      <mesh geometry={shared.sphere} material={atmo} scale={def.atmo[2]} />
      {rain && <points geometry={rain.geo} material={rain.mat} frustumCulled={false} />}
    </group>
  );
}

// ── the Sun ───────────────────────────────────────────────────────────────────

function Sun({ map, shared }: { map: THREE.Texture; shared: Shared }) {
  const g = useRef<THREE.Group>(null);
  const mat = useMemo(
    () => new THREE.ShaderMaterial({ vertexShader: worldVertex, fragmentShader: sunFragment, uniforms: { uMap: { value: map }, uTime: { value: 0 } } }),
    [map],
  );
  useFrame((state) => {
    if (!g.current) return;
    if (warmFrames > 0) {
      g.current.visible = true;
      g.current.position.set(0, 0, -150);
      g.current.scale.setScalar(0.01);
      return;
    }
    const r = anchorWorld("sun", state.size, shared.sun, 0.3);
    g.current.visible = r !== null;
    if (r === null) return;
    g.current.position.copy(shared.sun);
    g.current.scale.setScalar(r);
    mat.uniforms.uTime.value = state.clock.elapsedTime;
  });
  return (
    <group ref={g} visible={false}>
      <mesh geometry={shared.sphere} material={mat} />
      <sprite scale={3.4}>
        <spriteMaterial map={shared.glow} color="#ffb35c" blending={THREE.AdditiveBlending} depthWrite={false} opacity={0.9} />
      </sprite>
    </group>
  );
}

// ── system ────────────────────────────────────────────────────────────────────

export function SolarSystem({ mobile }: { mobile: boolean }) {
  const dir = `/textures/planets/${mobile ? "1k" : "2k"}/`;
  const files = useMemo(() => {
    const list: Record<string, string> = { sun: "sun.jpg" };
    PLANETS.forEach((p) => {
      if (p.tex) list[p.key] = p.tex;
      if (p.night) list[`${p.key}-night`] = p.night;
      if (p.clouds) list[`${p.key}-clouds`] = p.clouds;
      if (p.ring) list[`${p.key}-ring`] = "saturn-ring.png";
    });
    return list;
  }, []);
  const loaded = useTexture(Object.fromEntries(Object.entries(files).map(([k, f]) => [k, dir + f])));

  const maps = useMemo(() => {
    const out: Record<string, THREE.Texture> = {};
    for (const [k, tex] of Object.entries(loaded)) {
      const t = tex as THREE.Texture;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      t.wrapS = THREE.RepeatWrapping;
      t.needsUpdate = true;
      out[k] = t;
    }
    out.pluto = plutoTexture(mobile ? 512 : 1024);
    const black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    black.needsUpdate = true;
    out.__black = black;
    return out;
  }, [loaded, mobile]);

  const shared = useMemo<Shared>(
    () => ({
      sphere: new THREE.SphereGeometry(1, mobile ? 64 : 96, mobile ? 40 : 64),
      ring: ringGeometry(),
      glow: glowTexture(),
      sun: new THREE.Vector3(),
    }),
    [mobile],
  );

  useFrame(() => {
    if (warmFrames > 0) warmFrames -= 1;
  });

  return (
    <group>
      <Sun map={maps.sun} shared={shared} />
      {PLANETS.map((p, i) => (
        <Planet key={p.key} def={p} order={i} maps={maps} shared={shared} mobile={mobile} />
      ))}
    </group>
  );
}
