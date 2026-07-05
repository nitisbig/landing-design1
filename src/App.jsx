import Nav from "./sections/Nav.jsx";
import Hero from "./sections/Hero.jsx";
import HowItWorks from "./sections/HowItWorks.jsx";
import OutputExplorer from "./sections/OutputExplorer.jsx";
import Captured from "./sections/Captured.jsx";
import ObjectPanel from "./sections/ObjectPanel.jsx";
import Faq from "./sections/Faq.jsx";
import Footer from "./sections/Footer.jsx";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <OutputExplorer />
        <Captured />
        <ObjectPanel />
        <Faq />
      </main>
      <Footer />

      {/* floating pill, bottom-left — like the reference's discount pill */}
      <a
        href="#extract"
        className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-line bg-paper/90 py-2.5 pl-3 pr-4 text-[0.8125rem] font-medium text-ink shadow-lg backdrop-blur-md transition-all duration-300 ease-swift hover:bg-paper"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[0.65rem] text-paper">
          ↗
        </span>
        Try your first URL
      </a>
    </>
  );
}
