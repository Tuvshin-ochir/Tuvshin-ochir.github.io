"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { fireIntro, scene } from "@/lib/store";
import { profile, ui } from "@/data/content";
import { useLang } from "@/lib/i18n";

export function Loader() {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const { t } = useLang();

  useGSAP(
    () => {
      const counter = { v: 0 };
      const render = () => {
        const v = Math.round(counter.v);
        if (count.current) count.current.textContent = String(v).padStart(3, "0");
        if (bar.current) bar.current.style.transform = `scaleX(${counter.v / 100})`;
      };
      const started = performance.now();
      const fill = gsap.to(counter, { v: 86, duration: 1.8, ease: "power2.inOut", onUpdate: render });

      const exit = () => {
        const tl = gsap.timeline({ onComplete: () => setDone(true) });
        tl.to(counter, { v: 100, duration: 0.45, ease: "power2.out", onUpdate: render })
          .to("[data-loader-fade]", { yPercent: -110, opacity: 0, duration: 0.6, ease: "expo.in", stagger: 0.04 }, "+=0.1")
          .add(() => fireIntro(), "-=0.15")
          .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.15, ease: "expo.inOut" }, "-=0.35");
      };

      const id = window.setInterval(() => {
        const elapsed = performance.now() - started;
        if ((scene.ready && elapsed > 1900) || elapsed > 7000) {
          window.clearInterval(id);
          fill.kill();
          exit();
        }
      }, 100);
      return () => window.clearInterval(id);
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg p-5 md:p-10"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-live="polite"
    >
      <div className="flex justify-between overflow-hidden font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
        <span data-loader-fade>{profile.first}</span>
        <span data-loader-fade>{t(ui.hero.eyebrow)}</span>
      </div>
      <div className="overflow-hidden">
        <span
          ref={count}
          data-loader-fade
          className="block font-display text-[28vw] font-bold leading-[0.85] tracking-tighter text-fg md:text-[18vw]"
        >
          000
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex justify-between overflow-hidden font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
          <span data-loader-fade>{t(ui.loader)}</span>
          <span data-loader-fade>{t(profile.location)}</span>
        </div>
        <div className="h-px w-full bg-line">
          <div ref={bar} className="h-full origin-left bg-gold" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </div>
  );
}
