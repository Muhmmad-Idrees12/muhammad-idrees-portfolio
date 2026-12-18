import { useState } from "react";
import Wave from "./Wave";
import useEffects from "./useEffects";
import { nav, rowOne, rowTwo, services, skills, steps, whatsapp, email } from "./data";

const filters = ["All", "Frontend", "Other"];
const group = (s: string) => (/Python|AI/.test(s) ? "Other" : "Frontend");

export default function App() {
  const [filter, setFilter] = useState("All");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  useEffects();
  const sendUrl = name || message ? `${whatsapp}?text=${encodeURIComponent(`${name}: ${message}`)}` : whatsapp;

  return (
    <>
      <canvas id="three" aria-hidden="true" />
      <div className="bar" /><div className="noise" /><div className="dot" />
      <div className="wrap">
        <header>
          <a className="logo" href="#" aria-label="Muhammad Idrees"><Wave text="Muhammad Idrees" /></a>
          <nav>{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        </header>

        <div className="hero">
          <div>
            <h1 aria-label="Where code meets craft">
              <Wave text="Where code meets craft" start={14} /><span><Wave text="*" start={33} /></span>
            </h1>
            <p>I’m Muhammad Idrees, a front-end developer learning by building, with 4 months of hands-on experience in React and Next.js.</p>
            <a className="btn" href="#contact">Start a project</a>
          </div>
          <div className="visual">
            <div className="box"><div className="big">4</div><h3>Months on the front end</h3><p>I practise writing clean, maintainable code through my own projects on GitHub.</p></div>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div>{[...rowOne, ...rowOne].map((t, i) => <span key={i}>{t}</span>)}</div>
          <div className="rev">{[...rowTwo, ...rowTwo].map((t, i) => <span key={i}>{t}</span>)}</div>
        </div>

        <section id="services">
          <h2 aria-label="Services"><Wave text="Services" /></h2>
          <div className="grid">{services.map(([t, d]) => <div className="box" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        <section id="stack">
          <h2 aria-label="Tech stack"><Wave text="Tech stack" /></h2>
          <div className="tabs">
            {filters.map((f) => <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
          <ul className="skills">
            {skills.map((s) => <li key={s} hidden={filter !== "All" && group(s) !== filter}>{s}</li>)}
          </ul>
        </section>

        <section id="about">
          <h2 aria-label="About me"><Wave text="About me" /></h2>
          <div className="about">
            <pre className="box code"><code>
              <b>const</b>{" developer = {\n  name: "}<i>"Muhammad Idrees"</i>{",\n  role: "}<i>"Front-end developer"</i>
              {",\n  experience: "}<i>"4 months"</i>{",\n  stack: ["}<i>"React"</i>{", "}<i>"Next.js"</i>{", "}<i>"TypeScript"</i>
              {"],\n  openToWork: "}<b>true</b>{",\n};"}
            </code></pre>
            <div>{steps.map(([t, d]) => <div className="row" key={t}><strong>{t}</strong><p>{d}</p></div>)}</div>
          </div>
        </section>

        <section id="experience">
          <h2 aria-label="Journey"><Wave text="Journey" /></h2>
          <div className="row"><strong>Last 4 months</strong><div><h3>Front-end development</h3><p>Building projects with HTML, CSS, Tailwind CSS, JavaScript, TypeScript, React and Next.js.</p></div></div>
        </section>

        <section id="contact">
          <div className="cta">
            <h2 aria-label="Have a project in mind?"><Wave text="Have a project in mind?" /></h2>
            <p>
              <a className="btn" href={whatsapp} target="_blank" rel="noopener">WhatsApp 03390300812</a>{" "}
              <a className="btn" href={`mailto:${email}`}>{email}</a>
            </p>
          </div>
        </section>
        <section>
          <h2 aria-label="Send a message"><Wave text="Send a message" /></h2>
          <input aria-label="Your name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          <textarea rows={4} aria-label="Your message" placeholder="Your message" value={message} onChange={(e) => setMessage(e.target.value)} />
          <a className="btn" href={sendUrl} target="_blank" rel="noopener">Send on WhatsApp</a>
        </section>
        <footer>© 2026 Muhammad Idrees</footer>
      </div>
    </>
  );
}
