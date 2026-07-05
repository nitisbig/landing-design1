const TOKENS = [
  { label: "#F6F9FC", cls: "-left-[7%] top-[34%]", delay: "0s", swatch: "#F6F9FC" },
  { label: "Suisse Intl · 600", cls: "left-[4%] top-[4%]", delay: "1.2s" },
  { label: "radius 32", cls: "left-[36%] -top-[7%]", delay: "0.6s" },
  { label: "#635BFF", cls: "right-[8%] -top-[3%]", delay: "1.8s", swatch: "#635BFF" },
  { label: "tracking -0.03em", cls: "-right-[6%] top-[26%]", delay: "0.3s" },
  { label: "shadow / soft-lg", cls: "right-[12%] top-[52%]", delay: "2.2s" },
  { label: "grid 12 · gap 24", cls: "left-[14%] top-[68%]", delay: "1.5s" },
];

function TokenPill({ label, cls, delay, swatch }) {
  return (
    <span
      className={`float-soft absolute z-10 hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[0.72rem] text-white/85 backdrop-blur-lg md:inline-flex`}
      style={{ animationDelay: delay }}
    >
      {swatch && (
        <span
          className="h-2.5 w-2.5 rounded-full ring-1 ring-white/30"
          style={{ background: swatch }}
        />
      )}
      {label}
    </span>
  );
}

/** Ghost wireframe of a webpage being scanned — the hero's centerpiece. */
function ScanCanvas() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[62%] z-0">
      <div className="relative mx-auto h-full w-[82%] max-w-[760px]">
        {/* browser frame */}
        <div className="absolute inset-x-0 top-0 h-[130%] overflow-hidden rounded-t-[24px] border border-white/12 bg-white/[0.04]">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="ml-3 h-4 w-44 rounded-full bg-white/10 sm:w-64" />
          </div>
          {/* skeleton page */}
          <div className="space-y-4 p-6 sm:p-8">
            <div className="h-7 w-3/5 rounded-md bg-white/12" />
            <div className="h-3.5 w-4/5 rounded-md bg-white/8" />
            <div className="h-3.5 w-2/3 rounded-md bg-white/8" />
            <div className="flex gap-3 pt-2">
              <div className="h-8 w-24 rounded-full bg-white/14" />
              <div className="h-8 w-24 rounded-full border border-white/14" />
            </div>
            <div className="grid grid-cols-3 gap-3 pt-4">
              <div className="h-20 rounded-xl bg-white/7" />
              <div className="h-20 rounded-xl bg-white/7" />
              <div className="h-20 rounded-xl bg-white/7" />
            </div>
          </div>
          {/* scanning beam */}
          <div className="scan-beam absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-white/16 to-transparent">
            <div className="absolute inset-x-0 top-1/2 h-px bg-white/70 shadow-[0_0_24px_4px_rgba(255,255,255,0.45)]" />
          </div>
        </div>
        {/* extracted tokens floating above the page */}
        {TOKENS.map((t) => (
          <TokenPill key={t.label} {...t} />
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="relative min-h-[94svh] overflow-hidden rounded-[32px] bg-coal">
        {/* atmosphere: soft photographic glow, no flat black */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_75%_-10%,#3a3b3d_0%,#141415_48%,#0b0b0c_100%)]" />
        <div className="absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-white/[0.05] blur-[140px]" />

        <div className="relative mx-auto flex min-h-[94svh] max-w-[1400px] flex-col px-6 pt-32 sm:px-10 sm:pt-40 lg:px-14">
          <div
            className="hero-rise relative z-20 flex flex-wrap gap-2"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 text-[0.8125rem] font-medium text-white/85 backdrop-blur-md">
              Works with any public URL
            </span>
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 text-[0.8125rem] font-medium text-white/85 backdrop-blur-md">
              Files ready in ~45 seconds
            </span>
          </div>

          <div className="relative z-20 mt-8 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-start">
            <h1
              className="hero-rise text-balance text-h1 font-semibold leading-[1.02] tracking-[-0.03em]"
              style={{ animationDelay: "0.15s" }}
            >
              <span className="text-white/55">Every website’s design.</span>
              <br />
              <span className="text-paper">In one URL.</span>
            </h1>

            <div className="hero-rise max-w-md" style={{ animationDelay: "0.3s" }}>
              <p className="text-[1.0625rem] leading-relaxed text-white/70">
                <strong className="font-semibold text-paper">A design extraction engine.</strong>{" "}
                Paste a link and url2design returns{" "}
                <strong className="font-semibold text-paper">design.md</strong>, a rebuilt{" "}
                <strong className="font-semibold text-paper">HTML</strong> file and a full-page{" "}
                <strong className="font-semibold text-paper">PNG</strong> — inspiration you can
                actually build from.
              </p>

              <form
                id="extract"
                className="mt-6 flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 p-1.5 backdrop-blur-md focus-within:border-white/40"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="url"
                  required
                  placeholder="https://stripe.com"
                  className="min-w-0 flex-1 bg-transparent px-3.5 font-mono text-[0.875rem] text-paper placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-paper px-5 py-2.5 text-[0.9375rem] font-semibold text-ink transition-transform duration-300 ease-swift hover:scale-[1.04]"
                >
                  Extract
                </button>
              </form>

              <a
                href="#output"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-[0.875rem] font-medium text-white/85 transition-colors duration-300 hover:bg-white/10"
              >
                See a sample output
                <span aria-hidden>↓</span>
              </a>
            </div>
          </div>

          <ScanCanvas />
        </div>

        {/* bottom announcement pill */}
        <a
          href="#output"
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/20 bg-white/10 py-1.5 pl-1.5 pr-4 text-[0.875rem] text-white/90 backdrop-blur-lg transition-colors duration-300 hover:bg-white/16"
        >
          <span className="rounded-full bg-paper px-2.5 py-1 text-[0.72rem] font-semibold text-ink">
            New
          </span>
          url2design now exports Tailwind tokens
          <span aria-hidden>→</span>
        </a>
      </div>
    </section>
  );
}
