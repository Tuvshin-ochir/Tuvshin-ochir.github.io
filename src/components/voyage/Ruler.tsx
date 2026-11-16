"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { hasIntroFired, onIntro } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { goToStop, lightTime, useCurrentStop, voyage } from "@/lib/voyage";
import { journey, ui } from "@/data/content";
import { cn } from "@/lib/cn";

// Log scale from the Sun (0.1 AU) to Pluto (39.5 AU).
const pos = (au: number) => Math.log(Math.max(au, 0.1) / 0.1) / Math.log(39.5 / 0.1);
const pad = (n: number) => String(n).padStart(2, "0");

/** Distance ruler across the top: where you are between the Sun and Pluto. */
export function Ruler() {
  const { t, lang } = useLang();
  const cur = useCurrentStop();
  const root = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    gsap.set(root.current, { autoAlpha: 0, y: -12 });
    return onIntro(() => gsap.to(root.current, { autoAlpha: 1, y: 0, duration: 1.2, delay: 1.1, ease: "expo.out" }));
  }, []);

  useEffect(() => {
    let last = "";
    const tick = () => {
      const p = pos(voyage.au) * (voyage.au < 0.1 ? voyage.au / 0.1 : 1);
      if (marker.current) marker.current.style.left = `${p * 100}%`;
      if (fill.current) fill.current.style.transform = `scaleX(${p})`;
      const text = `${ui.voyage.fromSun[lang]} ${voyage.au.toFixed(2)} AU · ${ui.voyage.light[lang]} ${lightTime(voyage.au, lang)}`;
      if (text !== last && readout.current) {
        readout.current.textContent = text;
        last = text;
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [lang]);

  return (
    <div ref={root} className="pointer-events-none fixed inset-x-0 top-0 z-40 hidden hz:block" style={{ visibility: hasIntroFired() ? "visible" : "hidden" }}>
      <div className="absolute inset-x-0 top-0 h-[150px] bg-gradient-to-b from-bg via-bg/70 to-transparent" />
      <p ref={readout} className="absolute left-1/2 top-[34px] -translate-x-1/2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em] text-muted" />
      <div className="absolute left-10 right-10 top-[96px] h-px bg-white/14">
        <div ref={fill} className="absolute inset-0 origin-left bg-gold/80" style={{ transform: "scaleX(0)" }} />
        {journey.map((s, i) => (
          <button
            key={i}
            onClick={() => goToStop(i)}
            className="group pointer-events-auto absolute top-0 -translate-x-1/2"
            style={{ left: `${(i === 0 ? 0 : pos(s.auNum)) * 100}%` }}
            aria-label={t(s.name)}
          >
            <span className={cn("absolute left-1/2 top-[-5px] h-[11px] w-px -translate-x-1/2 transition-colors", i === cur ? "bg-gold" : "bg-white/30 group-hover:bg-fg")} />
            <span
              className={cn(
                "absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9.5px] uppercase tracking-[0.2em] transition-colors duration-300",
                i % 2 ? "top-[-26px]" : "top-[12px]",
                i === cur ? "text-gold" : "text-muted/80 group-hover:text-fg",
              )}
            >
              {i === cur ? `${pad(i)} ${t(s.name)}` : t(s.name)}
            </span>
          </button>
        ))}
        <div ref={marker} className="absolute top-0 size-[10px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold shadow-[0_0_12px_#f2c14e]" />
      </div>
    </div>
  );
}

/** Bottom bar: stop counter, one segment per planet, scroll hint. */
export function Progress() {
  const { t } = useLang();
  const cur = useCurrentStop();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.set(root.current, { autoAlpha: 0, y: 12 });
    return onIntro(() => gsap.to(root.current, { autoAlpha: 1, y: 0, duration: 1.2, delay: 1.2, ease: "expo.out" }));
  }, []);
  return (
    <div ref={root} className="fixed inset-x-10 bottom-6 z-40 hidden items-center gap-6 hz:flex" style={{ visibility: "hidden" }}>
      <div className="pointer-events-none absolute -bottom-6 -left-10 -right-10 -z-10 h-[110px] bg-gradient-to-t from-bg/90 to-transparent" />
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] tabular-nums">
        {pad(cur)} <span className="text-muted">/ 09</span>
      </span>
      <div className="flex flex-1 gap-1.5">
        {journey.slice(1).map((s, k) => {
          const i = k + 1;
          return (
            <button key={i} onClick={() => goToStop(i)} aria-label={t(s.name)} className="group flex-1 py-3">
              <span
                className="block h-[3px] rounded-full transition-colors duration-500"
                style={{ background: i < cur ? "rgba(242,193,78,.5)" : i === cur ? "#f2c14e" : "rgba(255,255,255,.12)" }}
              />
            </button>
          );
        })}
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{t(ui.voyage.scroll)} →</span>
    </div>
  );
}
