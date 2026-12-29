import { useEffect, useRef, useState } from "react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { profile, sections } from "../data/personal";
import Sound from "./Sound";

export default function Navbar() {
  const menu = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [top, setTop] = useState(true);
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  useEffect(() => {
    const entries = Object.keys(sections)
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const update = () => {
      setTop(window.scrollY < 30);
      setActive(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 3
          ? "contact"
          : entries
              .filter(
                (el) => el.getBoundingClientRect().top < innerHeight * 0.34,
              )
              .at(-1)?.id || "",
      );
    };
    const breakpoint = matchMedia("(min-width: 981px)");
    const close = () => menu.current?.close();
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    breakpoint.addEventListener("change", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      breakpoint.removeEventListener("change", close);
    };
  }, []);
  function toggleTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setDark(!dark);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Session only */
    }
  }
  function links(mobile) {
    return Object.entries({
      ...sections,
      ...(mobile ? { activity: "GitHub activity" } : {}),
    }).map(([id, label], i) => (
      <a
        key={id}
        style={{ "--i": i }}
        href={"#" + id}
        aria-current={active === id ? "location" : undefined}
        onClick={() => {
          if (mobile) {
            menu.current.close();
            document.getElementById(id)?.focus({ preventScroll: true });
          }
        }}
      >
        {label}
      </a>
    ));
  }
  return (
    <header className={top ? "over" : "scrolled"}>
      <div className="wrap bar">
        <a className="brand" href="#home" title="Home">
          <i>GS</i> <span>{profile.name}</span>
        </a>
        <nav aria-label="Primary">{links(false)}</nav>
        {profile.resume && (
          <a className="resume" href={profile.resume} download>
            <Download size={17} />
            Resume
          </a>
        )}
        {profile.music && <Sound />}
        <button
          className="icon mode"
          onClick={toggleTheme}
          aria-label="Dark mode"
          aria-pressed={dark}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <button
          className="icon menu"
          aria-expanded={open}
          aria-controls="drawer"
          aria-label="Open navigation"
          onClick={() => {
            menu.current.showModal();
            setOpen(true);
          }}
        >
          <Menu />
        </button>
      </div>
      <dialog
        id="drawer"
        ref={menu}
        aria-label="Site navigation"
        onClose={() => setOpen(false)}
      >
        <button
          className="icon"
          aria-label="Close navigation"
          onClick={() => menu.current.close()}
        >
          <X />
        </button>
        <nav aria-label="Mobile">{links(true)}</nav>
        {profile.resume && (
          <a href={profile.resume} download>
            Download résumé
          </a>
        )}
      </dialog>
    </header>
  );
}
