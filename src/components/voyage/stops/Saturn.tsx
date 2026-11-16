"use client";

import { useLang } from "@/lib/i18n";
import { skills, ui } from "@/data/content";
import { cn } from "@/lib/cn";
import { Fact, Ghost, Lines, PlanetSlot, Stop, StopTag, delay, h2 } from "../parts";

// 06 · Saturn — rings of tools.
export function SaturnStop() {
  const { t } = useLang();
  return (
    <Stop index={6} id="skills" focus="end" className="hz:gap-[2vw] hz:pl-[4vw] hz:pr-[9vw]">
      <Ghost index={6} className="bottom-[5vh] left-[8vw] text-[26vh]" />
      {/* margins leave room for the rings */}
      <PlanetSlot planet="saturn" d="54vh" m="44vw" className="my-[18vw] hz:mx-[34vh] hz:my-0" />
      <div className="relative z-10 mt-6 hz:mt-0">
        <StopTag index={6} />
        <Lines className={cn(h2, "mt-6")}>{t(ui.skills.title)}</Lines>
        <p data-r style={delay(0.3)} className="mt-5 max-w-xl text-fg/65">
          {t(ui.skills.intro)}
        </p>
        <div className="mt-10 grid gap-8 hz:flex hz:gap-0">
          {skills.map((g, i) => (
            <div key={i} data-r style={delay(0.3 + i * 0.08)} className="hz:w-[clamp(190px,13.5vw,240px)] hz:border-l hz:border-line hz:px-6 hz:first:border-l-0 hz:first:pl-0">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                <span className="mr-2 text-gold">0{i + 1}</span>
                {t(g.group)}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-line bg-bg/75 px-3 py-1.5 text-[13px] transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Fact index={6} className="mt-10" d={0.8} />
      </div>
    </Stop>
  );
}
