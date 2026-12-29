import { milestones, research } from "../data/experience";
import projects from "../data/projects";

export default function Experience() {
  if (!milestones.length && !research) return null;
  return (
    <section id="experience" className="tinted" tabIndex="-1">
      <div className="wrap section">
        <div className="heading">
          <small>04 / Project experience</small>
          <h2>
            Build <em>journal</em>
          </h2>
        </div>
        <div className="journal">
          {milestones.length > 0 && (
            <ol className="timeline">
              <li className="timeline-line" aria-hidden="true" />
              {milestones.map(([date, repo, body]) => (
                <li key={repo + date} className="milestone">
                  <small>{date}</small>
                  <h3>
                    <a href={"#" + repo}>
                      {projects.find((p) => p.repo === repo)?.title} ↗
                    </a>
                  </h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          )}
          {research && (
            <section className="research" id="research">
              <small>Research tools / Synthetic study</small>
              <h3>{research.title}</h3>
              <p>{research.body}</p>
              <p>{research.scope}</p>
              <a href={research.link}>Explore the comparison ↗</a>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}
