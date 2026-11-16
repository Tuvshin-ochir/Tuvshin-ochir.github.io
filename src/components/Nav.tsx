"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { onIntro } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { goToStop, useCurrentStop } from "@/lib/voyage";
import { journey, profile, ui } from "@/data/content";
import { Roll } from "./ui/Roll";
import { Clock } from "./ui/Clock";
import { cn } from "@/lib/cn";

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="relative flex rounded-full border border-line bg-bg/75 p-1 font-mono text-[10px] uppercase tracking-[0.15em]">
      <span
        className="absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-fg transition-transform duration-500 ease-[var(--ease-expo)]"
        style={{ transform: lang === "en" ? "translateX(0)" : "translateX(100%)" }}
      />
      {(["en", "mn"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn("relative z-10 w-9 rounded-full py-1 transition-colors duration-500", lang === l ? "text-black" : "text-fg/60 hover:text-fg")}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Nav() {
  const { t } = useLang();
  const cur = useCurrentStop();
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    gsap.set(bar.current, { yPercent: -130 });
    return onIntro(() => gsap.to(bar.current, { yPercent: 0, duration: 1.3, ease: "expo.out", delay: 0.8 }));
  }, []);

  useGSAP(
    () => {
      const m = menu.current;
      if (!m) return;
      if (open) {
        wasOpen.current = true;
        getLenis()?.stop();
        gsap.fromTo(m, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" });
        gsap.fromTo(m.querySelectorAll("[data-menu-item]"), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.04, delay: 0.3 });
      } else if (wasOpen.current) {
        wasOpen.current = false;
        getLenis()?.start();
        gsap.to(m, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "expo.inOut" });
      }
    },
    { dependencies: [open] },
  );

  const go = (i: number) => {
    if (open) {
      getLenis()?.start();
      setOpen(false);
    }
    goToStop(i);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div ref={bar} className="flex items-center justify-between gap-4 px-5 py-4 hz:px-10 hz:py-6">
        <button onClick={() => go(0)} className="group flex items-center gap-3" aria-label={profile.name.en}>
          <span className="grid size-9 place-items-center rounded-full border border-line bg-bg/75 font-display text-[10px] font-bold transition-colors duration-500 group-hover:border-gold group-hover:text-gold">
            {profile.initials}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-fg/70 sm:block">
            <Roll>{profile.first}</Roll>
          </span>
        </button>

        <div className="flex items-center gap-3">
          <Clock className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-muted xl:block" />
          <LangToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="stops-menu"
            className="rounded-full border border-line bg-bg/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors hover:border-fg"
          >
            {open ? t(ui.nav.close) : t(ui.nav.menu)}
          </button>
        </div>
      </div>

      <div
        id="stops-menu"
        ref={menu}
        className={cn("fixed inset-0 -z-10 flex flex-col justify-between overflow-y-auto bg-bg px-5 pb-8 pt-24 hz:px-10 hz:pt-28", !open && "pointer-events-none")}
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
        data-lenis-prevent
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{t(ui.voyage.stops)}</p>
          <nav className="mt-6 grid hz:grid-cols-2 hz:gap-x-16">
            {journey.map((s, i) => (
              <button key={i} onClick={() => go(i)} className="group overflow-hidden border-b border-line py-3 text-left hz:py-4">
                <span data-menu-item className="flex items-center gap-4">
                  <span className="w-6 font-mono text-xs text-gold">{String(i).padStart(2, "0")}</span>
                  <span className="size-3 shrink-0 rounded-full" style={{ background: s.color, boxShadow: `0 0 12px ${s.color}` }} />
                  <span
                    className={cn(
                      "font-display text-2xl font-semibold uppercase tracking-tight transition-all duration-500 group-hover:translate-x-2 group-hover:text-gold hz:text-4xl",
                      i === cur && "text-gold",
                    )}
                  >
                    {t(s.name)}
                  </span>
                  <span className="ml-auto font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">{t(s.section)}</span>
                </span>
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-2 overflow-hidden font-mono text-xs uppercase tracking-[0.2em] text-muted hz:flex-row hz:justify-between">
          <a data-menu-item href={`mailto:${profile.email}`} className="normal-case tracking-normal text-fg">
            {profile.email}
          </a>
          <Clock />
        </div>
      </div>
    </header>
  );
}
