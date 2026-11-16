"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { scene } from "@/lib/store";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  // pointer position for the 3D scene (all devices)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      scene.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      scene.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    setEnabled(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current || !label.current) return;
    const d = dot.current;
    const r = ring.current;
    const l = label.current;
    document.documentElement.classList.add("has-cursor");
    gsap.set([d, r], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const dx = gsap.quickTo(d, "x", { duration: 0.1, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.1, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3" });

    let current: Element | null = null;

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const over = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest("[data-cursor], a, button") ?? null;
      if (target === current) return;
      current = target;
      const text = target?.getAttribute("data-cursor") ?? "";
      if (target && text) {
        l.textContent = text;
        gsap.to(r, { width: 96, height: 96, backgroundColor: "#f2c14e", borderColor: "#f2c14e", duration: 0.5, ease: "expo.out" });
        gsap.to(l, { opacity: 1, scale: 1, duration: 0.4, ease: "expo.out" });
        gsap.to(d, { scale: 0, duration: 0.3 });
      } else if (target) {
        gsap.to(r, { width: 64, height: 64, backgroundColor: "rgba(236,232,223,0.08)", borderColor: "rgba(236,232,223,0.6)", duration: 0.5, ease: "expo.out" });
        gsap.to(l, { opacity: 0, scale: 0.6, duration: 0.2 });
        gsap.to(d, { scale: 0.6, duration: 0.3 });
      } else {
        gsap.to(r, { width: 36, height: 36, backgroundColor: "rgba(236,232,223,0)", borderColor: "rgba(236,232,223,0.35)", duration: 0.5, ease: "expo.out" });
        gsap.to(l, { opacity: 0, scale: 0.6, duration: 0.2 });
        gsap.to(d, { scale: 1, duration: 0.3 });
      }
    };

    const down = () => gsap.to(r, { scale: 0.85, duration: 0.2 });
    const up = () => gsap.to(r, { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.4)" });
    const leave = () => gsap.to([d, r], { opacity: 0, duration: 0.3 });
    const enter = () => gsap.to([d, r], { opacity: 1, duration: 0.3 });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[95] grid h-9 w-9 place-items-center rounded-full border border-fg/35"
      >
        <span ref={label} className="scale-50 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-black opacity-0" />
      </div>
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[96] h-1.5 w-1.5 rounded-full bg-fg" />
    </>
  );
}
