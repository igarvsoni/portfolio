import { useState } from "react";
import axios from "axios";

const api = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? "http://localhost:8080" : "");
const email = "garvsoni.soni13071@gmail.com";

export default function Contact() {
  const [status, setStatus] = useState("");
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("Sending…");
    try {
      await axios.post(api+"/api/contact", Object.fromEntries(new FormData(form)), {timeout:10000});
      form.reset();
      setStatus("Message received.");
    } catch {
      setStatus("Unable to send. Please use the email link above.");
    }
  }
  return <section id="contact"><div className="wrap">
    <small>05 / Contact</small><h2>Get in <em>touch</em></h2>
    <p>I’m open to internships and collaborations on Java backends and open-source web apps.</p>
    <div className="social"><a href={"mailto:"+email}>{email} ↗</a>
      <a href="https://www.linkedin.com/in/igarvsoni/">LinkedIn ↗</a>
      <a href="https://github.com/igarvsoni">GitHub ↗</a>
    </div>
    {api && <form onSubmit={submit}>
      {["Name","Email","Subject"].map(label=><label key={label}>{label}
        <input name={label.toLowerCase()} required type={label==="Email"?"email":"text"}/></label>)}
      <label>Message<textarea name="message" rows="5" required/></label>
      <button className="primary" disabled={status==="Sending…"}>Send message</button>
      <p role="status">{status}</p>
    </form>}
  </div></section>;
}
