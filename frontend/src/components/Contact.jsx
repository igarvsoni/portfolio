import { useState } from "react";
import axios from "axios";
import useScrollAnimation from "../hooks/useScrollAnimation.js";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setError("");

    try {
      await axios.post(`${API_BASE_URL}/api/contact`, form);
      setStatus("success");
      setForm(initialForm);
    } catch (requestError) {
      setStatus("error");
      const serverMessage = requestError.response?.data?.message;
      const networkMessage = requestError.request
        ? "The backend did not respond. Check that Spring Boot is running on http://localhost:8080."
        : "The message could not be sent. Please try again in a moment.";

      setError(
        serverMessage ||
          requestError.message ||
          networkMessage,
      );
    }
  };

  return (
    <section id="contact" className="bg-background px-6 py-24">
      <div
        ref={ref}
        className={`reveal mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr] ${
          isVisible ? "visible" : ""
        }`}
      >
        <div>
          <p className="font-mono text-sm text-accent">// contact</p>
          <h2 className="mt-3 font-mono text-3xl font-semibold text-textPrimary">
            Let&apos;s Connect
          </h2>
          <p className="mt-5 leading-8 text-textMuted">
            I am open to learning opportunities, internships, collaborations, and project ideas.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href="mailto:garvsoni.soni13071@gmail.com"
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4 transition-all hover:border-accent hover:shadow-glow-soft"
            >
              <span aria-hidden="true">✉️</span>
              <span className="font-mono text-sm text-textPrimary">
                garvsoni.soni13071@gmail.com
              </span>
            </a>
            <a
              href="https://github.com/igarvsoni"
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4 transition-all hover:border-accent hover:shadow-glow-soft"
            >
              <span aria-hidden="true">⌘</span>
              <span className="font-mono text-sm text-textPrimary">github.com/igarvsoni</span>
            </a>
            <a
              href="https://www.linkedin.com/in/igarvsoni"
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4 transition-all hover:border-accent hover:shadow-glow-soft"
            >
              <span aria-hidden="true">in</span>
              <span className="font-mono text-sm text-textPrimary">linkedin.com/in/igarvsoni</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-lg border border-border bg-surface p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="font-mono text-sm text-textMuted">
              Name
              <input
                required
                name="name"
                value={form.name}
                onChange={updateField}
                className="mt-2 w-full rounded-lg border border-border bg-background p-3 font-sans text-textPrimary outline-none transition-colors focus:border-accent"
              />
            </label>
            <label className="font-mono text-sm text-textMuted">
              Email
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                className="mt-2 w-full rounded-lg border border-border bg-background p-3 font-sans text-textPrimary outline-none transition-colors focus:border-accent"
              />
            </label>
          </div>

          <label className="mt-4 block font-mono text-sm text-textMuted">
            Subject
            <input
              required
              name="subject"
              value={form.subject}
              onChange={updateField}
              className="mt-2 w-full rounded-lg border border-border bg-background p-3 font-sans text-textPrimary outline-none transition-colors focus:border-accent"
            />
          </label>

          <label className="mt-4 block font-mono text-sm text-textMuted">
            Message
            <textarea
              required
              name="message"
              rows="6"
              value={form.message}
              onChange={updateField}
              className="mt-2 w-full resize-y rounded-lg border border-border bg-background p-3 font-sans text-textPrimary outline-none transition-colors focus:border-accent"
            />
          </label>

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-6 flex w-full items-center justify-center rounded bg-accent px-6 py-3 font-mono font-semibold text-black transition-colors hover:bg-accentHover disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading" ? (
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-black/30 border-t-black" />
            ) : (
              "Send Message"
            )}
          </button>

          {status === "success" && (
            <p className="mt-4 rounded border border-accent/40 bg-accent/10 p-3 font-mono text-sm text-accent">
              Message accepted by the local backend.
            </p>
          )}

          {status === "error" && (
            <p className="mt-4 rounded border border-red-500/40 bg-red-500/10 p-3 font-mono text-sm text-red-300">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
