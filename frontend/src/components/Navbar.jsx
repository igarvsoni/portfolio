import Sound from "./Sound";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === "dark");
  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try { localStorage.setItem("theme", theme); } catch {}
  }
  return <header onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
    <div className="bar">
      <a className="brand" href="#home" onClick={()=>setOpen(false)}><i>GS</i> Garv Soni</a>
      <nav id="links" className={open ? "open" : ""}>
        {["Education","Projects","Skills","Activity","Contact"].map(name =>
          <a key={name} href={"#"+name.toLowerCase()} onClick={()=>setOpen(false)}>{name}</a>)}
      </nav>
      <Sound />
      <button className="mode" onClick={toggle} aria-label="Dark mode" aria-pressed={dark}>{dark ? "☼" : "☾"}</button>
      <button className="menu" aria-controls="links" aria-expanded={open} onClick={()=>setOpen(!open)}>{open ? "Close" : "Menu"}</button>
    </div>
  </header>;
}
