"use client";

import type { CSSProperties, ReactNode } from "react";
import type { Project } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

// Generative cover art: every project gets a small "concept mock" of its UI,
// drawn in CSS. Sizes are in `em` and the root font-size is set in container
// query units, so a cover scales perfectly from a thumbnail to full screen.

export function Cover({ project, className }: { project: Project; className?: string }) {
  const [c1, c2, c3] = project.palette;
  const style = {
    "--c1": c1,
    "--c2": c2,
    "--c3": c3,
    background: `radial-gradient(120% 90% at 12% 0%, ${c1}52, transparent 55%), radial-gradient(90% 80% at 100% 100%, ${c2}4a, transparent 60%), ${c3}`,
  } as CSSProperties;

  return (
    <div className={cn("@container relative isolate overflow-hidden", className)} style={style}>
      <div className="cover-grid absolute inset-0" />
      <span className="pointer-events-none absolute -bottom-[0.2em] -right-[0.04em] select-none font-display text-[40cqw] font-black leading-none text-white/[0.05]">
        {project.glyph}
      </span>
      <div className="cover-mock absolute inset-0 grid place-items-center text-[1.5cqw] text-white">
        <Mock project={project} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/[0.03]" />
    </div>
  );
}

function Mock({ project }: { project: Project }) {
  const { t } = useLang();
  switch (project.cover) {
    case "boxes":
      return <Boxes />;
    case "chat":
      return <Chat />;
    case "phone":
      return <Shop />;
    case "calendar":
      return <Calendar />;
    case "booking":
      return <Booking />;
    case "polaroid":
      return <Polaroids />;
    case "posts":
      return <Posts />;
    case "chart":
      return <Chart />;
    case "map":
      return <MapMock />;
    case "code":
      return <Code />;
    case "dashboard":
      return <Dashboard title={t(project.title)} />;
    case "components":
      return <Components />;
    case "pay":
      return <Pay />;
    case "browser":
    default:
      return <Browser title={t(project.title)} tagline={t(project.tagline)} url={project.url} glyph={project.glyph} />;
  }
}

/* ---------- building blocks ---------- */

function Win({ children, className, title, bar = true }: { children: ReactNode; className?: string; title?: string; bar?: boolean }) {
  return (
    <div className={cn("glass overflow-hidden rounded-[0.9em] shadow-[0_2em_4em_-1em_rgba(0,0,0,.65)]", className)}>
      {bar && (
        <div className="flex h-[2em] items-center gap-[0.35em] border-b border-white/10 px-[0.8em]">
          <span className="size-[0.55em] rounded-full bg-white/25" />
          <span className="size-[0.55em] rounded-full bg-white/25" />
          <span className="size-[0.55em] rounded-full bg-white/25" />
          {title && <span className="ml-[0.8em] truncate font-mono text-[0.7em] text-white/50">{title}</span>}
        </div>
      )}
      {children}
    </div>
  );
}

function Bar({ w = "100%", className }: { w?: string; className?: string }) {
  return <span className={cn("block h-[0.55em] rounded-full bg-white/15", className)} style={{ width: w }} />;
}

function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-[30em] w-[15em] flex-col gap-[0.7em] rounded-[2.2em] border-[0.35em] border-white/15 bg-black/55 p-[0.9em] pt-[2em] shadow-[0_2em_4em_-1em_rgba(0,0,0,.7)]",
        className,
      )}
    >
      <span className="absolute left-1/2 top-[0.55em] h-[0.9em] w-[4.2em] -translate-x-1/2 rounded-full bg-black" />
      {children}
    </div>
  );
}

/* ---------- mocks ---------- */

function GiftBox({ color, delay = "0s" }: { color: string; delay?: string }) {
  return (
    <div
      className="relative size-[9em] rounded-[1.2em] shadow-[0_1.5em_3em_-0.5em_rgba(0,0,0,.6)]"
      style={{ background: `linear-gradient(150deg, ${color}, color-mix(in oklab, ${color} 40%, black))`, animationDelay: delay }}
    >
      <span className="absolute inset-y-0 left-1/2 w-[1.1em] -translate-x-1/2 bg-white/75" />
      <span className="absolute inset-x-0 top-[30%] h-[1.1em] bg-white/75" />
      <span className="absolute inset-0 grid place-items-center pt-[1em] font-display text-[3.2em] font-black text-black/30">?</span>
    </div>
  );
}

