import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

export default function App() {
  return <>
    <a className="skip" href="#projects">Skip to projects</a>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Projects />
      <TechStack />
      <Experience />
      <Contact />
    </main>
    <footer>© Garv Soni <a href="#home">Back to top ↑</a></footer>
  </>;
}
