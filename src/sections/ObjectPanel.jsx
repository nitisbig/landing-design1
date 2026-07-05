import Reveal from "../components/Reveal.jsx";

function SpecPill({ label, cls, delay }) {
  return (
    <span
      className={`float-soft absolute inline-flex items-center gap-1.5 rounded-full bg-paper px-3.5 py-1.5 text-[0.8125rem] font-medium text-ink shadow-[0_2px_12px_rgba(0,0,0,0.18)] ${cls}`}
      style={{ animationDelay: delay }}
    >
      {label}
    </span>
  );
}

/** The "product shot": a floating stack of the three output files. */
function FileStack() {
  return (
    <div className="relative h-52 w-64 sm:h-60 sm:w-72">
      {/* page.png — back */}
      <div className="absolute left-0 top-8 h-40 w-32 -rotate-6 overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
        <div className="h-10 bg-coal p-2">
          <div className="h-1.5 w-12 rounded-sm bg-white/70" />
        </div>
        <div className="space-y-1.5 p-2.5">
          <div className="h-1.5 w-16 rounded-sm bg-ink/50" />
          <div className="grid grid-cols-2 gap-1">
            <div className="h-7 rounded-sm bg-paper-3" />
            <div className="h-7 rounded-sm bg-paper-3" />
          </div>
          <div className="h-1.5 w-12 rounded-sm bg-ink/20" />
          <div className="h-1.5 w-14 rounded-sm bg-ink/20" />
        </div>
      </div>
      {/* index.html — middle */}
      <div className="absolute right-0 top-12 h-40 w-32 rotate-6 overflow-hidden rounded-xl bg-coal-2 p-3 font-mono text-[0.6rem] leading-[1.8] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
        <span className="block text-white/40">&lt;!doctype html&gt;</span>
        <span className="block text-white/70">&lt;section class=</span>
        <span className="block pl-2 text-white/50">"rounded-[32px]</span>
        <span className="block pl-2 text-white/50">bg-coal px-3"&gt;</span>
        <span className="block text-white/70">&lt;h1&gt;…&lt;/h1&gt;</span>
        <span className="block text-white/40">&lt;/section&gt;</span>
      </div>
      {/* design.md — front */}
      <div className="float-soft absolute left-1/2 top-0 h-44 w-36 -translate-x-1/2 overflow-hidden rounded-xl bg-white p-3.5 shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
        <span className="font-mono text-[0.68rem] font-medium text-ink"># design.md</span>
        <div className="mt-2.5 space-y-1.5">
          <div className="h-1.5 w-4/5 rounded-sm bg-ink/70" />
          <div className="h-1.5 w-3/5 rounded-sm bg-ink/25" />
          <div className="h-1.5 w-2/3 rounded-sm bg-ink/25" />
          <div className="mt-2 flex gap-1">
            {["#0A0A0A", "#635BFF", "#E3E3E3"].map((c) => (
              <span key={c} className="h-3.5 w-3.5 rounded-full ring-1 ring-line" style={{ background: c }} />
            ))}
          </div>
          <div className="h-1.5 w-3/4 rounded-sm bg-ink/25" />
          <div className="h-1.5 w-1/2 rounded-sm bg-ink/25" />
        </div>
      </div>
    </div>
  );
}

export default function ObjectPanel() {
  return (
    <section className="bg-paper py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <Reveal className="text-center">
          <h2 className="mx-auto max-w-[22ch] text-h2 font-semibold leading-[1.1] tracking-[-0.015em] text-balance">
            Three files. Built to outlast every redesign.
          </h2>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <div className="relative flex h-[420px] items-center justify-center overflow-hidden rounded-[32px] bg-[linear-gradient(180deg,#3a3b3d_0%,#6b6c6e_55%,#b9bab9_100%)] sm:h-[480px]">
            <FileStack />
            <SpecPill label="⌘ 3 files" cls="left-[12%] top-[22%] hidden sm:inline-flex" delay="0.4s" />
            <SpecPill label="◍ Markdown-first" cls="right-[10%] top-[30%] hidden sm:inline-flex" delay="1.6s" />
            <SpecPill label="⏱ ~45 s" cls="left-[18%] bottom-[20%] hidden sm:inline-flex" delay="2.4s" />
            <SpecPill label="⃠ No signup" cls="right-[16%] bottom-[14%]" delay="0.9s" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
