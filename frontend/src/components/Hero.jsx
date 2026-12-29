import { ArrowDown, ArrowDownRight, Pause, Play, MapPin } from "lucide-react";
import Lake from "./Lake";
import { profile } from "../data/personal";
export function MotionButton({ paused, toggle }) {
  return (
    <button className="motion" onClick={toggle}>
      {paused ? <Play /> : <Pause />}
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
export default function Hero({ paused, toggle }) {
  return (
    <section id="home" className="scene">
      <Lake paused={paused} />
      <div className="wrap hero">
        <div className="intro">
          <small>Computer Science &amp; AI · {profile.college}</small>
          <h1>
            <span>
              Garv <em>Soni</em>
            </span>
          </h1>
          <h2>
            I build Java backends, intelligent applications and interactive
            experiences for the web.
          </h2>
          <p>
            I’m a Computer Science and AI student at IIIT Bhopal, exploring
            backend engineering, machine learning and creative coding.
          </p>
          <div className="actions">
            <a className="primary" href="#projects">
              Explore Projects <ArrowDownRight />
            </a>
            {profile.resume ? (
              <a className="btn" href={profile.resume} download>
                Download résumé
              </a>
            ) : (
              <a className="btn" href="#contact">
                Get in Touch
              </a>
            )}
          </div>
        </div>
        <div className="scene-caption">
          <small>
            <MapPin />
            Bhopal · Upper Lake
          </small>
          <a href="#projects" aria-label="Scroll to projects">
            <ArrowDown />
          </a>
          <MotionButton paused={paused} toggle={toggle} />
        </div>
      </div>
    </section>
  );
}
