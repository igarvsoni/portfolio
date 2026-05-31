import useScrollAnimation from "../hooks/useScrollAnimation.js";

const highlights = [
  {
    icon: "🎓",
    title: "IIIT Bhopal Student",
    description: "Engineering student building a strong foundation before graduating in 2028.",
  },
  {
    icon: "🌱",
    title: "Curious Learner",
    description: "Always learning new concepts, tools, and better ways to build.",
  },
  {
    icon: "🛠️",
    title: "Project Builder",
    description: "Enjoy turning ideas into small practical apps and improving them.",
  },
  {
    icon: "🏸",
    title: "Badminton Player",
    description: "Play badminton to stay active, focused, and competitive.",
  },
];

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="bg-background px-6 py-24">
      <div
        ref={ref}
        className={`reveal mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[240px_1fr] ${
          isVisible ? "visible" : ""
        }`}
      >
        <div className="flex justify-center md:justify-start">
          <div className="flex h-[120px] w-[120px] items-center justify-center rounded-full bg-accent font-mono text-4xl font-bold text-background shadow-glow">
            GS
          </div>
        </div>

        <div>
          <p className="font-mono text-sm text-accent">// about_me</p>
          <h2 className="mt-3 font-mono text-3xl font-semibold text-textPrimary">
            Learning By Building
          </h2>
          <p className="mt-5 max-w-3xl leading-8 text-textMuted">
            I am Garv Soni, a college student at IIIT Bhopal, expected to graduate in 2028. I am
            interested in backend development and enjoy learning by making new things, especially
            with Java, Spring Boot, APIs, and databases.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((highlight) => (
              <article
                key={highlight.title}
                className="rounded-lg border border-border bg-surface p-4 transition-all duration-300 hover:border-accent hover:shadow-glow-soft"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl" aria-hidden="true">
                    {highlight.icon}
                  </span>
                  <div>
                    <h3 className="font-mono text-base font-semibold text-textPrimary">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-textMuted">{highlight.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
