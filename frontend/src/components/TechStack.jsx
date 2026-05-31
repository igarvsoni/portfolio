import techstack from "../data/techstack.js";
import useScrollAnimation from "../hooks/useScrollAnimation.js";

export default function TechStack() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="stack" className="border-y border-border bg-surface/40 px-6 py-24">
      <div ref={ref} className="mx-auto max-w-6xl">
        <p className="font-mono text-sm text-accent">// tech_stack</p>
        <h2 className="mt-3 font-mono text-3xl font-semibold text-textPrimary">
          Tools I Trust In Production
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {techstack.map((tech, index) => (
            <article
              key={tech.name}
              className={`reveal rounded-lg border border-border bg-surface p-4 transition-all duration-300 hover:scale-105 hover:border-accent hover:shadow-glow ${
                isVisible ? "visible" : ""
              }`}
              style={{ transitionDelay: isVisible ? `${index * 70}ms` : "0ms" }}
            >
              <div className="text-3xl" aria-hidden="true">
                {tech.emoji}
              </div>
              <h3 className="mt-4 font-mono text-base font-semibold text-textPrimary">{tech.name}</h3>
              <p className="mt-2 font-mono text-xs text-textMuted">{tech.category}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
