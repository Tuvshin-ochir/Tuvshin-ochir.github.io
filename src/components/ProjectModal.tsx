"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { openProject, useOpenProject } from "@/lib/project-store";
import { useLang } from "@/lib/i18n";
import { allProjects, ui } from "@/data/content";
import { Cover } from "./ui/Cover";
import { SectionLabel } from "./ui/SectionLabel";

const pad = (n: number) => String(n).padStart(2, "0");

export function ProjectModal() {
  const slug = useOpenProject();
  const { t } = useLang();
  const [shown, setShown] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const isOpen = useRef(false);
  const opening = useRef(false);
  const lastFocus = useRef<Element | null>(null);

  // open / swap / close
  useEffect(() => {
    if (slug && !isOpen.current) {
      isOpen.current = true;
      opening.current = true;
      lastFocus.current = document.activeElement;
      getLenis()?.stop();
      setShown(slug);
    } else if (slug && isOpen.current && slug !== shown) {
      gsap.to(content.current, {
        opacity: 0,
        y: -24,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          if (scroller.current) scroller.current.scrollTop = 0;
          setShown(slug);
        },
      });
    } else if (!slug && isOpen.current) {
      gsap.to(root.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.9,
        ease: "expo.inOut",
        onComplete: () => {
          isOpen.current = false;
          setShown(null);
          getLenis()?.start();
          (lastFocus.current as HTMLElement | null)?.focus?.({ preventScroll: true });
        },
      });
    }
  }, [slug, shown]);

  // animate content in whenever a project is shown
  useLayoutEffect(() => {
    if (!shown || !root.current || !content.current) return;
    const items = content.current.querySelectorAll("[data-m]");
    gsap.set(content.current, { opacity: 1, y: 0 });
    if (opening.current) {
      opening.current = false;
      gsap.fromTo(root.current, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.inOut" });
      gsap.fromTo(items, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.05, delay: 0.45 });
      closeBtn.current?.focus({ preventScroll: true });
    } else {
      gsap.fromTo(items, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.04 });
    }
  }, [shown]);

  const idx = shown ? allProjects.findIndex((p) => p.slug === shown) : -1;
  const p = idx >= 0 ? allProjects[idx] : null;
  const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(idx + 1) % allProjects.length];

  useEffect(() => {
    if (!shown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") openProject(null);
      if (e.key === "ArrowRight") openProject(next.slug);
      if (e.key === "ArrowLeft") openProject(prev.slug);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shown, next, prev]);

  if (!p) return null;

  const meta = [
    { k: t(ui.modal.role), v: t(p.role) },
    { k: p.org ? t(ui.modal.org) : t(ui.modal.year), v: p.org ?? p.year ?? "—" },
    { k: t(ui.modal.type), v: t(p.category) },
  ];

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={t(p.title)}
      className="fixed inset-0 z-[80] bg-bg"
      style={{ clipPath: "inset(100% 0% 0% 0%)" }}
    >
      <div ref={scroller} data-lenis-prevent className="h-full overflow-y-auto overscroll-contain">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/75 px-5 py-4 backdrop-blur-md md:px-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            <span className="text-gold">{pad(idx + 1)}</span> / {pad(allProjects.length)} — {t(p.category)}
          </span>
          <button
            ref={closeBtn}
            onClick={() => openProject(null)}
            data-cursor={t(ui.modal.close)}
            className="group flex items-center gap-3 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-fg"
          >
            {t(ui.modal.close)}
            <span className="relative block size-3">
              <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 rotate-45 bg-current transition-transform duration-500 group-hover:rotate-[135deg]" />
              <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 -rotate-45 bg-current transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </button>
        </div>

        <div ref={content} className="mx-auto max-w-[1400px] px-5 pb-20 pt-10 md:px-10 md:pt-16">
          <p data-m className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold">
            {p.kind === "product" ? t(ui.work.label) : t(ui.index.label)}
          </p>
          <h2 data-m className="mt-4 font-display text-[clamp(2.4rem,8vw,7.5rem)] font-bold leading-[0.95] tracking-tight">
            {t(p.title)}
          </h2>
          <p data-m className="mt-5 max-w-3xl text-lg text-fg/70 md:text-2xl">
            {t(p.tagline)}
          </p>

          <div data-m className="mt-10 grid grid-cols-2 gap-6 border-y border-line py-6 md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.k}>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{m.k}</p>
                <p className="mt-2 text-sm md:text-base">{m.v}</p>
              </div>
            ))}
            <div className="col-span-2 flex flex-wrap items-end gap-2 md:col-span-1 md:justify-end">
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor={t(ui.modal.visit)}
                  className="rounded-full bg-fg px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-black transition-colors hover:bg-gold"
                >
                  {t(ui.modal.visit)} ↗
                </a>
              )}
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="GitHub"
                  className="rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors hover:border-fg"
                >
                  {t(ui.modal.code)} ↗
                </a>
              )}
            </div>
          </div>

          <div data-m className="mt-10 overflow-hidden rounded-2xl border border-line">
            <Cover project={p} className="aspect-[4/3] w-full md:aspect-[16/9]" />
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-10">
            <div data-m className="md:col-span-4">
              <SectionLabel index="01">{t(ui.modal.concept)}</SectionLabel>
            </div>
            <p data-m className="text-xl leading-relaxed text-fg/90 md:col-span-8 md:text-[1.7rem] md:leading-[1.45]">
              {t(p.concept)}
            </p>
          </div>

          {p.highlights.length > 0 && (
            <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-10">
              <div data-m className="md:col-span-4">
                <SectionLabel index="02">{t(ui.modal.highlights)}</SectionLabel>
              </div>
              <ol className="divide-y divide-line border-y border-line md:col-span-8">
                {p.highlights.map((h, i) => (
                  <li data-m key={i} className="flex gap-6 py-5">
                    <span className="pt-1 font-mono text-xs text-gold">{pad(i + 1)}</span>
                    <span className="text-base md:text-lg">{t(h)}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-10">
            <div data-m className="md:col-span-4">
              <SectionLabel index={p.highlights.length ? "03" : "02"}>{t(ui.modal.stack)}</SectionLabel>
            </div>
            <ul data-m className="flex flex-wrap gap-2 md:col-span-8">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full border border-line px-4 py-2 font-mono text-xs text-fg/85">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div data-m className="mt-24 grid grid-cols-2 border-t border-line">
            <button
              onClick={() => openProject(prev.slug)}
              data-cursor={t(ui.modal.prev)}
              className="group flex flex-col items-start gap-2 border-r border-line py-8 pr-4 text-left"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">← {t(ui.modal.prev)}</span>
              <span className="font-display text-lg font-semibold transition-colors group-hover:text-gold md:text-3xl">{t(prev.title)}</span>
            </button>
            <button
              onClick={() => openProject(next.slug)}
              data-cursor={t(ui.modal.next)}
              className="group flex flex-col items-end gap-2 py-8 pl-4 text-right"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{t(ui.modal.next)} →</span>
              <span className="font-display text-lg font-semibold transition-colors group-hover:text-gold md:text-3xl">{t(next.title)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
