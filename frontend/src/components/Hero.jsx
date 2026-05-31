import { Link } from "react-scroll";
import { TypeAnimation } from "react-type-animation";

function TerminalCard() {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface shadow-glow">
      <div className="flex items-center gap-2 border-b border-border bg-background px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-accent" />
        <span className="ml-2 font-mono text-xs text-textMuted">UserController.java</span>
      </div>
      <pre className="overflow-x-auto p-6 font-mono text-sm leading-relaxed text-textPrimary">
        <code>
          <span className="text-[#8b949e]">// production-ready REST endpoint</span>
          {"\n"}
          <span className="text-[#ff7b72]">@RestController</span>
          {"\n"}
          <span className="text-[#ff7b72]">@RequestMapping</span>
          <span>(</span>
          <span className="text-[#a5d6ff]">"/api/v1/users"</span>
          <span>)</span>
          {"\n"}
          <span className="text-[#ff7b72]">public class</span>
          <span> </span>
          <span className="text-[#d2a8ff]">UserController</span>
          <span> {"{"}</span>
          {"\n\n"}
          <span>  </span>
          <span className="text-[#ff7b72]">@GetMapping</span>
          <span>(</span>
          <span className="text-[#a5d6ff]">"/{"{id}"}"</span>
          <span>)</span>
          {"\n"}
          <span>  </span>
          <span className="text-[#ff7b72]">public</span>
          <span> ResponseEntity&lt;UserDTO&gt; </span>
          <span className="text-[#d2a8ff]">getUser</span>
          <span>(Long id) {"{"}</span>
          {"\n"}
          <span>    </span>
          <span className="text-[#ff7b72]">return</span>
          <span> ResponseEntity.ok(service.</span>
          <span className="text-[#d2a8ff]">findById</span>
          <span>(id));</span>
          {"\n"}
          <span>  {"}"}</span>
          {"\n"}
          <span>{"}"}</span>
        </code>
      </pre>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="dot-grid relative flex min-h-screen items-center px-6 pt-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 py-20 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-sm text-textMuted">
            <span className="text-accent">//</span> backend_learner
          </p>
          <div>
            <h1 className="font-mono text-5xl font-bold leading-tight text-textPrimary md:text-7xl">
              Garv Soni
            </h1>
            <div className="mt-4 min-h-9 font-mono text-xl text-accent md:text-2xl">
              <TypeAnimation
                sequence={[
                  "Student Developer",
                  1600,
                  "Spring Boot Learner",
                  1600,
                  "Backend Enthusiast",
                  1600,
                ]}
                speed={45}
                repeat={Infinity}
              />
            </div>
          </div>
          <p className="max-w-xl text-lg leading-8 text-textMuted">
            College student at IIIT Bhopal learning backend development by building APIs, exploring
            Spring Boot, and turning ideas into working projects.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="projects"
              smooth
              duration={500}
              offset={-64}
              className="cursor-pointer rounded bg-accent px-6 py-3 font-mono text-sm font-semibold text-black transition-colors hover:bg-accentHover"
            >
              View Projects
            </Link>
            <Link
              to="contact"
              smooth
              duration={500}
              offset={-64}
              className="cursor-pointer rounded border border-border px-6 py-3 font-mono text-sm font-semibold text-accent transition-all hover:border-accent hover:shadow-glow"
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="hidden md:block">
          <TerminalCard />
        </div>
      </div>

      <Link
        to="about"
        smooth
        duration={500}
        offset={-64}
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 flex h-10 w-10 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-border font-mono text-accent transition-all hover:border-accent hover:shadow-glow"
      >
        v
      </Link>
    </section>
  );
}
