"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";
import { hasIntroFired, onIntro, scene } from "@/lib/store";

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    ScrollTrigger.config({ ignoreMobileResize: true });
    // "both": trackpad side-swipes also move the voyage
    const lenis = new Lenis({ lerp: reduced ? 1 : 0.1, smoothWheel: !reduced, gestureOrientation: "both" });
    setLenis(lenis);
    if (!hasIntroFired()) lenis.stop();
    const off = onIntro(() => {
      lenis.start();
      ScrollTrigger.refresh();
    });

    lenis.on("scroll", (l: Lenis) => {
      scene.velocity = l.velocity;
      ScrollTrigger.update();
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // fonts change line lengths → recompute trigger positions once they're in
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      off();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
