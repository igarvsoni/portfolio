import projects from "../data/projects";

export default function Hero() {
  return <section id="home">
    <div className="wrap hero">
      <div>
        <small>Computer Science &amp; AI · IIIT Bhopal</small>
        <h1>Hi, I’m <em>Garv Soni.</em></h1>
        <h2>I build Java backends and tools for the browser.</h2>
        <p>I’m a B.Tech student in Bhopal, India. I like working on the parts of an app that connect what you see on screen to what happens behind it.</p>
        <p>Recently, I’ve been working on <a href="#NeuroSlice-MRI">NeuroSlice MRI</a>, a viewer that shows where two outlines of a brain tumour disagree.</p>
        <div className="actions"><a className="primary" href="#projects">Explore projects →</a><a className="btn" href="#contact">Get in touch</a></div>
        <div className="social"><a href="https://github.com/igarvsoni">GitHub ↗</a><a href="https://www.linkedin.com/in/igarvsoni/">LinkedIn ↗</a></div>
      </div>
      <aside>
        <small>Project index · Class of ’28</small>
        <svg viewBox="0 0 400 109" fill="none" aria-hidden="true">
          <circle cx="270" cy="54" r="40" fill="var(--sun)" />
          <path d="M0 78Q55 46 112 64T222 67Q280 50 315 61T400 48V87H0Z" fill="currentColor" opacity=".14"/>
          <path d="M0 87L80 70H101V43H97L104 30L111 43H107V70H115V54H121Q120 43 133 37Q146 43 145 54H150V70H158V43H154L161 30L168 43H164V70Q203 85 256 79T400 64V87Z" fill="currentColor" opacity=".75"/>
          <path d="M0 87H400M42 93H176M258 95H330M203 101H286M113 105H154M207 30q6-6 12 0q6-6 12 0M184 20q4-4 8 0q4-4 8 0" stroke="currentColor"/>
        </svg>
        {projects.map((p,i)=><a key={p.repo} href={"#"+p.repo}><small>0{i+1}</small><span>{p.title}<b>{p.area}</b></span>↘</a>)}
      </aside>
    </div>
  </section>;
}
