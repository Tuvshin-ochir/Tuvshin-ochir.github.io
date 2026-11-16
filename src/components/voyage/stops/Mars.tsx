"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useLang } from "@/lib/i18n";
import { openProject } from "@/lib/project-store";
import { products, profile, ui, type Project } from "@/data/content";
import { cn } from "@/lib/cn";
import { Cover } from "../../ui/Cover";
import { Fact, Ghost, Lines, PlanetSlot, Stop, StopTag, card, delay, h2, pad } from "../parts";

function ProductCard({ p, i }: { p: Project; i: number }) {
  const { t } = useLang();
  const tilt = useRef<HTMLDivElement>(null);

  // 3D tilt + glare on fine pointers
  useEffect(() => {
    const el = tilt.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      ry((x - 0.5) * 8);
      rx(-(y - 0.5) * 8);
      el.style.setProperty("--gx", `${x * 100}%`);
      el.style.setProperty("--gy", `${y * 100}%`);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const extra = p.stack.length - 4;
  return (
    <div data-reveal className="shrink-0 [perspective:1400px] hz:w-[clamp(300px,25vw,440px)]">
      <article data-r style={delay(0.05 * (i % 3))} className="group/p">
        <button onClick={() => openProject(p.slug)} data-cursor={t(ui.work.open)} aria-label={`${t(p.title)} — ${t(ui.work.open)}`} className="block w-full text-left">
          <div ref={tilt} className={cn(card, "relative overflow-hidden transition-colors duration-500 group-hover/p:border-white/25")}>
            <div className="relative aspect-[16/11] overflow-hidden">
              <Cover project={p} className="size-full transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover/p:scale-[1.05]" />
              <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]">{t(p.category)}</span>
              <span className="absolute right-4 top-4 font-mono text-[11px] text-white/70">{pad(i + 1)}</span>
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/p:opacity-100"
                style={{ background: "radial-gradient(480px circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.14), transparent 45%)" }}
              />
            </div>
            <div className="flex flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight hz:text-2xl">{t(p.title)}</h3>
                  <p className="mt-1.5 text-[15px] text-fg/65">{t(p.tagline)}</p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover/p:-rotate-45 group-hover/p:border-gold group-hover/p:bg-gold group-hover/p:text-black">
                  →
                </span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {p.stack.slice(0, 4).map((s) => (
                  <li key={s} className="rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] text-fg/70">
                    {s}
                  </li>
                ))}
                {extra > 0 && <li className="rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] text-gold">+{extra}</li>}
              </ul>
            </div>
          </div>
        </button>
      </article>
    </div>
  );
}

// 04 · Mars — new worlds: the products I build. The cards keep running sideways.
export function MarsStop() {
  const { t } = useLang();
  return (
    <Stop index={4} id="work" className="hz:gap-[4vw] hz:pl-[10vw] hz:pr-[9vw]">
      <Ghost index={4} className="bottom-[5vh] left-[4vw] text-[26vh]" />
      <PlanetSlot planet="mars" d="32vh" m="46vw" />
      <div className="relative z-10 mt-14 shrink-0 hz:mt-0 hz:w-[clamp(280px,22vw,380px)]">
        <StopTag index={4} />
        <Lines className={cn(h2, "mt-6")}>{t(ui.work.title)}</Lines>
        <p data-r style={delay(0.3)} className="mt-6 leading-relaxed text-fg/70">
          {t(ui.work.intro)}
        </p>
        <p data-r style={delay(0.4)} className="mt-6 hidden font-mono text-[11px] uppercase tracking-[0.22em] text-gold hz:block">
          {pad(products.length)} {t(ui.voyage.products)} →
        </p>
        <Fact index={4} className="mt-8" d={0.5} />
      </div>
      <div className="relative z-10 mt-10 flex flex-col gap-5 hz:mt-0 hz:flex-row hz:items-start hz:gap-6">
        {products.map((p, i) => (
          <ProductCard key={p.slug} p={p} i={i} />
        ))}
        <div data-reveal className="shrink-0">
          <a
            data-r
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            data-cursor="GitHub"
            className="group/g flex min-h-[280px] flex-col justify-between rounded-[20px] border border-dashed border-white/20 p-7 transition-colors duration-500 hover:border-gold hz:h-[clamp(380px,48vh,520px)] hz:w-[clamp(260px,20vw,340px)]"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">github.com/{profile.githubHandle}</span>
            <div>
              <h3 className="font-display text-3xl font-semibold tracking-tight">{t(ui.work.endTitle)}</h3>
              <p className="mt-3 text-fg/65">{t(ui.work.endBody)}</p>
            </div>
            <span className="grid size-14 place-items-center rounded-full bg-fg text-xl text-black transition-all duration-500 group-hover/g:rotate-45 group-hover/g:bg-gold">↗</span>
          </a>
        </div>
      </div>
    </Stop>
  );
}
