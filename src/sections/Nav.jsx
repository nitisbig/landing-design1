import { useEffect, useState } from "react";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#output", label: "The output" },
  { href: "#captured", label: "What we capture" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pill = scrolled
    ? "bg-ink/90 text-paper shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
    : "bg-white/15 text-paper";

  return (
    <header className="fixed inset-x-0 top-4 z-50 sm:top-7">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto] items-center gap-3 px-6 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <a
          href="#top"
          className={`justify-self-start rounded-full px-4 py-2 text-[0.9375rem] font-semibold tracking-[0.14em] backdrop-blur-md transition-colors duration-300 ${pill}`}
        >
          URL2DESIGN
        </a>

        <nav
          className={`hidden h-10 items-center gap-1 justify-self-center rounded-full p-1 backdrop-blur-md transition-colors duration-300 md:flex ${pill}`}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-1.5 text-[0.875rem] font-medium opacity-90 transition-all duration-300 ease-swift hover:bg-white/15 hover:opacity-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#extract"
          className="justify-self-end rounded-full bg-paper px-4.5 py-2 text-[0.9375rem] font-semibold text-ink shadow-[0_2px_12px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-swift hover:scale-[1.03]"
        >
          Extract — free
        </a>
      </div>
    </header>
  );
}
