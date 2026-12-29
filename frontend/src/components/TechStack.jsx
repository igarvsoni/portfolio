import { useState } from "react";
import {
  SiSpringboot,
  SiFlask,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss,
  SiVite,
  SiPython,
  SiNumpy,
  SiScipy,
  SiPytorch,
  SiGit,
  SiGithub,
  SiApachemaven,
  SiGradle,
  SiGithubactions,
  SiOpenjdk,
} from "react-icons/si";
import {
  Network,
  KeyRound,
  Brush,
  Brain,
  Box,
  Server,
  Code2,
  Microscope,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import groups from "../data/techstack";
import projects from "../data/projects";
import { profile } from "../data/personal";

const marks = {
  Java: SiOpenjdk,
  "Spring Boot": SiSpringboot,
  "REST APIs": Network,
  "OAuth 2.0": KeyRound,
  Flask: SiFlask,
  JavaScript: SiJavascript,
  React: SiReact,
  HTML: SiHtml5,
  CSS: SiCss,
  Vite: SiVite,
  "Canvas API": Brush,
  Python: SiPython,
  NumPy: SiNumpy,
  SciPy: SiScipy,
  PyTorch: SiPytorch,
  MONAI: Brain,
  NiBabel: Box,
  Git: SiGit,
  GitHub: SiGithub,
  Maven: SiApachemaven,
  Gradle: SiGradle,
  "GitHub Actions": SiGithubactions,
};
const icons = [Server, Code2, Microscope, Wrench];
export default function TechStack() {
  const [choice, setChoice] = useState(groups[0][1][1]);
  const [hidden, setHidden] = useState(null);
  return (
    <section id="skills" className="wrap section" tabIndex="-1">
      <div className="heading">
        <small>03 / Skills</small>
        <h2>
          Tools in <em>practice</em>
        </h2>
      </div>
      {groups.map(([category, skills], i) => {
        const Icon = icons[i] || Code2;
        return (
          <div key={category} className="skill-group">
            <h3>
              <Icon />
              {category}
            </h3>
            <div className="choices">
              {skills.map((skill) => {
                const [name, repo, example] = skill;
                const Mark = marks[name] || Code2;
                const project = projects.find((p) => p.repo === repo);
                return (
                  <button
                    key={name}
                    aria-pressed={choice === skill}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setHidden(skill);
                    }}
                    onFocus={() => setHidden(null)}
                    onMouseEnter={() => setHidden(null)}
                    onClick={() => setChoice(skill)}
                    aria-describedby={"tip" + i + name.replaceAll(" ", "")}
                  >
                    <Mark aria-hidden="true" />
                    {name}
                    <span
                      role="tooltip"
                      hidden={hidden === skill}
                      id={"tip" + i + name.replaceAll(" ", "")}
                    >
                      {project?.title || "Portfolio"} · {example}
                    </span>
                  </button>
                );
              })}
            </div>
            {skills.includes(choice) && (
              <div className="example" role="status">
                {choice[0]} · {choice[2]}{" "}
                <a
                  href={
                    choice[1] === "portfolio"
                      ? profile.github + "/portfolio"
                      : "#" + choice[1]
                  }
                >
                  {projects.find((p) => p.repo === choice[1])?.title ||
                    "Portfolio source"}{" "}
                  <ArrowUpRight />
                </a>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
