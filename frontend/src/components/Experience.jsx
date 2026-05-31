import experience from "../data/experience.js";
import useScrollAnimation from "../hooks/useScrollAnimation.js";

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="border-y border-border bg-surface/40 px-6 py-24">
      <div ref={ref} className="mx-auto max-w-6xl">
        <p className="font-mono text-sm text-accent">// education_and_journey</p>
        <h2 className="mt-3 font-mono text-3xl font-semibold text-textPrimary">
          Student Journey
        </h2>

        <div className="relative mt-12">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-accent md:left-1/2" />

          <div className="space-y-8">
            {experience.map((entry, index) => {
              const isEven = index % 2 === 0;

              return (
                <article
                  key={entry.id}
                  className={`relative grid gap-6 md:grid-cols-2 ${
                    isEven ? "timeline-entry-left" : "timeline-entry-right"
                  } ${isVisible ? "visible" : ""}`}
                  style={{ transitionDelay: isVisible ? `${index * 120}ms` : "0ms" }}
                >
                  <div
                    className={`rounded-lg border border-border bg-surface p-6 ${
                      isEven ? "ml-12 md:ml-0 md:mr-12" : "ml-12 md:col-start-2 md:ml-12"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-mono text-xl font-semibold text-textPrimary">
                        {entry.role}
                      </h3>
                      <span className="rounded bg-background px-2 py-1 font-mono text-xs text-accent">
                        {entry.type}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-sm text-accent">{entry.company}</p>
                    <p className="mt-1 font-mono text-xs text-textMuted">{entry.period}</p>
                    <ul className="mt-5 space-y-3 text-sm leading-6 text-textMuted">
                      {entry.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="font-mono text-accent">&gt;</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="pulse-dot absolute left-2.5 top-6 h-3 w-3 rounded-full bg-accent md:left-1/2 md:-translate-x-1/2" />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