function Boxes() {
  const rows: [string, string, string][] = [
    ["Dr", "Player wallet", "−25,000₮"],
    ["Cr", "Box revenue", "+25,000₮"],
    ["Dr", "Prize payout", "−18,400₮"],
  ];
  return (
    <div className="flex w-[44em] flex-col items-center gap-[1.6em]">
      <div className="flex items-center gap-[1.8em]">
        <GiftBox color="var(--c1)" />
        <span className="font-display text-[2.2em] font-black italic text-white/90">VS</span>
        <GiftBox color="var(--c2)" />
      </div>
      <Win bar={false} className="w-[30em] px-[1em] py-[0.6em]">
        {rows.map(([a, b, c]) => (
          <div key={b} className="flex items-center justify-between border-b border-white/5 py-[0.45em] font-mono text-[0.75em] last:border-0">
            <span className="text-[var(--c1)]">{a}</span>
            <span className="flex-1 px-[1em] text-white/60">{b}</span>
            <span className="text-white/90">{c}</span>
          </div>
        ))}
      </Win>
    </div>
  );
}

function Bubble({ side, children }: { side: "l" | "r"; children: ReactNode }) {
  return (
    <div
      className={cn(
        "max-w-[78%] rounded-[1em] px-[0.9em] py-[0.6em] text-[0.82em] leading-snug",
        side === "r" ? "self-end rounded-br-[0.3em] bg-[var(--c1)] text-white" : "self-start rounded-bl-[0.3em] bg-white/10 text-white/85",
      )}
    >
      {children}
    </div>
  );
}

function Chat() {
  return (
    <Win className="w-[34em]" title="Элч · Messenger">
      <div className="flex flex-col gap-[0.65em] p-[1.1em]">
        <Bubble side="l">Сайн байна уу! Энэ цүнх байгаа юу?</Bubble>
        <Bubble side="r">Байгаа шүү 🙌 Хар, бор өнгөтэй. Хүргэлттэй 89,000₮.</Bubble>
        <Bubble side="l">Хүргэлт хэд хоног вэ?</Bubble>
        <div className="typing flex gap-[0.25em] self-end rounded-[1em] bg-[var(--c1)]/80 px-[0.9em] py-[0.7em]">
          <span className="size-[0.45em] rounded-full bg-white" />
          <span className="size-[0.45em] rounded-full bg-white" />
          <span className="size-[0.45em] rounded-full bg-white" />
        </div>
      </div>
      <div className="flex items-center gap-[0.5em] border-t border-white/10 px-[1.1em] py-[0.7em] font-mono text-[0.65em] uppercase tracking-wider text-white/60">
        <span className="rounded-full bg-[#1877F2]/30 px-[0.8em] py-[0.3em]">Messenger</span>
        <span className="rounded-full bg-[#E1306C]/30 px-[0.8em] py-[0.3em]">Instagram</span>
        <span className="rounded-full bg-[var(--c2)]/25 px-[0.8em] py-[0.3em]">Web</span>
        <span className="ml-auto flex items-center gap-[0.4em] text-[var(--c2)]">
          <span className="size-[0.6em] rounded-full bg-[var(--c2)]" /> AI 24/7
        </span>
      </div>
    </Win>
  );
}

