"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { goToStop } from "@/lib/voyage";
import { profile, ui } from "@/data/content";
import { Magnetic } from "../../ui/Magnetic";
import { Clock } from "../../ui/Clock";
import { Roll } from "../../ui/Roll";
import { Fact, Ghost, Lines, PlanetSlot, Stop, StopTag, delay } from "../parts";

// 09 · Pluto — the edge of the system. Say hello.
export function PlutoStop() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <Stop index={9} id="contact" className="hz:gap-[6vw] hz:pl-[9vw] hz:pr-[6vw]">
      <Ghost index={9} className="bottom-[5vh] left-[4vw] text-[26vh]" />
      <PlanetSlot planet="pluto" d="26vh" m="38vw" />
      <div className="relative z-10 mt-14 hz:mt-0 hz:w-[min(58vw,1000px)]">
        <StopTag index={9} />
        <h2 className="mt-6 font-display text-[clamp(2.4rem,5.6vw,6.6rem)] font-bold uppercase leading-[0.9] tracking-tighter">
          <Lines as="span" className="block" d={0.1}>
            {t(ui.contact.line1)}
          </Lines>
          <Lines as="span" className="text-outline block" d={0.18}>
            {t(ui.contact.line2)}
          </Lines>
          <Lines as="span" className="block text-gold" d={0.26}>
            {t(ui.contact.line3)}
          </Lines>
        </h2>
        <p data-r style={delay(0.35)} className="mt-7 max-w-xl leading-relaxed text-fg/70 hz:text-lg">
          {t(ui.contact.body)}
        </p>
        <div data-r style={delay(0.45)} className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Magnetic strength={0.25}>
            <a
              href={`mailto:${profile.email}`}
              data-cursor={t(ui.contact.write)}
              className="group/m relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-fg px-7 py-5 text-black"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-gold transition-transform duration-700 ease-[var(--ease-expo)] group-hover/m:translate-y-0" />
              <span className="relative font-display text-sm font-semibold hz:text-lg">{profile.email}</span>
              <span className="relative text-lg transition-transform duration-500 group-hover/m:rotate-45">↗</span>
            </a>
          </Magnetic>
          <button onClick={copy} className="rounded-full border border-line bg-bg/75 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-fg">
            {copied ? t(ui.contact.copied) : t(ui.contact.copy)}
          </button>
        </div>

        <footer data-r style={delay(0.55)} className="mt-12 grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <a href={profile.phoneHref} className="group w-fit">
              <Roll>{profile.phone}</Roll>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="group w-fit text-fg/70 hover:text-fg">
              <Roll>{`github.com/${profile.githubHandle}`}</Roll>
            </a>
          </div>
          <div className="flex flex-col gap-1.5 text-fg/70">
            <span>{t(profile.location)}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {t(ui.footer.local)} · <Clock />
            </span>
          </div>
          <div className="flex flex-col gap-1.5 text-fg/60">
            <span>
              © {new Date().getFullYear()} {t(profile.name)}
            </span>
            <span>
              Developed by{" "}
              <a
                href="https://www.instagram.com/7uvshu/?hl=en"
                target="_blank"
                rel="noreferrer"
                className="text-fg/85 underline-offset-4 transition-colors hover:text-gold hover:underline"
              >
                7uvshu
              </a>
            </span>
            <a
              href="https://www.solarsystemscope.com/textures/"
              target="_blank"
              rel="noreferrer"
              className="w-fit font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-fg"
            >
              {t(ui.footer.textures)}
            </a>
          </div>
        </footer>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Fact index={9} d={0.65} />
          <button
            data-r
            style={delay(0.7)}
            onClick={() => goToStop(0)}
            className="group/b flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]"
          >
            <span className="grid size-10 place-items-center rounded-full border border-line transition-all duration-500 group-hover/b:-translate-x-1 group-hover/b:border-gold group-hover/b:text-gold">←</span>
            {t(ui.voyage.restart)}
          </button>
        </div>
      </div>
    </Stop>
  );
}
