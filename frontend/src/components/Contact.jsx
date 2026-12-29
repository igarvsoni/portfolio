import { useState } from "react";
import { Copy, ArrowUp, Mail, Code2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/personal";
import Lake from "./Lake";
import { MotionButton } from "./Hero";
const api =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "http://localhost:8080" : "");
function ContactForm() {
  const [status, setStatus] = useState("");
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Sending…");
    try {
      const response = await fetch(api + "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(10000),
      });
      if (
        response.status !== 202 ||
        (await response.json()).message !== "Contact message accepted"
      )
        throw Error();
      form.reset();
      setStatus(
        "The contact service accepted your message. Email delivery is unconfirmed.",
      );
    } catch {
      setStatus("Could not send. Please use the email link instead.");
    }
  }
  return (
    <form onSubmit={submit}>
      {["Name", "Email", "Subject"].map((name) => (
        <label key={name}>
          {name}
          <input
            required
            name={name.toLowerCase()}
            type={name === "Email" ? "email" : "text"}
          />
        </label>
      ))}
      <label>
        Message
        <textarea required name="message" rows="4" />
      </label>
      <button className="primary" disabled={status === "Sending…"}>
        Send message
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
export default function Contact({ paused, toggle }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Select this address to copy it manually: " + profile.email);
    }
  }
  return (
    <section id="contact" className="scene" tabIndex="-1">
      <Lake paused={paused} footer />
      <div className="wrap closing">
        <div>
          <small>06 / Contact</small>
          <h2>
            Let’s build something <em>together.</em>
          </h2>
          <p>
            I’m open to internships, research collaborations and interesting
            software engineering projects.
          </p>
          <div className="actions">
            <a className="primary" href={"mailto:" + profile.email}>
              <Mail />
              Email me
            </a>
            <button className="btn" onClick={copy}>
              <Copy />
              Copy email
            </button>
          </div>
          <p className="feedback" role="status">
            {message}
          </p>
          <div className="social">
            <a href={profile.github}>
              <FaGithub /> GitHub
            </a>
            <a href={profile.linkedin}>
              <FaLinkedin /> LinkedIn
            </a>
            <a href={profile.codolio}>
              <Code2 /> Codolio
            </a>
            {profile.resume && (
              <a download href={profile.resume}>
                Résumé
              </a>
            )}
          </div>
          {api && (
            <details>
              <summary>Contact form</summary>
              <ContactForm />
            </details>
          )}
        </div>
      </div>
      <footer className="wrap">
        <span>
          © {new Date().getFullYear()} · Designed and developed by Garv Soni in
          Bhopal, India.
        </span>
        <MotionButton paused={paused} toggle={toggle} />
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </section>
  );
}
