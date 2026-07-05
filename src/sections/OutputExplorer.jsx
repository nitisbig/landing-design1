import { useState } from "react";
import Reveal from "../components/Reveal.jsx";

const MD_LINES = [
  { t: "# linear.app — design.md", c: "text-white" },
  { t: "", c: "" },
  { t: "## Typography", c: "text-white/90" },
  { t: "- Display: Suisse-style grotesque · 600", c: "text-white/60" },
  { t: "- Tracking: -0.03em on headings", c: "text-white/60" },
  { t: "- Body: 1.0625rem / 1.55", c: "text-white/60" },
  { t: "", c: "" },
  { t: "## Colors", c: "text-white/90" },
  { t: "- --ink: #0A0A0A   --paper: #FFFFFF", c: "text-white/60" },
  { t: "- --accent: #635BFF (CTAs, links)", c: "text-white/60" },
  { t: "- hairlines at 10% ink", c: "text-white/60" },
  { t: "", c: "" },
  { t: "## Components", c: "text-white/90" },
  { t: "- Buttons: pill · 10px 20px · lifts on hover", c: "text-white/60" },
  { t: "- Cards: radius 28 · 1px hairline · no shadow", c: "text-white/60" },
  { t: "- Nav: floating pill, backdrop-blur", c: "text-white/60" },
];

function MarkdownPane() {
  return (
    <div className="fade-soft h-full overflow-hidden p-5 font-mono text-[0.78rem] leading-[1.7] sm:p-7 sm:text-[0.8125rem]">
      {MD_LINES.map((l, i) => (
        <div key={i} className={l.c}>
          {l.t || " "}
        </div>
      ))}
    </div>
  );
}

function TokensPane() {
  const colors = [
    ["--ink", "#0A0A0A"],
    ["--ink-2", "#6B6B6B"],
    ["--paper", "#FFFFFF"],
    ["--paper-2", "#F5F5F5"],
    ["--accent", "#635BFF"],
    ["--positive", "#00B87C"],
  ];
  return (
    <div className="fade-soft grid h-full content-start gap-5 p-5 sm:p-7">
      <div>
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-white/40">Palette</p>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {colors.map(([name, hex]) => (
            <div key={name} className="rounded-xl border border-white/10 p-2.5">
              <span className="block h-9 rounded-lg ring-1 ring-white/15" style={{ background: hex }} />
              <span className="mt-2 block font-mono text-[0.68rem] text-white/70">{name}</span>
              <span className="block font-mono text-[0.68rem] text-white/40">{hex}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-white/40">Type scale</p>
        <div className="mt-3 space-y-1.5">
          {[
            ["h1", "3.5rem", "text-[1.6rem]"],
            ["h2", "2.25rem", "text-[1.2rem]"],
            ["body", "1.0625rem", "text-[0.9rem]"],
          ].map(([k, v, cls]) => (
            <div key={k} className="flex items-baseline justify-between border-b border-white/8 pb-1.5">
              <span className={`font-semibold tracking-[-0.02em] text-white/90 ${cls}`}>Aa</span>
              <span className="font-mono text-[0.68rem] text-white/40">
                {k} · {v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PngPane() {
  return (
    <div className="fade-soft flex h-full items-center justify-center p-6">
      <div className="w-44 overflow-hidden rounded-lg bg-white shadow-[0_18px_60px_rgba(0,0,0,0.5)]">
        <div className="space-y-1.5 bg-coal p-3">
          <div className="h-1.5 w-10 rounded-sm bg-white/70" />
          <div className="h-3 w-24 rounded-sm bg-white/90" />
          <div className="h-1.5 w-20 rounded-sm bg-white/40" />
        </div>
        <div className="space-y-1.5 p-3">
          <div className="h-2 w-16 rounded-sm bg-ink/80" />
          <div className="grid grid-cols-3 gap-1">
            <div className="h-8 rounded-sm bg-paper-3" />
            <div className="h-8 rounded-sm bg-paper-3" />
            <div className="h-8 rounded-sm bg-paper-3" />
          </div>
          <div className="h-2 w-20 rounded-sm bg-ink/20" />
          <div className="h-2 w-14 rounded-sm bg-ink/20" />
        </div>
        <div className="space-y-1.5 bg-paper-2 p-3">
          <div className="h-2 w-12 rounded-sm bg-ink/60" />
          <div className="h-6 w-full rounded-full bg-ink/90" />
        </div>
      </div>
      <span className="absolute bottom-5 right-6 rounded-full bg-white/10 px-3 py-1 font-mono text-[0.7rem] text-white/60">
        page.png · 2880 × 18662
      </span>
    </div>
  );
}

const TABS = [
  { id: "md", label: "design.md", Pane: MarkdownPane },
  { id: "tokens", label: "Tailwind tokens", Pane: TokensPane },
  { id: "png", label: "page.png", Pane: PngPane },
];

const GHOST_TABS = ["Components", "Coming soon"];

export default function OutputExplorer() {
  const [active, setActive] = useState("md");
  const Pane = TABS.find((t) => t.id === active).Pane;

  return (
    <section id="output" className="scroll-mt-24 px-3 sm:px-4">
      <div className="overflow-hidden rounded-[32px] bg-coal py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-14">
          <div>
            <Reveal>
              <div className="flex flex-wrap gap-2">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActive(t.id)}
                    className={`rounded-full px-4 py-2 text-[0.875rem] font-medium transition-all duration-300 ease-swift ${
                      active === t.id
                        ? "bg-paper text-ink"
                        : "border border-white/20 text-white/70 hover:bg-white/10"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
                {GHOST_TABS.map((g) => (
                  <span
                    key={g}
                    className="rounded-full border border-dashed border-white/20 px-4 py-2 text-[0.875rem] font-medium text-white/35"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="mt-10 max-w-[20ch] text-h2 font-semibold leading-[1.1] tracking-[-0.015em] text-paper text-balance">
                One URL. Everything lands in one tidy folder.
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-white/60">
                No screenshots buried in your camera roll, no half-remembered fonts. Every
                extraction is a complete, structured reference — readable by you, and by your AI
                coding tools.
              </p>
            </Reveal>
          </div>

          <Reveal delay={150} className="relative">
            <div className="relative mx-auto h-[460px] w-full max-w-[480px] overflow-hidden rounded-[28px] border border-line-inverse bg-coal-2">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <span className="font-mono text-[0.75rem] text-white/50">
                  ~/extractions/linear.app/
                </span>
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </span>
              </div>
              <div className="relative h-[calc(100%-49px)]" key={active}>
                <Pane />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
