"use client";

import { useLang } from "@/lib/i18n";
import { ui } from "@/data/content";
import { cn } from "@/lib/cn";
import { Fact, Ghost, Lines, PlanetSlot, Stop, StopTag, delay, h2 } from "../parts";

// 08 · Neptune — where it rains diamonds, and where the name is explained.
export function NeptuneStop() {
  const { t } = useLang();
  return (
    <Stop index={8} id="ochir" className="hz:gap-[6vw] hz:pl-[7vw] hz:pr-[9vw]">
      <Ghost index={8} className="bottom-[5vh] left-[4vw] text-[22vh]" />
      <div className="relative shrink-0 self-center">
        <PlanetSlot planet="neptune" d="56vh" m="62vw" />
        {/* the glass gem (Ochir = diamond) hovers in front of the planet */}
        <div aria-hidden data-anchor="gem" className="absolute -left-[2%] bottom-[4%] aspect-square w-[36%]" />
      </div>
      <div className="relative z-10 mt-14 hz:mt-0 hz:w-[min(42vw,700px)]">
        <StopTag index={8} />
        <Lines className={cn(h2, "mt-6")}>{t(ui.ochir.title)}</Lines>
        <p data-r style={delay(0.3)} className="mt-6 text-base leading-relaxed text-fg/75 hz:text-[17px]">
          {t(ui.ochir.body)}
        </p>
        <dl data-r style={delay(0.45)} className="mt-10 border-t border-line pt-7">
          <dt className="flex items-baseline gap-4">
            <span className="font-display text-5xl font-bold tracking-tight text-gold">{t(ui.ochir.term)}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">/ o·chir /</span>
          </dt>
          <dd className="mt-3 text-fg/70">{t(ui.ochir.definition)}</dd>
        </dl>
        <Fact index={8} className="mt-8" d={0.6} />
      </div>
    </Stop>
  );
}
