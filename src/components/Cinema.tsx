import { useEffect, useState } from "react";
import { certifications, hackathons, profile, projects, skills } from "../data/profile";
import { Thumb } from "./Projects";

type Shot = { kicker: string; title: string; text?: string; images?: string[]; full?: boolean; red?: boolean; project?: (typeof projects)[number]; secs: number };

const certs = [...certifications.map((c) => c.image), ...hackathons.map((h) => h.certificate).filter(Boolean)];

const shots: Shot[] = [
  { kicker: "JAYADWAJ MS presents", title: "A story of building", secs: 3.5 },
  { kicker: "The engineer", title: profile.name, text: "Engineering the future, one idea at a time.", images: ["hero-bg.webp"], full: true, secs: 5 },
  { kicker: "Origin", title: "CVR College of Engineering", text: "Computer Science student. Developer. AI enthusiast. CGPA 8.9/10.", secs: 4 },
  { kicker: "The arsenal", title: "Skills", text: skills.flatMap((s) => s.items).join("  ·  "), secs: 5 },
  ...projects.map((p, i) => ({ kicker: `Mission ${i + 1} of ${projects.length}`, title: p.title, project: p, secs: 2.4 })),
  { kicker: "All projects", title: "Assembled", images: projects.map((p) => p.image).filter(Boolean), secs: 4 },
  { kicker: "The founder", title: "Entrepreneur", text: "Vision Care  ·  AgriConnect", images: ["hero-bg.webp"], full: true, red: true, secs: 7 },
  { kicker: "The battles", title: `${hackathons.length} hackathons`, text: hackathons.map((h) => h.name).join("  ·  "), secs: 5 },
  { kicker: "The honours", title: "Certificates", images: certs, secs: 6 },
  { kicker: "The next chapter", title: "Let's build something extraordinary", text: profile.email, secs: 4 },
];

export function Movie() {
  const [at, setAt] = useState(() => (matchMedia("(prefers-reduced-motion: reduce)").matches ? -1 : 0));
  const [paused, setPaused] = useState(false);
  const playing = at >= 0;
  const shot = shots[at];

  useEffect(() => {
    document.body.style.overflow = playing ? "hidden" : "";
    document.getElementById("root")?.classList.toggle("watching", playing);
  }, [playing]);

  useEffect(() => {
    if (!shot || paused) return;
    const t = window.setTimeout(() => {
      if (at === shots.length - 1) { window.scrollTo(0, 0); setAt(-1); } else setAt(at + 1);
    }, shot.secs * 1000);
    return () => window.clearTimeout(t);
  }, [at, paused, shot]);

  if (!shot)
    return <button type="button" className="btn btn-primary replay" onClick={() => { setPaused(false); setAt(0); }}>▶ Play the movie</button>;

  return (
    <div className={`movie ${paused ? "halt" : ""}`} role="dialog" aria-label="Portfolio movie">
      <div key={at} className={`shot ${shot.full ? "full" : ""} ${shot.red ? "red" : ""}`} style={{ animationDuration: `${shot.secs}s` }}>
        {shot.images && (
          <div className={shot.images.length > 1 ? "wall" : "frame"}>
            {shot.images.map((src, i) => <img key={src} src={src} alt="" style={{ animationDelay: `${i * 0.25}s` }} />)}
          </div>
        )}
        {shot.project && <div className={`reel ${at % 2 ? "rtl" : ""}`}><Thumb p={shot.project} /></div>}
        <div className="words">
          <p className="kicker">{shot.kicker}</p>
          <h2>{shot.title}</h2>
          {shot.text && <p className="line">{shot.text}</p>}
        </div>
      </div>
      <div className="controls">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setAt(-1)}>Skip to portfolio</button>
      </div>
    </div>
  );
}

export function Credits() {
  const lines = ["Directed and developed by", profile.name, "Featuring", ...projects.map((p) => p.title), "Filmed at", profile.college, "To be continued…"];
  return (
    <div className="credits" aria-label="End credits">
      <ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul>
    </div>
  );
}
