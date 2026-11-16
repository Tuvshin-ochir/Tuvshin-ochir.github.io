"use client";

import { useLang } from "@/lib/i18n";
import { ui } from "@/data/content";
import { cn } from "@/lib/cn";
import { Fact, Ghost, Lines, PlanetSlot, Stop, StopTag, card, delay, h2 } from "../parts";

function Icon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "shield")
    return (
      <svg viewBox="0 0 32 32" className="size-9" {...common}>
        <path d="M16 3 5 7v8c0 7 4.6 11.6 11 14 6.4-2.4 11-7 11-14V7L16 3Z" />
        <path d="m11 16 3.5 3.5L21 13" />
      </svg>
    );
  if (name === "spark")
    return (
      <svg viewBox="0 0 32 32" className="size-9" {...common}>
        <path d="M16 3v6M16 23v6M3 16h6M23 16h6M7 7l4 4M21 21l4 4M25 7l-4 4M11 21l-4 4" />
        <circle cx="16" cy="16" r="3" />
      </svg>
    );
  return (
    <svg viewBox="0 0 32 32" className="size-9" {...common}>
      <path d="m16 4 12 6-12 6-12-6 12-6Z" />
      <path d="m4 16 12 6 12-6M4 22l12 6 12-6" />
    </svg>
  );
}

// 02 · Venus — how I work.
export function VenusStop() {
  const { t } = useLang();
  return (
    <Stop index={2} id="principles" className="hz:gap-[4vw] hz:pl-[6vw] hz:pr-[6vw]">
      <Ghost index={2} className="bottom-[6vh] left-[4vw] text-[26vh]" />
      <PlanetSlot planet="venus" d="36vh" m="52vw" />
      <div className="relative z-10 mt-14 hz:mt-0">
        <StopTag index={2} />
        <Lines className={cn(h2, "mt-6 hz:max-w-[54vw]")}>{t(ui.principles.title)}</Lines>
        <div className="mt-9 grid gap-4 hz:w-[min(56vw,1000px)] hz:grid-cols-3">
          {ui.about.principles.map((p, i) => (
            <article key={i} data-r style={delay(0.25 + i * 0.1)} className={cn(card, "group/c relative overflow-hidden p-6 transition-colors duration-500 hover:border-gold/40 hz:p-7")}>
              <span className="pointer-events-none absolute -bottom-24 -right-24 size-56 rounded-full bg-gold/20 opacity-0 blur-3xl transition-opacity duration-700 group-hover/c:opacity-100" />
              <div className="flex items-start justify-between text-gold">
                <Icon name={p.icon} />
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-xl font-semibold hz:text-[clamp(1.2rem,1.6vw,1.6rem)]">{t(p.title)}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-fg/65">{t(p.body)}</p>
            </article>
          ))}
        </div>
        <Fact index={2} className="mt-8" d={0.6} />
      </div>
    </Stop>
  );
}
