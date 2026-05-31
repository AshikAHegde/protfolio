import About from "@/components/About";
import CodingProfiles from "@/components/CodingProfiles";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { floatingCta } from "@/data/content";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
      <a
        href={floatingCta.href}
        className="fixed bottom-5 right-5 z-40 rounded-full border border-accent-green/50 bg-ink-950/75 px-5 py-3 font-mono text-xs uppercase text-accent-green shadow-glow backdrop-blur transition hover:-translate-y-1 hover:border-accent-green hover:bg-accent-green hover:text-ink-950"
      >
        {floatingCta.label}
      </a>
    </>
  );
}
