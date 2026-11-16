"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useLang } from "@/lib/i18n";
import { journey } from "@/data/content";

type Props = {
  index?: string;
  children: ReactNode;
  className?: string;
  /** journey stop (planet) this section lives on */
  stop?: number;
};

export function SectionLabel({ index, children, className, stop }: Props) {
  const { t } = useLang();
  const planet = stop !== undefined ? journey[stop] : undefined;
  return (
    <div className={cn("flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted", className)}>
      {index && <span className="text-gold">({index})</span>}
      <span>{children}</span>
      <span className="h-px flex-1 bg-line" />
      {planet && (
        <span className="flex items-center gap-2.5 text-fg/55">
          <span className="size-2 rounded-full" style={{ background: planet.color, boxShadow: `0 0 10px ${planet.color}` }} />
          {t(planet.name)}
          <span className="hidden text-muted lg:inline">· {t(planet.fact)}</span>
        </span>
      )}
    </div>
  );
}
