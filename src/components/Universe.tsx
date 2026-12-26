import { useEffect, useRef, useState } from "react";
import { hackathons, projects } from "../data/profile";
import { Reveal, Section } from "./ui";

const stars: [string, number, number, string][] = [
  ["Python", 16, 22, "My route into AI/ML, automation and back-end work. HackerRank Python (Basic) certified."],
  ["C", 8, 62, "Procedural programming fundamentals."],
  ["C++", 30, 82, "Object-oriented programming and problem solving."],
  ["Java", 34, 46, "Object-oriented programming fundamentals."],
  ["DSA", 50, 16, "Data structures, recursion and time complexity analysis."],
  ["Web Dev", 64, 50, "React, JavaScript, Node.js and FastAPI applications."],
  ["SQL", 56, 84, "Relational data modelling and queries, including PostgreSQL."],
  ["AI/ML", 82, 24, "Fundamentals, computer vision and OpenCV."],
  ["Problem Solving", 82, 72, "Breaking hard problems into testable steps."],
];
const links = [[0,1],[0,3],[0,4],[1,2],[2,3],[3,5],[4,5],[4,7],[5,6],[5,8],[6,8],[7,8]];

export function Skills() {
  const [on, setOn] = useState(0);
  return (
    <Section id="skills" title="Skills" intro="Hover, tap or focus a star to see how I use it.">
      <div className="glass relative h-[26rem]">
        <svg aria-hidden className="absolute inset-0 size-full">
          {links.map(([a, b]) => <line key={`${a}-${b}`} x1={`${stars[a][1]}%`} y1={`${stars[a][2]}%`} x2={`${stars[b][1]}%`} y2={`${stars[b][2]}%`}
            className={a === on || b === on ? "stroke-cyan" : "stroke-white/15"} />)}
        </svg>
        {stars.map(([name, x, y], i) => (
          <button key={name} type="button" aria-pressed={on === i} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}
            style={{ left: `${x}%`, top: `${y}%` }} className={`star ${on === i ? "star-on" : ""}`}>{name}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-5 text-lg"><b className="text-cyan">{stars[on][0]}:</b> {stars[on][3]}</p>
    </Section>
  );
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (t: number) => { const k = Math.min(Math.max((t - start) / 1200, 0), 1); setN(to * k); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    });
    io.observe(ref.current!);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{Number.isInteger(to) ? Math.round(n) : n.toFixed(1)}</span>;
}

const timeline = [
  ["August 2025", "Earned the HackerRank Python (Basic) certificate."],
  ["July 2026", "Took part in Hack-The-Matrix at Technidhi 2026, SNIST."],
  ["Today", "3rd-year CSE at CVR College of Engineering, building AI and full-stack projects."],
];

export function Journey() {
  return (
    <Section id="journey" title="Journey">
      <dl className="grid grid-cols-3 gap-3 text-center">
        {([["Hackathons", hackathons.length], ["Projects", projects.length], ["CGPA", 8.9]] as const).map(([label, v]) => (
          <div key={label} className="glass flex flex-col-reverse p-4"><dt className="text-sm text-mute">{label}</dt><dd className="flow-text font-display text-4xl font-bold sm:text-6xl"><Count to={v} /></dd></div>
        ))}
      </dl>
      <ol className="mt-10 space-y-8 border-l-2 border-violet/50 pl-6">
        {timeline.map(([when, what]) => (
          <li key={when} className="relative"><span aria-hidden className="node" /><Reveal><h3 className="font-display text-xl text-cyan">{when}</h3><p className="text-mute">{what}</p></Reveal></li>
        ))}
      </ol>
    </Section>
  );
}
