"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "@/lib/gsap";
import { useLang } from "@/lib/i18n";
import { openProject } from "@/lib/project-store";
import { professional, ui } from "@/data/content";
import { cn } from "@/lib/cn";
import { Cover } from "../../ui/Cover";
import { Fact, Ghost, Lines, PlanetSlot, Stop, StopTag, delay, h2, pad } from "../parts";

const domain = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

// 05 · Jupiter — the giant: work shipped for companies and clients.
export function JupiterStop() {
  const { t } = useLang();
  const preview = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(-1);
  // the track is transformed, so a fixed child would be fixed to the track — portal it out
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => setHost(document.body), []);

  // cover preview that trails the pointer
  useEffect(() => {
    const el = preview.current;
    if (!host || !el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    gsap.set(el, { xPercent: -50, yPercent: -110, scale: 0.6, autoAlpha: 0 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [host]);
  useEffect(() => {
    if (!preview.current || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    gsap.to(preview.current, { scale: hover >= 0 ? 1 : 0.6, autoAlpha: hover >= 0 ? 1 : 0, duration: 0.5, ease: "expo.out" });
  }, [hover]);

  return (
    <Stop index={5} id="projects" focus="end" className="hz:gap-[5vw] hz:pl-[5vw] hz:pr-[9vw]">
      <Ghost index={5} className="bottom-[5vh] left-[30vw] text-[26vh]" />
      <PlanetSlot planet="jupiter" d="120vh" m="118vw" />
      <div className="relative z-10 mt-14 hz:mt-0">
        <StopTag index={5} />
        <Lines className={cn(h2, "mt-6 hz:max-w-[52vw]")}>{t(ui.index.title)}</Lines>
        <ul onPointerLeave={() => setHover(-1)} className="mt-10 grid hz:grid-flow-col hz:grid-rows-5 hz:gap-x-10 hz:[grid-auto-columns:clamp(250px,19vw,330px)]">
          {professional.map((p, i) => (
            <li key={p.slug} data-r style={delay(0.2 + i * 0.035)}>
              <button
                onClick={() => openProject(p.slug)}
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(-1)}
                className="group/r flex w-full items-baseline gap-4 border-b border-line py-[clamp(10px,1.6vh,16px)] text-left"
              >
                <span className="font-mono text-[10.5px] text-muted">{pad(i + 1)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-[clamp(1rem,1.25vw,1.3rem)] font-semibold tracking-tight transition-all duration-500 ease-[var(--ease-expo)] group-hover/r:translate-x-1.5 group-hover/r:text-gold">
                    {t(p.title)}
                  </span>
                  <span className="mt-1 block truncate font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {t(p.category)} · {p.url ? domain(p.url) : (p.org ?? "—")}
                  </span>
                </span>
                <span className="text-sm transition-transform duration-500 group-hover/r:-rotate-45">↗</span>
              </button>
            </li>
          ))}
        </ul>
        <Fact index={5} className="mt-8" d={0.7} />
      </div>
      {host &&
        createPortal(
      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[4/3] w-[320px] overflow-hidden rounded-xl border border-white/10 shadow-2xl hz:block"
        style={{ visibility: "hidden" }}
      >
        {professional.map((p, i) => (
          <div key={p.slug} className="absolute inset-0 transition-opacity duration-300" style={{ opacity: hover === i ? 1 : 0 }}>
            <Cover project={p} className="size-full" />
          </div>
        ))}
      </div>,
          host,
        )}
    </Stop>
  );
}
