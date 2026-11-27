import About from "@/components/About";
import BuildEngine from "@/components/BuildEngine";
import Contact from "@/components/Contact";
import Dock from "@/components/Dock";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Record from "@/components/Record";
import Stack from "@/components/Stack";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      {/* Short boot loader, shown only in build mode */}
      <div id="boot" role="status" aria-live="polite">
        <div className="flex flex-col items-center gap-5">
          <svg width="44" height="44" viewBox="0 0 16 16" aria-hidden="true">
            <line x1="8" y1="1.6" x2="8" y2="3.6" stroke="#a1a1aa" strokeWidth="0.9" />
            <circle cx="8" cy="1.5" r="1.2" fill="#ff3b2f" />
            <rect x="2" y="3.8" width="12" height="9.6" rx="2.6" fill="#18181b" stroke="#3f3f46" strokeWidth="0.5" />
            <circle cx="5.7" cy="8.3" r="1.35" fill="#f4f4f5" />
            <circle cx="10.3" cy="8.3" r="1.35" fill="#f4f4f5" />
          </svg>
          <p className="font-mono text-xs text-zinc-400">Booting build agents</p>
          <div className="boot-bar">
            <span />
          </div>
        </div>
      </div>

      <Header />
      <main>
        <Hero />
        <Work />
        <Stack />
        <Record />
        <About />
        <Contact />
      </main>

      <Dock />
      <BuildEngine />
    </>
  );
}
