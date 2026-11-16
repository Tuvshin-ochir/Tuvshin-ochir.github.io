"use client";

import { useLang } from "@/lib/i18n";
import { interests, languages, ui } from "@/data/content";
import { cn } from "@/lib/cn";
import { Fact, Ghost, Lines, PlanetSlot, Stop, StopTag, delay, h2 } from "../parts";

// 07 · Uranus — the planet that rolls on its side: life off screen.
export function UranusStop() {
  const { t } = useLang();
  return (
    <Stop index={7} id="offscreen" className="hz:gap-[6vw] hz:pl-[6vw] hz:pr-[9vw]">
      <Ghost index={7} className="bottom-[5vh] left-[4vw] text-[22vh]" />
      <PlanetSlot planet="uranus" d="56vh" m="62vw" />
      <div className="relative z-10 mt-14 hz:mt-0 hz:w-[min(44vw,720px)]">
        <StopTag index={7} />
        <Lines className={cn(h2, "mt-6")}>{t(ui.offscreen.title)}</Lines>
        <p data-r style={delay(0.3)} className="mt-5 max-w-xl text-fg/65">
          {t(ui.offscreen.intro)}
        </p>
        <div className="mt-10 grid gap-10 sm:grid-cols-2">
          <div data-r style={delay(0.4)}>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
              <span className="mr-2 text-gold">01</span>
              {t(ui.skills.languages)}
            </p>
            <ul className="mt-4">
              {languages.map((l) => (
                <li key={l.name.en} className="flex items-baseline justify-between border-b border-line py-4">
                  <span className="font-display text-xl font-semibold tracking-tight">{t(l.name)}</span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-muted">{t(l.level)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-r style={delay(0.5)}>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
              <span className="mr-2 text-gold">02</span>
              {t(ui.skills.interests)}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {interests.map((i) => (
                <li key={i.en} className="rounded-full border border-line bg-bg/75 px-5 py-2.5 text-fg/85">
                  {t(i)}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Fact index={7} className="mt-10" d={0.7} />
      </div>
    </Stop>
  );
}
