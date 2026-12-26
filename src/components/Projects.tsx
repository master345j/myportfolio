import { useRef, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { LuEye, LuExternalLink, LuX } from "react-icons/lu";
import { projects, type Project } from "../data/profile";
import { Reveal, Section, SmartLink } from "./ui";

// Original concept art, used until a real screenshot is set in profile.ts
function Art({ kind }: { kind: Project["art"] }) {
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" fill="none" aria-hidden>
      <rect width="400" height="220" fill="#0a1130" />
      <path d="M0 55H400M0 110H400M0 165H400M80 0V220M160 0V220M240 0V220M320 0V220" stroke="#ffffff" strokeOpacity=".05" />
      {kind === "compare" && [0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${45 + i * 108} ${i === 1 ? 35 : 55})`}>
          <rect width="94" height="130" rx="12" fill="#121c47" stroke={i === 1 ? "#22d3ee" : "#3b4a8a"} />
          <circle cx="47" cy="34" r="16" fill={i === 1 ? "#22d3ee" : "#6366f1"} />
          <path d="M18 70H76M18 86H62" stroke="#8ea2d8" strokeWidth="6" strokeLinecap="round" />
          <rect x="18" y="102" width="58" height="14" rx="7" fill={i === 1 ? "#22d3ee" : "#2a376e"} />
        </g>
      ))}
      {kind === "agri" && (
        <g>
          <path d="M200 110L80 55M200 110L320 55M200 110L70 165M200 110L330 165M200 110V30" stroke="#6366f1" strokeDasharray="5 6" strokeWidth="2" />
          {[[80, 55], [320, 55], [70, 165], [330, 165], [200, 30]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="17" fill="#121c47" stroke="#22d3ee" strokeWidth="2" />)}
          <circle cx="200" cy="110" r="44" fill="#121c47" stroke="#a78bfa" strokeWidth="2" />
          <path d="M200 136V100M200 108C180 108 176 92 178 84C194 84 201 94 200 108ZM200 100C200 86 210 78 224 80C224 94 214 101 200 100Z" stroke="#67e8f9" strokeWidth="3" />
        </g>
      )}
      {kind === "vision" && (
        <g stroke="#22d3ee" strokeWidth="2" strokeLinecap="round">
          {/* gesture points, then a caregiver alert */}
          <path d="M105 180L70 120M105 180L90 70M105 180L120 55M105 180L150 70M105 180L170 120" stroke="#6366f1" />
          {[[105, 180], [70, 120], [90, 70], [120, 55], [150, 70], [170, 120]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="#22d3ee" />)}
          <path d="M195 110H245M235 100L247 110L235 120" />
          <rect x="260" y="55" width="100" height="110" rx="14" fill="#121c47" stroke="#a78bfa" />
          <path d="M285 130H335C325 120 328 100 324 92C318 78 302 78 296 92C292 100 295 120 285 130ZM303 140Q310 147 317 140" stroke="#a78bfa" />
        </g>
      )}
      {kind === "earth" && (
        <g stroke="#22d3ee" strokeWidth="2">
          <circle cx="200" cy="110" r="70" fill="#121c47" /><ellipse cx="200" cy="110" rx="30" ry="70" />
          <path d="M130 110H270M140 75H260M140 145H260" />
          <ellipse cx="200" cy="110" rx="140" ry="38" stroke="#a78bfa" strokeDasharray="6 7" />
          {[[60, 110], [340, 110], [200, 148]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill="#6366f1" />)}
        </g>
      )}
      {kind === "dsa" && (
        <g stroke="#6366f1" strokeWidth="2">
          <path d="M200 45L120 110M200 45L280 110M120 110L75 175M120 110L165 175M280 110L325 175" />
          {[[200, 45], [120, 110], [280, 110], [75, 175], [165, 175], [325, 175]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="21" fill="#121c47" stroke={i ? "#22d3ee" : "#a78bfa"} />)}
        </g>
      )}
      {kind === "expense" && (
        <g>
          <rect x="35" y="30" width="210" height="160" rx="12" fill="#121c47" stroke="#3b4a8a" />
          {[55, 90, 70, 120, 100].map((h, i) => <rect key={i} x={58 + i * 35} y={170 - h} width="20" height={h} rx="5" fill={i === 3 ? "#22d3ee" : "#6366f1"} />)}
          <circle cx="315" cy="110" r="45" stroke="#2a376e" strokeWidth="18" />
          <path d="M315 65A45 45 0 1 1 272 124" stroke="#a78bfa" strokeWidth="18" />
        </g>
      )}
    </svg>
  );
}

export function Thumb({ p }: { p: Project }) {
  return (
    <div className="relative aspect-[400/220] overflow-hidden">
      {p.image
        ? <img src={p.image} alt={`Preview of ${p.title}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        : <><Art kind={p.art} /><span className="absolute bottom-2 right-2 rounded-full bg-ink/80 px-2.5 py-1 text-xs text-mute">Concept art</span></>}
    </div>
  );
}

function Actions({ p }: { p: Project }) {
  return (
    <>
      {p.github && <SmartLink href={p.github} className="btn btn-ghost btn-sm" missing={`GitHub link for ${p.title} not added yet.`}><FaGithub aria-hidden /> GitHub</SmartLink>}
      {p.demo && <SmartLink href={p.demo} className="btn btn-ghost btn-sm" missing={`No live demo link for ${p.title} yet.`}><LuExternalLink aria-hidden /> Live Demo</SmartLink>}
    </>
  );
}

const Tags = ({ tags }: { tags: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {tags.map((t) => <li key={t} className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs text-cyan">{t}</li>)}
  </ul>
);

export function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const view = (p: Project) => { setSelected(p); dialog.current?.showModal(); };

  return (
    <Section id="projects" title="Projects" intro="Ideas I'm exploring across marketplaces, agriculture, patient care, collaboration and finance.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 100}>
            <article className="glass tilt flex h-full flex-col overflow-hidden">
              <Thumb p={p} />
              <div className="flex flex-1 flex-col gap-4 p-6">
                <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                <p className="text-sm text-mute">{p.description}</p>
                <Tags tags={p.tags} />
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => view(p)}><LuEye aria-hidden /> View Project</button>
                  <Actions p={p} />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <dialog ref={dialog} aria-labelledby="dialog-title" onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[85vh] w-[min(34rem,calc(100%-2rem))] overflow-auto rounded-2xl border border-cyan/30 bg-panel p-0 text-fg backdrop:bg-black/70">
        {selected && (
          <div>
            <Thumb p={selected} />
            <div className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 id="dialog-title" className="font-display text-2xl font-semibold">{selected.title}</h3>
                <button type="button" className="icon-btn shrink-0" aria-label="Close" onClick={() => dialog.current?.close()}><LuX aria-hidden /></button>
              </div>
              <p className="text-mute">{selected.description}</p>
              {selected.note && <p className="text-sm text-violet">{selected.note}</p>}
              <Tags tags={selected.tags} />
              <div className="flex flex-wrap gap-2"><Actions p={selected} /></div>
            </div>
          </div>
        )}
      </dialog>
    </Section>
  );
}
