import { useEffect, useState } from "react";
import projects from "../data/projects";
import { getActivity } from "../data/experience";

const format = new Intl.DateTimeFormat("en-GB", {day:"numeric", month:"short", year:"numeric", timeZone:"Asia/Kolkata"});

export default function Experience() {
  const [activity, setActivity] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    getActivity(projects, controller.signal).then(setActivity).catch(() => {
      if (!controller.signal.aborted) setActivity(null);
    });
    return () => controller.abort();
  }, []);
  return <section id="activity"><div className="wrap">
    <small>04 / GitHub</small><h2>Project <em>activity</em></h2>
    <p>{activity ? "Latest pushes to featured repositories" : "Saved commit dates for featured repositories"}</p>
    {[...(activity || projects)].sort((a,b)=>Date.parse(b.updated)-Date.parse(a.updated)).map(p =>
      <a key={p.repo} className="row" href={p.github+"/commits/main/"}>
        <time dateTime={p.updated}>{format.format(new Date(p.updated))}</time><strong>{p.title}</strong>↗
      </a>)}
  </div></section>;
}
