import skills from "../data/techstack";

export default function TechStack() {
  return <section id="skills"><div className="wrap">
    <small>03 / Skills</small><h2>My <em>toolkit</em></h2>
    {skills.map(([area,tools,repo])=><a className="row" href={"#"+repo} key={area}><strong>{area}</strong><span>{tools}</span>↗</a>)}
  </div></section>;
}