function Shop() {
  const tiles = ["#ff9a8b", "#a18cd1", "#84fab0", "#fbc2eb"];
  return (
    <div className="flex items-end gap-[1.6em]">
      <Phone>
        <div className="flex items-center justify-between">
          <span className="font-display text-[1.2em] font-bold">mall.</span>
          <span className="size-[1.4em] rounded-full bg-white/15" />
        </div>
        <span className="h-[1.8em] rounded-full bg-white/10" />
        <div className="grid flex-1 grid-cols-2 gap-[0.55em]">
          {tiles.map((c, i) => (
            <div key={c} className="flex flex-col gap-[0.3em] rounded-[0.7em] bg-white/[0.06] p-[0.4em]">
              <span className="flex-1 rounded-[0.5em]" style={{ background: `linear-gradient(135deg, ${c}, color-mix(in oklab, ${c} 40%, var(--c1)))` }} />
              <span className="font-mono text-[0.6em] text-white/50">¥{[128, 89, 245, 56][i]}</span>
              <span className="text-[0.72em] font-semibold">{["64,900₮", "45,100₮", "124,000₮", "28,400₮"][i]}</span>
            </div>
          ))}
        </div>
        <span className="grid h-[2.2em] place-items-center rounded-full bg-[var(--c1)] text-[0.75em] font-semibold">Захиалах</span>
      </Phone>
      <Win bar={false} className="mb-[2.5em] w-[15em] p-[1em]">
        <p className="mb-[0.8em] font-mono text-[0.65em] uppercase tracking-wider text-white/50">Order #1043</p>
        {["Захиалсан", "Хятадад", "Замд", "Хүргэгдсэн"].map((s, i) => (
          <div key={s} className="flex items-center gap-[0.6em] py-[0.35em]">
            <span className={cn("size-[0.8em] rounded-full", i < 3 ? "bg-[var(--c2)]" : "border border-white/30")} />
            <span className={cn("text-[0.78em]", i < 3 ? "text-white" : "text-white/40")}>{s}</span>
          </div>
        ))}
      </Win>
    </div>
  );
}

function Calendar() {
  return (
    <Win className="w-[40em]" title="Content plan · 14 days">
      <div className="grid grid-cols-7 gap-[0.4em] p-[1em]">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="flex aspect-square flex-col gap-[0.3em] rounded-[0.5em] bg-white/[0.05] p-[0.4em]">
            <span className="font-mono text-[0.6em] text-white/40">{i + 1}</span>
            {i % 3 !== 1 && <span className="h-[0.5em] rounded-full bg-[var(--c1)]" />}
            {i % 2 === 0 && <span className="h-[0.5em] w-2/3 rounded-full bg-[var(--c2)]" />}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-[0.8em] border-t border-white/10 px-[1em] py-[0.8em]">
        <span className="rounded-full bg-gradient-to-r from-[var(--c1)] to-[var(--c2)] px-[0.8em] py-[0.3em] font-mono text-[0.65em] font-bold">✦ AI</span>
        <Bar w="45%" />
        <span className="ml-auto rounded-full bg-white px-[1em] py-[0.35em] text-[0.7em] font-semibold text-black">Нийтлэх</span>
      </div>
    </Win>
  );
}

function Booking() {
  const slots = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00"];
  return (
    <div className="flex w-[42em] items-center gap-[1.4em]">
      <div
        className="relative h-[24em] w-[17em] shrink-0 overflow-hidden rounded-[1.2em] shadow-[0_2em_4em_-1em_rgba(0,0,0,.6)]"
        style={{ background: "linear-gradient(180deg, #23163f 0%, var(--c2) 58%, var(--c1) 100%)" }}
      >
        {[
          [18, 12],
          [62, 8],
          [80, 22],
          [35, 26],
          [50, 15],
        ].map(([x, y]) => (
          <span key={`${x}-${y}`} className="absolute size-[0.25em] rounded-full bg-white/80" style={{ left: `${x}%`, top: `${y}%` }} />
        ))}
        <span className="absolute left-[52%] top-[54%] size-[4em] -translate-x-1/2 rounded-full bg-[#ffe0b0] shadow-[0_0_3em_1em_rgba(255,170,110,.55)]" />
        <svg viewBox="0 0 170 80" className="absolute inset-x-0 bottom-0 w-full" preserveAspectRatio="none">
          <path d="M0 80 L0 46 L28 30 L52 44 L80 22 L108 40 L132 28 L170 48 L170 80 Z" style={{ fill: "rgba(10,6,20,.75)" }} />
          <path d="M0 80 L0 60 L40 50 L76 58 L118 48 L170 62 L170 80 Z" style={{ fill: "rgba(5,3,12,.92)" }} />
        </svg>
      </div>
      <Win bar={false} className="flex-1 p-[1.1em]">
        <p className="font-mono text-[0.65em] uppercase tracking-wider text-white/50">Засал · 11-р сарын 18</p>
        <div className="mt-[0.9em] grid grid-cols-3 gap-[0.5em]">
          {slots.map((s, i) => (
            <span
              key={s}
              className={cn(
                "grid h-[2.2em] place-items-center rounded-[0.5em] font-mono text-[0.75em]",
                i === 3 ? "bg-[var(--c1)] font-bold text-black" : i === 1 ? "bg-white/5 text-white/30 line-through" : "bg-white/10",
              )}
            >
              {s}
            </span>
          ))}
        </div>
        <div className="mt-[1em] flex items-center justify-between border-t border-white/10 pt-[0.9em]">
          <span className="text-[0.75em] text-white/60">Нийт</span>
          <span className="font-display text-[1em]">50,000₮</span>
        </div>
        <span className="mt-[0.8em] grid h-[2.4em] place-items-center rounded-full bg-white text-[0.75em] font-semibold text-black">QPay-ээр төлөх</span>
      </Win>
    </div>
  );
}

