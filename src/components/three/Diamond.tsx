"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, useFBO } from "@react-three/drei";
import * as THREE from "three";
import { introProgress, scene } from "@/lib/store";

// the gem floats this far in front of the z = 0 plane (in front of Neptune)
const GEM_Z = 1.6;
import { CAM_Z, anchorWorld } from "./config";

// Refraction backdrop: a touch lighter than the page so the gem reads on pure black.
const GEM_BG = new THREE.Color("#121728");
const THICKNESS = 1.1;
const BACK_THICKNESS = 0.35;

type TransmissionMaterial = THREE.MeshPhysicalMaterial & { buffer: THREE.Texture | null; thickness: number };

// "Ochir" (Очир) means diamond / vajra — so the hero object is a brilliant-cut gem.
function useGemGeometry() {
  return useMemo(() => {
    const profile = [
      new THREE.Vector2(0.0001, -1.1), // pavilion tip
      new THREE.Vector2(1.0, -0.12), // girdle (bottom)
      new THREE.Vector2(1.0, 0.0), // girdle (top)
      new THREE.Vector2(0.62, 0.42), // table edge
      new THREE.Vector2(0.0001, 0.42), // table centre
    ];
    const lathe = new THREE.LatheGeometry(profile, 12);
    const faceted = lathe.toNonIndexed();
    faceted.computeVertexNormals();
    faceted.translate(0, 0.32, 0);
    lathe.dispose();
    return faceted;
  }, []);
}

export function Diamond({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<TransmissionMaterial>(null);
  const geometry = useGemGeometry();
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const backside = !mobile;

  // We own the refraction buffers (instead of letting drei render them every
  // frame) so the two extra scene passes are skipped whenever the gem is hidden.
  const res = mobile ? 256 : 512;
  const fboMain = useFBO(res, res);
  const fboBack = useFBO(backside ? res : 1, backside ? res : 1);

  useFrame((state, dt) => {
    const g = group.current;
    const m = mesh.current;
    const mat = material.current;
    if (!g || !m || !mat) return;
    const t = state.clock.elapsedTime;
    const ip = introProgress(2, 0.35);
    const intro = 1 - Math.pow(1 - ip, 4);
    const damp = THREE.MathUtils.damp;

    // follows its DOM anchor; pulled toward the camera and shrunk by the same
    // perspective factor so it still lands on the anchor box
    const r = anchorWorld("gem", state.size, tmp, 0.8);
    g.visible = r !== null && intro > 0.01;
    if (r === null) return;
    const f = (CAM_Z - GEM_Z) / CAM_Z;
    g.position.set(tmp.x * f, tmp.y * f + Math.sin(t * 0.8) * 0.05 * r, GEM_Z);
    g.scale.setScalar(r * f * intro);

    m.rotation.y += dt * (0.22 + Math.min(Math.abs(scene.velocity), 80) * 0.012);
    g.rotation.x = damp(g.rotation.x, 0.38 - scene.mouse.y * 0.25, 3, dt);
    g.rotation.z = damp(g.rotation.z, -scene.mouse.x * 0.22, 3, dt);

    if (!g.visible) return;

    // capture what's behind the gem (gem hidden), optionally through its back faces
    const { gl, scene: s, camera } = state;
    const oldTone = gl.toneMapping;
    const oldBg = s.background;
    gl.toneMapping = THREE.NoToneMapping;
    s.background = GEM_BG;
    m.visible = false;
    if (backside) {
      gl.setRenderTarget(fboBack);
      gl.render(s, camera);
      m.visible = true;
      mat.buffer = fboBack.texture;
      mat.thickness = BACK_THICKNESS;
      // side is part of three's program key → bump the version to pick the cached variant
      mat.side = THREE.BackSide;
      mat.needsUpdate = true;
    }
    gl.setRenderTarget(fboMain);
    gl.render(s, camera);
    m.visible = true;
    mat.buffer = fboMain.texture;
    mat.thickness = THICKNESS;
    if (backside) {
      mat.side = THREE.FrontSide;
      mat.needsUpdate = true;
    }
    gl.setRenderTarget(null);
    s.background = oldBg;
    gl.toneMapping = oldTone;
  });

  return (
    <group ref={group} scale={0}>
      <mesh ref={mesh} geometry={geometry}>
        <MeshTransmissionMaterial
          ref={material as never}
          buffer={fboMain.texture}
          resolution={1}
          backsideResolution={1}
          samples={mobile ? 3 : 5}
          transmission={1}
          thickness={THICKNESS}
          roughness={0.03}
          ior={1.75}
          chromaticAberration={0.9}
          anisotropicBlur={0.1}
          distortion={0.22}
          distortionScale={0.4}
          temporalDistortion={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          color="#f7f4ff"
          envMapIntensity={1}
        />
      </mesh>
    </group>
  );
}
