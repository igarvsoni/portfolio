import projects from "../data/projects.js";
import useScrollAnimation from "../hooks/useScrollAnimation.js";

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="bg-background px-6 py-24">
      <div ref={ref} className="mx-auto max-w-6xl">
        <p className="font-mono text-sm text-accent">// projects</p>
        <h2 className="mt-3 font-mono text-3xl font-semibold text-textPrimary">
          Backend Systems And APIs
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`reveal flex min-h-[320px] flex-col rounded-lg border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-glow-soft ${
                isVisible ? "visible" : ""
              }`}
              style={{ transitionDelay: isVisible ? `${index * 90}ms` : "0ms" }}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-mono text-xl font-semibold text-accent">{project.title}</h3>
                <span className="rounded border border-accent/50 px-2 py-1 font-mono text-xs text-accent">
                  {project.status}
                </span>
              </div>

              <p className="mt-5 flex-1 leading-7 text-textMuted">{project.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[#1f2937] px-3 py-1 font-mono text-xs text-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href={project.github}
                  className="flex-1 rounded border border-border px-4 py-2 text-center font-mono text-sm text-textPrimary transition-colors hover:border-accent hover:text-accent"
                >
                  GitHub
                </a>
                <a
                  href={project.demo}
                  className="flex-1 rounded bg-accent px-4 py-2 text-center font-mono text-sm font-semibold text-black transition-colors hover:bg-accentHover"
                >
                  Live Demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
