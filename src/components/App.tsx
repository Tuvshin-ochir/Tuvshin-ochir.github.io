"use client";

import dynamic from "next/dynamic";
import { LangProvider } from "@/lib/i18n";
import { SmoothScroll } from "./SmoothScroll";
import { Loader } from "./Loader";
import { Cursor } from "./Cursor";
import { Nav } from "./Nav";
import { ProjectModal } from "./ProjectModal";
import { Voyage } from "./voyage/Voyage";
import { Progress, Ruler } from "./voyage/Ruler";
import { SunStop } from "./voyage/stops/Sun";
import { MercuryStop } from "./voyage/stops/Mercury";
import { VenusStop } from "./voyage/stops/Venus";
import { EarthStop } from "./voyage/stops/Earth";
import { MarsStop } from "./voyage/stops/Mars";
import { JupiterStop } from "./voyage/stops/Jupiter";
import { SaturnStop } from "./voyage/stops/Saturn";
import { UranusStop } from "./voyage/stops/Uranus";
import { NeptuneStop } from "./voyage/stops/Neptune";
import { PlutoStop } from "./voyage/stops/Pluto";

const Scene = dynamic(() => import("./three/Scene"), { ssr: false });

export function App() {
  return (
    <LangProvider>
      <SmoothScroll />
      <Scene />
      <Cursor />
      <Nav />
      <Ruler />
      <main className="relative z-10">
        <Voyage>
          <SunStop />
          <MercuryStop />
          <VenusStop />
          <EarthStop />
          <MarsStop />
          <JupiterStop />
          <SaturnStop />
          <UranusStop />
          <NeptuneStop />
          <PlutoStop />
        </Voyage>
      </main>
      <Progress />
      <ProjectModal />
      <Loader />
    </LangProvider>
  );
}
