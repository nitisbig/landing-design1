import { useState } from "react";
import Reveal from "../components/Reveal.jsx";

const QA = [
  {
    q: "What does url2design actually do?",
    a: "You paste a public URL. The engine loads the page, deconstructs its design — typography, color, spacing, components, motion — and hands you three files: a structured design.md, a rebuilt HTML file, and a full-page PNG capture.",
  },
  {
    q: "What's inside design.md?",
    a: "A readable breakdown of the site's design system: font stacks and type scale, the deduplicated palette with role names, spacing and radius scales, and component recipes. It's written to paste straight into a design doc or an AI coding prompt.",
  },
  {
    q: "Can I use the output in my own projects?",
    a: "The files are for inspiration and reference. Design systems themselves aren't copyrightable, but assets, logos and copy are — recreate the feel, don't ship someone else's pixels.",
  },
  {
    q: "Does it work on any website?",
    a: "Any publicly reachable URL. Pages behind logins, paywalls or aggressive bot protection can't be extracted yet.",
  },
  {
    q: "How long does an extraction take?",
    a: "Usually 30–60 seconds, depending on how heavy the page is. You'll see the files appear one by one as they're ready.",
  },
  {
    q: "Do I need an account?",
    a: "No. Paste a URL and go — your first extractions are free, no signup, no card.",
  },
];

function Row({ item, open, onToggle }) {
  return (
    <div className="border-t border-line">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:bg-paper-2 sm:px-2"
        aria-expanded={open}
      >
        <h3 className="text-[1.0625rem] font-semibold text-ink">{item.q}</h3>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-transform duration-500 ease-swift ${
            open ? "rotate-45" : ""
          }`}
          aria-hidden
        >
          +
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-500 ease-swift"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-7 text-[0.9375rem] leading-relaxed text-ink-2 sm:px-2">
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="scroll-mt-24 bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 sm:px-10 lg:grid-cols-[1fr_1.6fr] lg:px-14">
        <Reveal>
          <h2 className="max-w-[16ch] text-h2 font-semibold leading-[1.1] tracking-[-0.015em] text-balance">
            Questions, answered.
          </h2>
          <p className="mt-5 max-w-xs text-[1.0625rem] leading-relaxed text-ink-2">
            Everything people ask before their first extraction.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="border-b border-line">
            {QA.map((item, i) => (
              <Row key={i} item={item} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
