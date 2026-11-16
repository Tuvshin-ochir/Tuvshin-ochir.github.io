"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { hasIntroFired } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { getOpenProject } from "@/lib/project-store";
import { H_QUERY, getCurrentStop, goToStop, markRevealed, setCurrentStop, voyage } from "@/lib/voyage";
import { journey } from "@/data/content";

const PLANET_KEYS = ["sun", "mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"];

type Revealable = { el: HTMLElement; start: number };

// The page: a sticky stage whose track slides sideways as you scroll (desktop),
// or a plain vertical column (phones). Planets in WebGL follow [data-anchor] boxes.
export function Voyage({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const { lang } = useLang();
  const remeasure = useRef<() => void>(() => {});

  useEffect(() => {
    const trackEl = track.current!;
    const wrapEl = wrap.current!;
    const mq = window.matchMedia(H_QUERY);
    let reveals: Revealable[] = [];
    let lastX = -1;

    const auAt = (centre: number) => {
      const pts = PLANET_KEYS.map((k) => {
        const a = voyage.anchors.get(k);
        return a ? (voyage.mode === "h" ? a.x : a.y) : 0;
      });
      if (centre <= pts[0]) return 0;
      for (let i = 0; i < pts.length - 1; i++) {
        if (centre < pts[i + 1]) {
          const f = (centre - pts[i]) / Math.max(pts[i + 1] - pts[i], 1);
          const a = Math.log(Math.max(journey[i].auNum, 0.1));
          const b = Math.log(journey[i + 1].auNum);
          return Math.exp(a + (b - a) * f) * (i === 0 ? Math.min(f * 3, 1) : 1);
        }
      }
      return journey[journey.length - 1].auNum;
    };

    const update = (force = false) => {
      if (!voyage.ready) return;
      const sy = window.scrollY;
      if (voyage.mode === "h") {
        const x = Math.min(Math.max(sy - wrapEl.offsetTop, 0), voyage.maxX);
        voyage.x = x;
        if (force || x !== lastX) {
          trackEl.style.transform = `translate3d(${-x}px,0,0)`;
          lastX = x;
        }
      } else {
        voyage.y = sy;
      }
      const h = voyage.mode === "h";
      const centre = h ? voyage.x + voyage.vw / 2 : voyage.y - voyage.trackTop + voyage.vh / 2;

      let cur = 0;
      voyage.stops.forEach((s, i) => {
        if (centre >= (h ? s.left : s.top) - (h ? voyage.vw * 0.1 : voyage.vh * 0.1)) cur = i;
      });
      setCurrentStop(cur);
      voyage.au = auAt(centre);

      // reveals: once an element's leading edge is well inside the viewport
      if (hasIntroFired()) {
        const edge = h ? voyage.x + voyage.vw * 0.92 : voyage.y - voyage.trackTop + voyage.vh * 0.88;
        reveals = reveals.filter((r) => {
          if (r.start > edge) return true;
          markRevealed(r.el);
          return false;
        });
      }
    };

    const measure = () => {
      voyage.mode = mq.matches ? "h" : "v";
      voyage.vw = window.innerWidth;
      voyage.vh = window.innerHeight;
      const prev = trackEl.style.transform;
      trackEl.style.transform = "none";
      const tr = trackEl.getBoundingClientRect();
      const rel = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { left: r.left - tr.left, top: r.top - tr.top, width: r.width, height: r.height };
      };
      voyage.anchors.clear();
      trackEl.querySelectorAll<HTMLElement>("[data-anchor]").forEach((el) => {
        const r = rel(el);
        voyage.anchors.set(el.dataset.anchor!, { el, x: r.left + r.width / 2, y: r.top + r.height / 2, d: r.width });
      });
      voyage.stops = Array.from(trackEl.querySelectorAll<HTMLElement>("[data-stop]")).map((el) => ({ el, focus: el.dataset.focus, ...rel(el) }));
      const h = voyage.mode === "h";
      reveals = Array.from(trackEl.querySelectorAll<HTMLElement>("[data-stop], [data-reveal]"))
        .filter((el) => !el.dataset.in)
        .map((el) => {
          const r = rel(el);
          return { el, start: h ? r.left : r.top };
        });
      if (h) {
        voyage.maxX = Math.max(tr.width - voyage.vw, 0);
        wrapEl.style.height = `${voyage.vh + voyage.maxX}px`;
        voyage.trackTop = 0;
        trackEl.style.transform = prev;
      } else {
        voyage.maxX = 0;
        wrapEl.style.height = "";
        trackEl.style.transform = "";
        voyage.trackTop = tr.top + window.scrollY;
      }
      voyage.ready = true;
      update(true);
    };
    remeasure.current = measure;

    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    const ro = new ResizeObserver(schedule);
    ro.observe(trackEl);
    window.addEventListener("resize", schedule);
    mq.addEventListener("change", schedule);
    document.fonts?.ready.then(schedule);

    const tick = () => update();
    gsap.ticker.add(tick);

    // ← → hop between planets on desktop
    const onKey = (e: KeyboardEvent) => {
      if (voyage.mode !== "h" || getOpenProject() || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") goToStop(getCurrentStop() + 1);
      else if (e.key === "ArrowLeft") goToStop(getCurrentStop() - 1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", schedule);
      mq.removeEventListener("change", schedule);
      window.removeEventListener("keydown", onKey);
      gsap.ticker.remove(tick);
      voyage.ready = false;
    };
  }, []);

  // copy length changes with the language → re-measure once it has re-rendered
  useEffect(() => {
    const id = window.setTimeout(() => remeasure.current(), 120);
    return () => window.clearTimeout(id);
  }, [lang]);

  return (
    <div ref={wrap} id="voyage" className="relative overflow-x-clip">
      <div className="relative hz:sticky hz:top-0 hz:h-[100svh] hz:overflow-hidden">
        <div ref={track} className="flex flex-col hz:h-full hz:w-max hz:flex-row hz:will-change-transform">
          {children}
        </div>
      </div>
    </div>
  );
}
