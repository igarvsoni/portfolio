import { useState, useRef, useEffect } from "react";
import { Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { profile } from "../data/personal";
import Calendar from "./Calendar";
import projects from "../data/projects";

const key = "gs:activity:1";
const format = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});
function cached() {
  try {
    return JSON.parse(sessionStorage.getItem(key));
  } catch {
    return null;
  }
}
export default function Activity() {
  const box = useRef(null);
  const [state, setState] = useState({
    message: "Checking GitHub for recent pushes…",
  });
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const saved = cached();
      if (
        Array.isArray(saved?.items) &&
        projects.every((p) =>
          saved.items.some(
            (item) =>
              item?.name === p.repo &&
              Number.isFinite(Date.parse(item.updated)),
          ),
        ) &&
        Date.now() - saved.time < 900000
      ) {
        setState(saved);
        return;
      }
      let limited = false;
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(
          "https://api.github.com/users/igarvsoni/repos?per_page=100",
          { signal: controller.signal },
        );
        limited = [403, 429].includes(response.status);
        if (!response.ok) throw Error();
        const repos = await response.json();
        const items = projects.flatMap((p) => {
          const match = repos.find((r) => r.name === p.repo);
          return Number.isFinite(Date.parse(match?.pushed_at))
            ? [
                {
                  name: p.repo,
                  updated: match.pushed_at,
                  language: match.language,
                },
              ]
            : [];
        });
        if (items.length !== projects.length) throw Error();
        const result = {
          items,
          time: Date.now(),
          message: "Latest pushes to featured repositories · IST",
        };
        setState(result);
        try {
          sessionStorage.setItem(key, JSON.stringify(result));
        } catch {
          /* Private browsing */
        }
      } catch {
        if (box.current)
          setState({
            message:
              (limited ? "GitHub request limited. " : "GitHub unavailable. ") +
              "Showing saved commit dates · IST",
          });
      } finally {
        clearTimeout(timeout);
      }
    }
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          view.disconnect();
          load();
        }
      },
      { rootMargin: "400px" },
    );
    view.observe(box.current);
    return () => {
      controller.abort();
      view.disconnect();
    };
  }, []);
  const rows = projects
    .map((p) => ({ ...p, ...state.items?.find((x) => x.name === p.repo) }))
    .sort((a, b) => Date.parse(b.updated) - Date.parse(a.updated));
  return (
    <section ref={box} className="wrap section" id="activity" tabIndex="-1">
      <div className="heading">
        <small>05 / GitHub</small>
        <h2>
          Repository <em>activity</em>
        </h2>
      </div>
      <Calendar />
      <p role="status">{state.message}</p>
      {rows.map((p) => (
        <a className="repo" key={p.repo} href={p.github + "/commits/main/"}>
          <time dateTime={p.updated} title={p.updated}>
            {format.format(new Date(p.updated))}
          </time>
          <strong>{p.title}</strong>
          <span>{p.language || p.tags[0]}</span>↗
        </a>
      ))}
      <div className="profile social">
        <a href={profile.github}>
          <FaGithub /> @igarvsoni on GitHub
        </a>
        <a href={profile.codolio}>
          <Code2 /> Problem solving on Codolio ↗
        </a>
      </div>
    </section>
  );
}
