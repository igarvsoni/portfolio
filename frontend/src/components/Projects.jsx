import projects from "../data/projects";

export default function Projects() {
  return <section id="projects"><div className="wrap">
    <small>02 / Portfolio</small>
    <h2>Selected <em>projects</em></h2>
    <div className="grid">{projects.map(p =>
      <article key={p.repo} id={p.repo}>
        <small>{p.area}</small>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <ul>{p.tags.map(t=><li key={t}>{t}</li>)}</ul>
        <div className="social">
          {p.demo && <a href={p.demo}>Try demo ↗</a>}
          <a href={p.github}>GitHub ↗</a><a href={p.source}>Read code ↗</a>
        </div>
      </article>)}</div>
  </div></section>;
}
