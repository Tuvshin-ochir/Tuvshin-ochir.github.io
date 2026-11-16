"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useLang } from "@/lib/i18n";
import { onReveal } from "@/lib/voyage";
import { profile, ui } from "@/data/content";
import { Fact, Ghost, Lines, PlanetSlot, Stop, StopTag, delay } from "../parts";

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const stop = el?.closest<HTMLElement>("[data-stop]");
    if (!el || !stop) return;
    return onReveal(stop, () => {
      const o = { v: 0 };
      gsap.to(o, { v: to, duration: 2.2, delay: 0.4, ease: "power3.out", onUpdate: () => (el.textContent = String(Math.round(o.v))) });
    });
  }, [to]);
  return <span ref={ref}>{to}</span>;
}

// 01 · Mercury — about me.
export function MercuryStop() {
  const { t } = useLang();
  return (
    <Stop index={1} id="about" className="hz:gap-[6vw] hz:pl-[10vw] hz:pr-[8vw]">
      <Ghost index={1} className="bottom-[7vh] left-[6vw] text-[26vh]" />
      <PlanetSlot planet="mercury" d="27vh" m="40vw" />
      <div className="relative z-10 mt-14 hz:mt-0 hz:w-[min(50vw,880px)]">
        <div className="flex items-center gap-4">
          {profile.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img data-r src={profile.photo} alt={t(profile.name)} className="size-14 rounded-full border border-line object-cover grayscale" />
          )}
          <StopTag index={1} />
        </div>
        <Lines as="p" className="mt-7 font-display text-[clamp(1.3rem,min(1.85vw,3.4vh),2.2rem)] font-medium leading-[1.26] tracking-tight">
          {t(ui.about.statement)}
        </Lines>
        <div className="mt-10 grid grid-cols-2 gap-y-8 border-t border-line pt-7 hz:grid-cols-4">
          {ui.about.stats.map((s, i) => (
            <div key={i} data-r style={delay(0.35 + i * 0.07)} className="pr-4">
              <p className="font-display text-5xl font-semibold tracking-tight hz:text-[clamp(2.4rem,min(3.4vw,6.4vh),4rem)]">
                <Count to={s.value} />
                <span className="text-gold">{s.suffix}</span>
              </p>
              <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">{t(s.label)}</p>
            </div>
          ))}
        </div>
        <Fact index={1} className="mt-10" d={0.7} />
      </div>
    </Stop>
  );
}
