"use client";

import { useLang } from "@/lib/i18n";
import { goToStop } from "@/lib/voyage";
import { profile, ui } from "@/data/content";
import { Fact, Lines, PlanetSlot, Stop, StopTag, delay } from "../parts";

// 00 · the Sun — where the voyage starts.
export function SunStop() {
  const { t } = useLang();
  return (
    <Stop index={0} id="top" className="min-h-[100svh] justify-end pb-20 pt-[58vw] hz:w-screen hz:justify-start hz:pb-0 hz:pl-[43vw] hz:pr-[5vw] hz:pt-0">
      <PlanetSlot
        planet="sun"
        d="150vh"
        m="150vw"
        className="absolute left-1/2 top-[-96vw] -translate-x-1/2 hz:left-[-92vh] hz:top-1/2 hz:-translate-y-1/2 hz:translate-x-0"
      />
      <h1 className="sr-only">
        {t(profile.name)} — {t(profile.role)}
      </h1>

      <div className="relative z-10 flex flex-col gap-6">
        <StopTag index={0} />
        <div data-r className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
          <span>( {t(ui.hero.eyebrow)} )</span>
          <span className="flex items-center gap-2 text-fg/60">
            <span className="text-[8px] text-gold">◆</span>
            {t(ui.hero.journey)}
          </span>
        </div>
        <Lines
          as="p"
          d={0.15}
          className="font-display text-[clamp(3rem,min(7.4vw,13vh),8.4rem)] font-extrabold uppercase leading-[0.86] tracking-tight"
        >
          Tuvshin-
          <br />
          Ochir
        </Lines>
        <Lines as="p" d={0.35} className="font-display text-[clamp(1.4rem,2.4vw,2.6rem)] font-semibold uppercase leading-none text-gold">
          {t(ui.hero.roleLine1)} {t(ui.hero.roleLine2)}
        </Lines>
        <div className="flex flex-col gap-8 hz:flex-row hz:items-end hz:gap-12">
          <p data-r style={delay(0.45)} className="max-w-md text-base leading-relaxed text-fg/75 hz:text-lg">
            {t(ui.hero.intro)}
          </p>
          <button
            data-r
            style={delay(0.55)}
            onClick={() => goToStop(1)}
            className="group flex w-fit shrink-0 items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em]"
          >
            <span className="grid size-14 place-items-center rounded-full border border-line text-lg transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-black">
              <span className="transition-transform duration-500 group-hover:translate-x-0.5 hz:inline-block">→</span>
            </span>
            {t(ui.voyage.launch)}
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <div data-r style={delay(0.6)} className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-fg/80">
            <span className="pulse-ring relative size-2 rounded-full bg-[#3DDC97] text-[#3DDC97]" />
            {t(ui.available)}
          </div>
          <Fact index={0} d={0.65} />
        </div>
      </div>
    </Stop>
  );
}