function Polaroid({ className, grad, caption }: { className?: string; grad: string; caption: string }) {
  return (
    <div className={cn("w-[15em] bg-[#f4efe6] p-[0.8em] pb-[2.4em] shadow-[0_2em_3em_-0.5em_rgba(0,0,0,.6)]", className)}>
      <div className="aspect-square" style={{ background: grad }} />
      <p className="mt-[0.5em] text-[1.05em] italic text-black/70" style={{ fontFamily: "'Bradley Hand', 'Segoe Print', cursive" }}>
        {caption}
      </p>
    </div>
  );
}

function Polaroids() {
  return (
    <div className="relative h-[28em] w-[40em]">
      <Polaroid
        className="absolute left-[4em] top-[1.5em] -rotate-[8deg]"
        grad="radial-gradient(circle at 30% 30%, #ffd2b8, var(--c1) 45%, #4a1834)"
        caption="Сөүл ✈"
      />
      <Polaroid
        className="absolute right-[4em] top-[3em] rotate-[6deg]"
        grad="radial-gradient(circle at 70% 30%, #fff1c9, var(--c2) 40%, #3d1d52)"
        caption="УБ ☁"
      />
      <div className="glass absolute bottom-[0.5em] left-1/2 flex -translate-x-1/2 items-center gap-[0.6em] rounded-full px-[1.2em] py-[0.6em]">
        <span className="text-[1.1em] text-[var(--c1)]">♥</span>
        <span className="font-display text-[1em]">482</span>
        <span className="font-mono text-[0.7em] text-white/60">хоног хамтдаа</span>
      </div>
    </div>
  );
}

function Posts() {
  return (
    <div className="flex items-end gap-[1.4em]">
      <div
        className="flex size-[18em] flex-col justify-between rounded-[1em] p-[1.2em] shadow-[0_2em_4em_-1em_rgba(0,0,0,.6)]"
        style={{ background: "linear-gradient(140deg, var(--c1), #2b1270)" }}
      >
        <span className="font-mono text-[0.7em] tracking-[0.3em]">UNBOX</span>
        <div>
          <p className="font-display text-[2.8em] font-black leading-none">WIN!</p>
          <p className="mt-[0.5em] font-mono text-[0.75em] text-white/75">Air Jordan 1</p>
          <p className="mt-[0.2em] font-display text-[1.3em]">250,000₮</p>
        </div>
      </div>
      <div
        className="flex h-[24em] w-[13.5em] flex-col justify-end rounded-[1em] p-[1.1em] shadow-[0_2em_4em_-1em_rgba(0,0,0,.6)]"
        style={{ background: "linear-gradient(170deg, #0c2d44, var(--c2))" }}
      >
        <p className="font-display text-[1.6em] font-black leading-none">ХОЖЛОО!</p>
        <p className="mt-[0.5em] font-mono text-[0.7em] text-white/80">5,000₮ → 250,000₮</p>
        <span className="mt-[1em] grid h-[2em] place-items-center rounded-full bg-white/90 text-[0.7em] font-semibold text-black">PNG татах</span>
      </div>
    </div>
  );
}

