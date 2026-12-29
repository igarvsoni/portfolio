import { lazy, Suspense, useState, useEffect, useRef } from "react";
import { ArrowUpRight, Plus, Code2 } from "lucide-react";
import projects from "../data/projects";

const previews = import.meta.glob("./previews/*.jsx");
const demos = Object.fromEntries(
  Object.entries(previews).map(([path, load]) => [
    path.split("/").pop().split(".")[0],
    lazy(() =>
      load().catch(() => ({
        default: () => (
          <small>
            Preview unavailable offline. You can still read the case study.
          </small>
        ),
      })),
    ),
  ]),
);

function Preview({ project }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const Demo = demos[project.preview];
  useEffect(() => {
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          view.disconnect();
        }
      },
      { rootMargin: "500px" },
    );
    view.observe(ref.current);
    return () => view.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={"stage " + project.preview}
      role="group"
      aria-label={project.title + " interactive preview"}
    >
      {ready && (
        <Suspense fallback={<small>Loading preview…</small>}>
          <Demo />
        </Suspense>
      )}
    </div>
  );
}
function Work({ item: p, index }) {
  return (
    <article className="work" id={p.repo}>
      <Preview project={p} />
      <div className="copy">
        <small>
          0{index + 1} / {p.area}
        </small>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <ul className="tags">
          {p.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="actions">
          <a
            className="primary"
            href={p.demo || p.github}
            aria-label={
              (p.demo ? "Open demo for " : "View repository for ") + p.title
            }
          >
            {p.demo ? "Open demo" : "View repository"}
            <ArrowUpRight />
          </a>
          {p.demo && (
            <a
              href={p.github}
              aria-label={"GitHub · " + p.title + " repository"}
            >
              GitHub ↗
            </a>
          )}
        </div>
        <details>
          <summary>
            <Plus />
            Technical case study
          </summary>
          <p>
            <strong>The challenge. </strong>
            {p.problem}
          </p>
          <div className="flow">
            {[p.architecture].flat().map((part) => (
              <span key={part}>{part}</span>
            ))}
          </div>
          {p.screenshot && (
            <figure className="case-shot">
              <img
                loading="lazy"
                src={import.meta.env.BASE_URL + "images/" + p.preview + ".webp"}
                alt=""
                width="429"
                height={p.screenshot.height}
              />
              <figcaption>{p.screenshot.description}</figcaption>
            </figure>
          )}
          <p>{p.decision}</p>
          <p>
            <strong>What I learned. </strong>
            {p.lesson}
          </p>
          <a href={p.source}>
            <Code2 />
            Read the {p.title} code
          </a>
        </details>
      </div>
    </article>
  );
}
export default function Projects() {
  return (
    <section className="wrap section" id="projects" tabIndex="-1">
      <div className="heading">
        <small>01 / From Bhopal, with code</small>
        <h2>
          Selected <em>projects</em>
        </h2>
      </div>
      {projects.slice(0, 2).map((p, i) => (
        <Work key={p.repo} item={p} index={i} />
      ))}
      <div className="pair">
        {projects.slice(2).map((p, i) => (
          <Work key={p.repo} item={p} index={i + 2} />
        ))}
      </div>
    </section>
  );
}
