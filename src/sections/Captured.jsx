import Reveal from "../components/Reveal.jsx";

const ROWS = [
  {
    n: "01",
    name: "Typography",
    desc: "Families, weights, the full type scale, tracking and line heights.",
    chip: <span className="text-[1.35rem] font-semibold tracking-[-0.03em]">Aa Bb</span>,
  },
  {
    n: "02",
    name: "Color system",
    desc: "Every color on the page, deduplicated and named by role.",
    chip: (
      <span className="flex gap-1">
        {["#0A0A0A", "#6B6B6B", "#E3E3E3", "#635BFF"].map((c) => (
          <span key={c} className="h-5 w-5 rounded-full ring-1 ring-line" style={{ background: c }} />
        ))}
      </span>
    ),
  },
  {
    n: "03",
    name: "Spacing & radii",
    desc: "The spacing scale, container widths, grid gaps and corner radii.",
    chip: (
      <span className="flex items-end gap-1">
        {[8, 12, 18, 26].map((h) => (
          <span key={h} className="w-2 rounded-sm bg-ink/25" style={{ height: h }} />
        ))}
      </span>
    ),
  },
  {
    n: "04",
    name: "Components",
    desc: "Buttons, cards, navs and inputs — as reusable recipes, not screenshots.",
    chip: (
      <span className="rounded-full bg-ink px-3.5 py-1.5 text-[0.72rem] font-medium text-paper">
        Button
      </span>
    ),
  },
  {
    n: "05",
    name: "Motion & feel",
    desc: "Easing curves, durations, hover behavior and scroll choreography.",
    chip: (
      <span className="font-mono text-[0.7rem] text-ink-2">cubic-bezier(.22,1,.36,1)</span>
    ),
  },
];

export default function Captured() {
  return (
    <section id="captured" className="scroll-mt-24 bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <h2 className="max-w-[18ch] text-h2 font-semibold leading-[1.1] tracking-[-0.015em] text-balance">
            What gets captured.
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-ink-2">
            Not a screenshot with vibes — a structured breakdown of everything that makes the
            design work.
          </p>
        </Reveal>

        <Reveal delay={140} className="mt-14 overflow-hidden rounded-[28px] border border-line">
          {ROWS.map((r, i) => (
            <div
              key={r.n}
              className={`grid grid-cols-[auto_1fr_auto] items-center gap-5 bg-paper px-6 py-6 transition-colors duration-300 hover:bg-paper-2 sm:grid-cols-[64px_220px_1fr_auto] sm:gap-8 sm:px-8 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span className="font-mono text-[0.8125rem] text-ink-3">{r.n}</span>
              <h3 className="text-[1.0625rem] font-semibold text-ink">{r.name}</h3>
              <p className="col-span-3 text-[0.9375rem] leading-relaxed text-ink-2 sm:col-span-1">
                {r.desc}
              </p>
              <span className="hidden items-center justify-end sm:flex">{r.chip}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
