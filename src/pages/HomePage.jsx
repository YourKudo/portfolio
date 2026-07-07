import Hero from "../components/Hero";
import SkillsOrbit from "../components/SkillsOrbit";
import About from "../components/About";
import WorkSection from "../components/WorkSection";
import BeyondWork from "../components/BeyondWork";
import Contact from "../components/Contact";

function HomePage() {
  return (
    <main>
      <div className="relative overflow-x-clip bg-[#07090d]">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="h-full w-full bg-[linear-gradient(to_right,rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[size:44px_44px]" />
        </div>

        <div className="relative">
          <Hero />
          <SkillsOrbit />
          <WorkSection />
          <About />
          <BeyondWork />
        </div>
      </div>
      <Contact />
    </main>
  );
}

export default HomePage;
