import Reveal from "../components/Reveal.jsx";

const COLUMNS = [
  {
    title: "Explore",
    links: ["How it works", "The output", "What we capture", "FAQ"],
    hrefs: ["#how", "#output", "#captured", "#faq"],
  },
  {
    title: "Product",
    links: ["Sample extraction", "Tailwind tokens", "CLI (soon)"],
    hrefs: ["#output", "#output", "#"],
  },
  {
    title: "Company",
    links: ["Our story", "Journal"],
    hrefs: ["#", "#"],
  },
  {
    title: "Contact",
    links: ["Support", "Email", "GitHub", "X"],
    hrefs: ["#", "#", "#", "#"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-paper pb-8 pt-24 sm:pt-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <Reveal className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <span className="text-[1.375rem] font-semibold tracking-[0.14em]">URL2DESIGN</span>
            <p className="mt-3 max-w-xs text-[0.9375rem] leading-relaxed text-ink-2">
              A design library from every website you love.
            </p>

            <form
              className="mt-6 flex max-w-xs items-center rounded-full bg-paper-2 p-1.5"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="min-w-0 flex-1 bg-transparent px-3.5 text-[0.875rem] text-ink placeholder:text-ink-3 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-ink px-4.5 py-2 text-[0.875rem] font-semibold text-paper transition-transform duration-300 ease-swift hover:scale-[1.04]"
              >
                Join
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[0.9375rem] font-semibold text-ink">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l, i) => (
                    <li key={l}>
                      <a
                        href={col.hrefs[i]}
                        className="text-[0.9375rem] text-ink-2 transition-colors duration-200 hover:text-ink"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[0.875rem] text-ink-3">© 2026 url2design. All rights reserved.</p>
          <div className="flex gap-6 text-[0.875rem] text-ink-2">
            <a href="#" className="transition-colors hover:text-ink">Privacy</a>
            <a href="#" className="transition-colors hover:text-ink">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
