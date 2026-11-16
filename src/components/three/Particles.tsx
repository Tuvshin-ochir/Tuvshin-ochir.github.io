"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { introProgress } from "@/lib/store";
import { voyage } from "@/lib/voyage";
import { worldPerPx } from "./config";

// Deep starfield behind the voyage. The track's offset becomes a world-space pan:
// every star shifts by the same amount, so perspective alone gives the parallax
// (near stars sweep past, far ones barely move). A band of denser stars waves
// across the panorama — the Milky Way. Fast scrolling stretches stars into streaks.
const SPAN = new THREE.Vector2(130, 64);

const common = /* glsl */ `
  uniform vec2 uPan;
  uniform vec2 uSpan;
  uniform float uTime;
  uniform float uIntro;
  attribute float aRandom;

  vec3 starPos() {
    vec3 p = position;
    p.x = mod(p.x - uPan.x + uSpan.x * 0.5, uSpan.x) - uSpan.x * 0.5;
    p.y = mod(p.y - uPan.y + uSpan.y * 0.5, uSpan.y) - uSpan.y * 0.5;
    return p;
  }
`;

const pointsVertex = /* glsl */ `
  ${common}
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  attribute float aScale;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = starPos();
    vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.6 + 0.4 * sin(uTime * (0.6 + aRandom * 2.2) + aRandom * 60.0);
    gl_PointSize = min(uSize * aScale * uPixelRatio * twinkle / -mv.z, 18.0 * uPixelRatio);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.15, 0.85, aRandom));
    vColor = mix(col, uColorC, step(0.94, aRandom));
    vAlpha = uIntro * (0.3 + 0.7 * twinkle);
  }
`;

const pointsFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 2.2) * vAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const streakVertex = /* glsl */ `
  ${common}
  uniform vec2 uTrail;
  uniform float uWarp;
  attribute float aTail;
  varying float vAlpha;
  varying float vTail;
  void main() {
    vec3 p = starPos();
    p.xy += aTail * uTrail * (0.6 + aRandom);
    vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vAlpha = uIntro * uWarp * (0.25 + aRandom * 0.55);
    vTail = aTail;
  }
`;

const streakFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  varying float vTail;
  void main() {
    float a = vAlpha * (1.0 - vTail);
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function buildStars(count: number) {
  const pos = new Float32Array(count * 3);
  const rnd = new Float32Array(count);
  const scl = new Float32Array(count);
  const g = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 2;
  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * SPAN.x;
    let y = (Math.random() - 0.5) * SPAN.y;
    // ~35% gather into a gently waving Milky Way band (continuous across the wrap)
    if (Math.random() < 0.35) y = Math.sin((x / SPAN.x) * Math.PI * 2) * 7 + 3 + g() * 5;
    pos.set([x, y, -6 - Math.pow(Math.random(), 0.8) * 74], i * 3);
    rnd[i] = Math.random();
    scl[i] = 0.35 + Math.pow(Math.random(), 5) * 2.4;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aRandom", new THREE.BufferAttribute(rnd, 1));
  geo.setAttribute("aScale", new THREE.BufferAttribute(scl, 1));
  return geo;
}

function buildStreaks(source: THREE.BufferGeometry, count: number) {
  const src = source.getAttribute("position").array as Float32Array;
  const rndSrc = source.getAttribute("aRandom").array as Float32Array;
  const n = Math.min(count, rndSrc.length);
  const pos = new Float32Array(n * 6);
  const rnd = new Float32Array(n * 2);
  const tail = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 2; k++) {
      const v = i * 2 + k;
      pos.set(src.subarray(i * 3, i * 3 + 3), v * 3);
      rnd[v] = rndSrc[i];
      tail[v] = k;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aRandom", new THREE.BufferAttribute(rnd, 1));
  geo.setAttribute("aTail", new THREE.BufferAttribute(tail, 1));
  return geo;
}

export function Particles({ count, mobile }: { count: number; mobile: boolean }) {
  const points = useRef<THREE.ShaderMaterial>(null);
  const streaks = useRef<THREE.ShaderMaterial>(null);
  const streakMesh = useRef<THREE.LineSegments>(null);
  const geometry = useMemo(() => buildStars(count), [count]);
  const streakGeo = useMemo(() => buildStreaks(geometry, mobile ? 700 : 2000), [geometry, mobile]);

  const pointUniforms = useMemo(
    () => ({
      uPan: { value: new THREE.Vector2() },
      uSpan: { value: SPAN.clone() },
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uSize: { value: mobile ? 30 : 36 },
      uPixelRatio: { value: 1 },
      uColorA: { value: new THREE.Color("#8fa8ff") },
      uColorB: { value: new THREE.Color("#f3efe6") },
      uColorC: { value: new THREE.Color("#f2c14e") },
    }),
    [mobile],
  );
  const streakUniforms = useMemo(
    () => ({
      uPan: { value: new THREE.Vector2() },
      uSpan: { value: SPAN.clone() },
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uTrail: { value: new THREE.Vector2() },
      uWarp: { value: 0 },
      uColor: { value: new THREE.Color("#c8d4ff") },
    }),
    [],
  );

  const tmp = useMemo(() => ({ pan: new THREE.Vector2(), last: new THREE.Vector2(), vel: new THREE.Vector2(), warp: 0, first: true }), []);

  useFrame((state, dt) => {
    const pm = points.current;
    const sm = streaks.current;
    if (!pm || !sm) return;
    const k = worldPerPx(state.size.height);
    // the voyage offset as a world-space pan (desktop: sideways, phones: down)
    if (voyage.mode === "h") tmp.pan.set(voyage.x * k, 0);
    else tmp.pan.set(0, -voyage.y * k);
    if (tmp.first) {
      tmp.last.copy(tmp.pan);
      tmp.first = false;
    }
    const step = Math.max(dt, 1 / 240);
    tmp.vel.copy(tmp.pan).sub(tmp.last).divideScalar(step);
    tmp.last.copy(tmp.pan);
    const speed = tmp.vel.length();
    tmp.warp = THREE.MathUtils.damp(tmp.warp, Math.min(speed * 0.09, 1), 10, dt);

    const ip = introProgress(2.4, 0.1);
    const intro = 1 - Math.pow(1 - ip, 3);
    // R3F copies `uniforms` into each material, so write through the materials
    for (const u of [pm.uniforms, sm.uniforms]) {
      u.uPan.value.copy(tmp.pan);
      u.uTime.value = state.clock.elapsedTime;
      u.uIntro.value = intro;
    }
    pm.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    // streaks trail opposite to how the stars move on screen
    if (speed > 1e-4) sm.uniforms.uTrail.value.copy(tmp.vel).multiplyScalar(0.07).clampLength(0, 6);
    sm.uniforms.uWarp.value = tmp.warp;
    if (streakMesh.current) streakMesh.current.visible = tmp.warp > 0.02;
  });

  return (
    <group>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={points}
          vertexShader={pointsVertex}
          fragmentShader={pointsFragment}
          uniforms={pointUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments ref={streakMesh} geometry={streakGeo} frustumCulled={false} visible={false}>
        <shaderMaterial
          ref={streaks}
          vertexShader={streakVertex}
          fragmentShader={streakFragment}
          uniforms={streakUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}
