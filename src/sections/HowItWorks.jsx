import Reveal from "../components/Reveal.jsx";

function UrlMock() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-6">
      <div className="flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
        <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
        <span className="truncate font-mono text-[0.78rem] text-ink-2">https://linear.app</span>
      </div>
      <div className="ml-6 flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5 opacity-70">
        <span className="h-2 w-2 shrink-0 rounded-full bg-ink-3" />
        <span className="truncate font-mono text-[0.78rem] text-ink-3">https://stripe.com</span>
      </div>
      <div className="ml-12 flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5 opacity-40">
        <span className="h-2 w-2 shrink-0 rounded-full bg-ink-3" />
        <span className="truncate font-mono text-[0.78rem] text-ink-3">https://nor.ma</span>
      </div>
    </div>
  );
}

function DeconstructMock() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-6">
      <div className="flex items-end gap-3">
        <span className="text-[2.6rem] font-semibold leading-none tracking-[-0.03em] text-ink">Aa</span>
        <span className="pb-1 font-mono text-[0.7rem] text-ink-3">display / 600 / -0.03em</span>
      </div>
      <div className="flex gap-1.5">
        {["#0A0A0A", "#6B6B6B", "#F5F5F5", "#635BFF", "#00D4B8"].map((c) => (
          <span key={c} className="h-7 flex-1 rounded-md ring-1 ring-line" style={{ background: c }} />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-ink px-3 py-1.5 text-[0.7rem] font-medium text-paper">Button</span>
        <span className="rounded-full border border-line px-3 py-1.5 text-[0.7rem] font-medium text-ink-2">Ghost</span>
        <span className="font-mono text-[0.7rem] text-ink-3">radius · 9999</span>
      </div>
    </div>
  );
}

function FilesMock() {
  const files = [
    { name: "design.md", meta: "12 KB · tokens & recipes", accent: true },
    { name: "index.html", meta: "48 KB · rebuilt page" },
    { name: "page.png", meta: "2.4 MB · full-page capture" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 p-6">
      {files.map((f) => (
        <div
          key={f.name}
          className={`flex items-center justify-between rounded-2xl border px-4 py-3 ${
            f.accent ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink"
          }`}
        >
          <span className="font-mono text-[0.8rem] font-medium">{f.name}</span>
          <span className={`text-[0.7rem] ${f.accent ? "text-white/60" : "text-ink-3"}`}>{f.meta}</span>
        </div>
      ))}
    </div>
  );
}

const STEPS = [
  {
    n: "1",
    title: "Paste a URL",
    body: "Any public website you admire, once.",
    Mock: UrlMock,
  },
  {
    n: "2",
    title: "We deconstruct it",
    body: "Fonts, colors, spacing, components — every token catalogued.",
    Mock: DeconstructMock,
  },
  {
    n: "3",
    title: "Files appear",
    body: "design.md, HTML and PNG — ready to build from.",
    Mock: FilesMock,
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <h2 className="text-h2 font-semibold leading-[1.1] tracking-[-0.015em] text-balance">
            How it works.
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-ink-2">
            Paste a link once, then let the engine do the rest — one URL in, a complete design
            reference out.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal
              key={s.n}
              delay={i * 110}
              className="flex flex-col overflow-hidden rounded-[28px] border border-line bg-paper"
            >
              <div className="p-6 pb-4 sm:p-7 sm:pb-4">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line text-[0.8125rem] font-semibold">
                  {s.n}
                </span>
                <h3 className="mt-4 text-h3 font-semibold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{s.body}</p>
              </div>
              <div className="m-3 mt-auto h-56 rounded-[20px] bg-paper-2">
                <s.Mock />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
