"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Bloom, ChromaticAberration, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode, type ChromaticAberrationEffect } from "postprocessing";
import * as THREE from "three";
import { scene } from "@/lib/store";
import { useOpenProject } from "@/lib/project-store";
import { BG, CAM_Z, FOV } from "./config";
import { Particles } from "./Particles";
import { SolarSystem } from "./Planets";
import { Diamond } from "./Diamond";

function ReadySignal() {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 4) scene.ready = true;
  });
  return null;
}

// Scroll speed splits the light into colour fringes — a lens catching the stone's "fire".
function VelocityFringe() {
  const fx = useRef<ChromaticAberrationEffect>(null);
  const amount = useRef(0);
  useFrame((_, dt) => {
    const goal = Math.min(Math.abs(scene.velocity), 80) * 0.00006;
    amount.current = THREE.MathUtils.damp(amount.current, goal, 6, dt);
    fx.current?.offset.set(amount.current, amount.current * 0.5);
  });
  return <ChromaticAberration ref={fx} offset={[0, 0]} radialModulation modulationOffset={0.25} />;
}

function Lights() {
  return (
    <Environment resolution={256} frames={1}>
      <group rotation={[-Math.PI / 3, 0, 1]}>
        <Lightformer form="rect" intensity={1.1} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={[6, 1.2, 1]} />
        <Lightformer form="circle" intensity={0.9} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
        <Lightformer form="circle" color="#9fb4ff" intensity={0.9} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={2} />
        <Lightformer form="rect" intensity={0.7} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[10, 2, 1]} />
        <Lightformer form="ring" color="#4c7dff" intensity={4} position={[10, 10, 0]} scale={10} onUpdate={(s) => s.lookAt(0, 0, 0)} />
        <Lightformer form="ring" color="#f2c14e" intensity={3.2} position={[-10, -6, 4]} scale={8} onUpdate={(s) => s.lookAt(0, 0, 0)} />
        <Lightformer form="circle" color="#ff6a3d" intensity={1.5} position={[0, -8, 6]} scale={4} onUpdate={(s) => s.lookAt(0, 0, 0)} />
      </group>
    </Environment>
  );
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Scene() {
  const [mobile] = useState(
    () => window.matchMedia("(max-width: 767px)").matches || window.matchMedia("(pointer: coarse)").matches,
  );
  const [supported] = useState(hasWebGL);
  // The canvas is full-screen and always animating: cap the pixel ratio, and let
  // PerformanceMonitor step it down in coarse increments (each change reallocates
  // every render target, so it must not flip-flop).
  const maxDpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const minDpr = 1;
  const [dpr, setDpr] = useState(maxDpr);
  const modalOpen = useOpenProject() !== null;

  useEffect(() => {
    if (!supported) {
      scene.noWebGL = true;
      scene.ready = true;
      document.documentElement.classList.add("no-webgl");
    }
  }, [supported]);

  if (!supported) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 40%, rgba(76,125,255,.18), transparent 70%), radial-gradient(40% 40% at 70% 70%, rgba(242,193,78,.12), transparent 70%)",
        }}
      />
    );
  }

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={dpr}
        frameloop={modalOpen ? "never" : "always"}
        camera={{ position: [0, 0, CAM_Z], fov: FOV, near: 0.1, far: 400 }}
        gl={{ antialias: mobile, powerPreference: "high-performance", stencil: false }}
      >
        <color attach="background" args={[BG]} />
        <PerformanceMonitor
          factor={1}
          flipflops={3}
          onChange={({ factor }) => setDpr(Math.round((minDpr + (maxDpr - minDpr) * factor) * 4) / 4)}
          onFallback={() => setDpr(minDpr)}
        />
        <Suspense fallback={null}>
          <Lights />
          <Diamond mobile={mobile} />
          <Particles count={mobile ? 4500 : 9000} mobile={mobile} />
          {/* planets stream in after the hero is up — never block the loader */}
          <Suspense fallback={null}>
            <SolarSystem mobile={mobile} />
          </Suspense>
          {!mobile && (
            <EffectComposer multisampling={0} enableNormalPass={false}>
              <Bloom mipmapBlur resolutionScale={0.5} intensity={0.9} luminanceThreshold={0.72} luminanceSmoothing={0.18} radius={0.75} />
              <VelocityFringe />
              <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
              <Vignette offset={0.22} darkness={0.72} />
              {/* film grain lives here — a CSS overlay above the moving track cost a full composite every frame */}
            </EffectComposer>
          )}
          <ReadySignal />
        </Suspense>
      </Canvas>
    </div>
  );
}
