import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import Activity from "./components/Activity";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import { useMotion } from "./animations/motion";

const media = matchMedia("(prefers-reduced-motion: reduce)");
export default function App() {
  const [paused, setPaused] = useState(media.matches);
  useEffect(() => {
    const change = () => setPaused(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useMotion(paused);
  return (
    <div data-paused={paused}>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <Hero paused={paused} toggle={() => setPaused((v) => !v)} />
        <Projects />
        <About />
        <TechStack />
        <Experience />
        <Activity />
        <Gallery />
        <Contact paused={paused} toggle={() => setPaused((v) => !v)} />
      </main>
    </div>
  );
}