function Chart() {
  const bars = [18, 34, 52, 76, 92, 70, 48, 30, 20, 12, 8, 5];
  return (
    <Win className="w-[42em]" title="box_v3 · simulation · 10,000 opens">
      <div className="flex gap-[1.2em] p-[1.2em]">
        <div className="flex h-[13em] flex-1 items-end gap-[0.35em] border-b border-l border-white/10 pl-[0.4em]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-[0.25em]"
              style={{ height: `${h}%`, background: i === 4 ? "var(--c1)" : "color-mix(in oklab, var(--c2) 65%, transparent)" }}
            />
          ))}
        </div>
        <div className="flex w-[11em] flex-col gap-[0.6em]">
          {[
            ["Margin", "18.4%"],
            ["RTP", "81.6%"],
            ["Items", "24"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[0.6em] bg-white/[0.06] px-[0.8em] py-[0.6em]">
              <p className="font-mono text-[0.6em] uppercase tracking-wider text-white/50">{k}</p>
              <p className="font-display text-[1.2em]">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </Win>
  );
}

function MapMock() {
  return (
    <div className="glass relative h-[28em] w-[44em] overflow-hidden rounded-[1em]">
      <svg viewBox="0 0 440 280" className="absolute inset-0 size-full">
        {[
          [30, 30, 70, 40],
          [120, 20, 60, 55],
          [210, 40, 80, 35],
          [320, 25, 90, 50],
          [40, 110, 55, 60],
          [150, 120, 70, 45],
          [260, 110, 60, 70],
          [350, 120, 60, 40],
          [60, 200, 80, 50],
          [190, 200, 90, 55],
          [320, 210, 80, 45],
        ].map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="4" style={{ fill: "rgba(255,255,255,.05)" }} />
        ))}
        <path d="M-10 230 C 80 200, 140 260, 230 220 S 380 180, 460 210" style={{ fill: "none", stroke: "var(--c2)", strokeOpacity: 0.45, strokeWidth: 9 }} />
        <path d="M0 95 H440 M0 180 H440 M105 0 V280 M300 0 V280" style={{ stroke: "rgba(255,255,255,.18)", strokeWidth: 3 }} />
        <path d="M105 260 V180 H300 V95 H420" style={{ fill: "none", stroke: "var(--c1)", strokeWidth: 4, strokeLinecap: "round", strokeDasharray: "2 9" }} />
      </svg>
      {[
        [24, 64],
        [68, 34],
        [95, 34],
      ].map(([x, y], i) => (
        <span
          key={i}
          className="pulse-ring absolute size-[1.1em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--c1)] text-[var(--c1)]"
          style={{ left: `${x}%`, top: `${y}%` }}
        />
      ))}
      <div className="glass absolute left-[1em] top-[1em] flex w-[16em] items-center gap-[0.6em] rounded-[0.6em] px-[0.8em] py-[0.55em]">
        <span className="size-[0.8em] rounded-full border-2 border-white/60" />
        <span className="text-[0.75em] text-white/80">Сүхбаатарын талбай</span>
      </div>
      <div className="absolute bottom-[1em] right-[1em] flex flex-col overflow-hidden rounded-[0.5em] border border-white/15 bg-black/40 font-mono text-[0.9em]">
        <span className="grid size-[1.8em] place-items-center border-b border-white/15">+</span>
        <span className="grid size-[1.8em] place-items-center">−</span>
      </div>
    </div>
  );
}

function Code() {
  return (
    <Win className="w-[42em]" title="developer.hamuga.mn · API Hub">
      <div className="flex">
        <div className="flex w-[11em] flex-col gap-[0.7em] border-r border-white/10 p-[0.9em]">
          {[
            ["GET", "var(--c1)"],
            ["POST", "#3DDC97"],
            ["GET", "var(--c1)"],
            ["PUT", "#F2C14E"],
          ].map(([m, c], i) => (
            <div key={i} className="flex items-center gap-[0.5em]">
              <span className="font-mono text-[0.55em] font-bold" style={{ color: c }}>
                {m}
              </span>
              <Bar w={`${[70, 55, 80, 50][i]}%`} />
            </div>
          ))}
        </div>
        <pre className="flex-1 overflow-hidden p-[1.1em] font-mono text-[0.72em] leading-[1.75] text-white/80">
          <span className="text-[var(--c1)]">GET</span> /v1/address/search{"\n"}
          <span className="text-white/40">{"// 200 OK · 38ms"}</span>
          {"\n{\n  "}
          <span className="text-[var(--c2)]">&quot;results&quot;</span>
          {": [{\n    "}
          <span className="text-[var(--c2)]">&quot;name&quot;</span>: <span className="text-[#3DDC97]">&quot;Улаанбаатар&quot;</span>
          {",\n    "}
          <span className="text-[var(--c2)]">&quot;lat&quot;</span>: <span className="text-[#F2C14E]">47.9184</span>
          {",\n    "}
          <span className="text-[var(--c2)]">&quot;lng&quot;</span>: <span className="text-[#F2C14E]">106.9177</span>
          {"\n  }]\n}"}
        </pre>
      </div>
    </Win>
  );
}

