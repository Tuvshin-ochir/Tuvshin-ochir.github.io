"use client";

import { useLang } from "@/lib/i18n";
import { experience, ui } from "@/data/content";
import { cn } from "@/lib/cn";
import { Fact, Ghost, Lines, PlanetSlot, Stop, StopTag, delay, h2 } from "../parts";

// 03 · Earth — home, and where I've worked. A timeline that runs with the voyage.
export function EarthStop() {
  const { t } = useLang();
  return (
    <Stop index={3} id="experience" className="hz:gap-[4vw] hz:pl-[6vw] hz:pr-[6vw]">
      <Ghost index={3} className="bottom-[6vh] left-[4vw] text-[26vh]" />
      <PlanetSlot planet="earth" d="38vh" m="66vw" />
      <div className="relative z-10 mt-14 hz:mt-0">
        <StopTag index={3} />
        <Lines className={cn(h2, "mt-6 hz:max-w-[48vw]")}>{t(ui.experience.title)}</Lines>
        <ol className="relative mt-10 grid gap-10 hz:flex hz:gap-0">
          <span aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-white/15 hz:block" />
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 hidden h-px origin-left scale-x-0 bg-gold transition-transform delay-300 duration-[2s] ease-[var(--ease-expo)] group-data-[in]:scale-x-100 hz:block"
          />
          {experience.map((e, i) => (
            <li key={i} data-r style={delay(0.3 + i * 0.1)} className="relative hz:w-[clamp(230px,17.5vw,310px)] hz:pr-6 hz:pt-8">
              <span aria-hidden className="absolute -top-[5px] left-0 hidden size-[11px] rounded-full border border-gold bg-bg hz:block" />
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-gold">{t(e.period)}</p>
              <h3 className="mt-3 font-display text-lg font-semibold tracking-tight hz:text-xl">{t(e.role)}</h3>
              <p className="mt-1 text-fg/55">{t(e.org)}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-fg/72">{t(e.body)}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {e.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-fg/65">
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <Fact index={3} className="mt-8" d={0.8} />
      </div>
    </Stop>
  );
}
