import {useState,useEffect} from "react";
import Lake from "./Lake";

export default function Hero() {
  const [paused,setPaused]=useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(()=>{
    const query=matchMedia("(prefers-reduced-motion: reduce)");
    const change=()=>setPaused(query.matches);
    query.addEventListener("change",change);
    return ()=>query.removeEventListener("change",change);
  },[]);
  return <section id="home">
    <Lake paused={paused}/>
    <div className="wrap hero">
      <div className="intro">
        <small>Computer Science &amp; AI · IIIT Bhopal</small>
        <h1>Garv <em>Soni</em></h1>
        <h2>I build Java backends and tools for the browser.</h2>
        <p>From comparing brain MRI scans to turning live video into text, I like finding new ways to see data.</p>
        <div className="actions"><a className="primary" href="#projects">Explore projects ↓</a><a className="btn" href="#contact">Get in touch</a></div>
      </div>
      <div className="scene-caption">
        <small>Bhopal · Upper Lake</small>
        <button onClick={()=>setPaused(v=>!v)}>{paused?"▷ Play motion":"Ⅱ Pause motion"}</button>
      </div>
    </div>
  </section>;
}