function Dashboard({ title }: { title: string }) {
  const bars = [40, 62, 48, 75, 58, 88, 66, 92, 70, 84];
  return (
    <Win className="w-[42em]" title={title}>
      <div className="flex h-[22em]">
        <div className="flex w-[8em] flex-col gap-[0.8em] border-r border-white/10 p-[0.9em]">
          <span className="mb-[0.4em] size-[1.6em] rounded-[0.4em] bg-[var(--c1)]" />
          {[80, 60, 70, 50, 65].map((w, i) => (
            <Bar key={i} w={`${w}%`} className={i === 0 ? "bg-[var(--c1)]/70" : undefined} />
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-[0.8em] p-[1em]">
          <div className="grid grid-cols-3 gap-[0.6em]">
            {["1,284", "98.2%", "312"].map((v, i) => (
              <div key={v} className="rounded-[0.6em] bg-white/[0.06] p-[0.7em]">
                <Bar w="50%" className="h-[0.4em]" />
                <p className="mt-[0.5em] font-display text-[1.15em]" style={{ color: i === 1 ? "var(--c1)" : undefined }}>
                  {v}
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-[0.4em] rounded-[0.6em] bg-white/[0.04] p-[0.8em]">
            {bars.map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-[0.2em]"
                style={{ height: `${h}%`, background: i === bars.length - 3 ? "var(--c1)" : "color-mix(in oklab, var(--c2) 55%, transparent)" }}
              />
            ))}
          </div>
          <div className="flex flex-col gap-[0.45em]">
            {[0, 1].map((r) => (
              <div key={r} className="flex items-center gap-[0.6em]">
                <span className="size-[1em] rounded-full bg-white/15" />
                <Bar w="35%" />
                <span className="ml-auto rounded-full bg-[var(--c1)]/25 px-[0.6em] py-[0.15em] font-mono text-[0.55em] text-[var(--c1)]">
                  {r ? "PENDING" : "ACTIVE"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Win>
  );
}

function Components() {
  return (
    <div className="grid w-[40em] grid-cols-2 gap-[1em]">
      <Win bar={false} className="flex flex-col gap-[0.7em] p-[1.1em]">
        <span className="grid h-[2.4em] place-items-center rounded-[0.6em] bg-[var(--c1)] text-[0.8em] font-semibold text-black">Primary</span>
        <span className="grid h-[2.4em] place-items-center rounded-[0.6em] border border-white/25 text-[0.8em]">Secondary</span>
        <span className="grid h-[2.4em] place-items-center rounded-[0.6em] text-[0.8em] text-white/60 underline underline-offset-4">Ghost</span>
      </Win>
      <Win bar={false} className="flex flex-col gap-[0.9em] p-[1.1em]">
        <div className="flex items-center justify-between">
          <span className="text-[0.75em] text-white/70">Notifications</span>
          <span className="relative h-[1.3em] w-[2.4em] rounded-full bg-[var(--c1)]">
            <span className="absolute right-[0.15em] top-[0.15em] size-[1em] rounded-full bg-white" />
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[0.75em] text-white/70">Dark mode</span>
          <span className="relative h-[1.3em] w-[2.4em] rounded-full bg-white/20">
            <span className="absolute left-[0.15em] top-[0.15em] size-[1em] rounded-full bg-white" />
          </span>
        </div>
        <div className="rounded-[0.5em] border border-[var(--c2)] px-[0.7em] py-[0.5em] text-[0.72em] text-white/50">Search…</div>
      </Win>
      <Win bar={false} className="col-span-2 flex items-center gap-[0.6em] p-[1.1em]">
        {["var(--c1)", "var(--c2)", "#ffffff", "#8b8d95", "#2a2c33", "#f2c14e"].map((c) => (
          <span key={c} className="size-[2.2em] rounded-[0.5em] border border-white/10" style={{ background: c }} />
        ))}
        <span className="ml-auto font-display text-[2em] leading-none">Aa</span>
        <span className="font-display text-[1.3em] leading-none text-white/60">Aa</span>
        <span className="font-display text-[0.9em] leading-none text-white/40">Aa</span>
      </Win>
    </div>
  );
}

function Pay() {
  return (
    <div className="flex items-center gap-[1.6em]">
      <Phone>
        <span className="font-display text-[1em] font-bold">storepay</span>
        <div className="rounded-[0.8em] bg-white/[0.07] p-[0.7em]">
          <span className="block aspect-[4/3] rounded-[0.5em]" style={{ background: "linear-gradient(135deg, var(--c1), var(--c2))" }} />
          <p className="mt-[0.5em] text-[0.75em]">Утас · 250,000₮</p>
        </div>
        <p className="font-mono text-[0.6em] uppercase tracking-wider text-white/50">4 хуваан төлөх</p>
        <div className="flex justify-between">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={cn("grid size-[2.4em] place-items-center rounded-full font-mono text-[0.6em]", i === 0 ? "bg-[var(--c1)] text-black" : "border border-white/25")}
            >
              {i + 1}
            </span>
          ))}
        </div>
        <p className="text-center font-display text-[1em]">4 × 62,500₮</p>
        <span className="mt-auto grid h-[2.2em] place-items-center rounded-full bg-[var(--c1)] text-[0.75em] font-semibold text-black">Худалдан авах</span>
      </Phone>
      <Win bar={false} className="w-[14em] p-[1em]">
        {["11.16", "11.30", "12.14", "12.28"].map((d, i) => (
          <div key={d} className="flex items-center justify-between border-b border-white/5 py-[0.5em] last:border-0">
            <span className="font-mono text-[0.7em] text-white/60">{d}</span>
            <span className="text-[0.75em]">62,500₮</span>
            <span className={cn("size-[0.8em] rounded-full", i === 0 ? "bg-[var(--c1)]" : "border border-white/30")} />
          </div>
        ))}
      </Win>
    </div>
  );
}

function Browser({ title, tagline, url, glyph }: { title: string; tagline: string; url?: string; glyph: string }) {
  const domain = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : title.toLowerCase().replace(/\s+/g, "") + ".mn";
  return (
    <Win className="w-[42em]" title={domain}>
      <div className="flex flex-col gap-[1.1em] p-[1.4em]">
        <div className="flex items-center justify-between">
          <span className="grid size-[1.8em] place-items-center rounded-[0.45em] bg-[var(--c1)] font-display text-[0.8em] font-bold text-black">{glyph}</span>
          <div className="flex gap-[0.8em]">
            <Bar w="3em" />
            <Bar w="3em" />
            <Bar w="3em" />
          </div>
        </div>
        <div className="grid grid-cols-[1.2fr_1fr] items-center gap-[1.2em]">
          <div className="flex flex-col gap-[0.6em]">
            <span className="font-display text-[1.45em] font-semibold leading-tight">{tagline}</span>
            <Bar w="90%" />
            <Bar w="70%" />
            <span className="mt-[0.4em] h-[2em] w-[8em] rounded-full bg-[var(--c1)]" />
          </div>
          <div className="aspect-[4/3] rounded-[0.8em]" style={{ background: "linear-gradient(135deg, var(--c1), var(--c2))" }} />
        </div>
        <div className="grid grid-cols-3 gap-[0.6em]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-[0.4em] rounded-[0.6em] bg-white/[0.06] p-[0.7em]">
              <span className="size-[1.4em] rounded-[0.35em] bg-white/15" />
              <Bar w="80%" />
              <Bar w="55%" className="bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </Win>
  );
}
