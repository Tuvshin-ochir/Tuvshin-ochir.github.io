"use client";

import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { SplitText, useGSAP } from "@/lib/gsap";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { journey } from "@/data/content";

export const pad = (n: number) => String(n).padStart(2, "0");
export const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** One stop of the voyage. `group` lets children react to data-in. */
export function Stop({ index, id, className, children, focus }: { index: number; id: string; className?: string; children: ReactNode; focus?: "end" }) {
  return (
    <section
      id={id}
      data-stop={index}
      data-focus={focus}
      className={cn("group relative flex shrink-0 flex-col px-5 py-24 hz:h-full hz:flex-row hz:items-center hz:pb-[clamp(64px,9vh,96px)] hz:pt-[clamp(118px,15vh,150px)]", className)}
    >
      {children}
    </section>
  );
}

/** Empty square the WebGL planet is drawn over. Sizes: `d` on desktop (vh), `m` on phones (vw). */
export function PlanetSlot({ planet, d, m, className, style }: { planet: string; d: string; m: string; className?: string; style?: CSSProperties }) {
  return (
    <div
      aria-hidden
      data-anchor={planet}
      className={cn("aspect-square shrink-0 self-center w-[var(--m)] hz:w-[var(--d)]", className)}
      style={{ "--d": d, "--m": m, ...style } as CSSProperties}
    />
  );
}

/** "03 ● Earth · 1.00 AU · Experience" */
export function StopTag({ index, className }: { index: number; className?: string }) {
  const { t } = useLang();
  const s = journey[index];
  return (
    <div data-r className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.22em]", className)}>
      <span className="text-gold">{pad(index)}</span>
      <span className="size-2 rounded-full" style={{ background: s.color, boxShadow: `0 0 10px ${s.color}` }} />
      <span className="text-fg">{t(s.name)}</span>
      <span className="text-muted">· {s.au}</span>
      <span className="text-muted">· {t(s.section)}</span>
    </div>
  );
}

/** Planet fact, signed off with a diamond. */
export function Fact({ index, className, d = 0.5 }: { index: number; className?: string; d?: number }) {
  const { t } = useLang();
  return (
    <p data-r style={delay(d)} className={cn("flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted", className)}>
      <span className="text-[8px] text-gold">◆</span>
      {t(journey[index].fact)}
    </p>
  );
}

/** Huge outlined planet name behind the stop (desktop). */
export function Ghost({ index, className }: { index: number; className?: string }) {
  const { t } = useLang();
  return (
    <span aria-hidden className={cn("ghost absolute hidden font-display font-extrabold uppercase leading-none hz:block", className)}>
      {t(journey[index].name)}
    </span>
  );
}

/** Text split into masked lines that rise in when the stop is revealed. */
export function Lines({ as: Tag = "h2", className, children, d = 0.1 }: { as?: ElementType; className?: string; children: ReactNode; d?: number }) {
  const ref = useRef<HTMLElement>(null);
  const { lang } = useLang();
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit(self) {
          self.lines.forEach((l, i) => {
            l.setAttribute("data-line", "");
            (l as HTMLElement).style.setProperty("--d", `${d + i * 0.08}s`);
          });
        },
      });
      return () => split.revert();
    },
    { scope: ref, dependencies: [lang], revertOnUpdate: true },
  );
  return (
    <Tag key={lang} ref={ref} className={className}>
      {children}
    </Tag>
  );
}

export const card = "rounded-[20px] border border-line bg-bg-2/90";
export const h2 = "font-display text-[clamp(1.8rem,min(3vw,5.4vh),3.6rem)] font-bold uppercase leading-[0.95] tracking-tight";
