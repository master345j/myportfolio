import { useState } from "react";
import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import { SiPython, SiC, SiCplusplus, SiHtml5, SiCss, SiJavascript, SiReact, SiNodedotjs, SiFastapi, SiPostgresql, SiOpencv, SiTensorflow, SiScikitlearn, SiMongodb, SiFirebase, SiGit } from "react-icons/si";
import {
  LuGraduationCap, LuSchool, LuPuzzle, LuBrainCircuit, LuRocket, LuDatabase, LuNetwork, LuLightbulb,
  LuMonitorSmartphone, LuPanelsTopLeft, LuBot, LuAppWindow, LuSparkles, LuChartColumn, LuDownload, LuFileText, LuChevronDown,
} from "react-icons/lu";
import { profile, skills, hackathons, startups } from "../data/profile";
import { HackathonList } from "./Hackathons";
import { Jump, Reveal, Section, SmartLink } from "./ui";

const facts: [IconType, string][] = [
  [LuGraduationCap, "B.Tech Computer Science"],
  [LuSchool, "CVR College of Engineering"],
  [LuPuzzle, "Problem Solving Enthusiast"],
  [LuBrainCircuit, "AI & Software Development"],
  [LuRocket, "Aspiring Entrepreneur"],
];

export function About() {
  const [open, setOpen] = useState(false);
  return (
    <Section id="about" title="Beyond the Code">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4 text-lg leading-relaxed text-mute">
          <p>I'm Mano Sai Tej Yenugula, a 3rd-year Computer Science Engineering student at CVR College of Engineering. I'm passionate about programming, Data Structures and Algorithms, software development, Artificial Intelligence, and building useful technology products.</p>
          <p>I enjoy exploring challenging problems, learning new technologies, and developing projects that solve real-world problems.</p>
          <p>I want to grow into a software engineer who builds reliable products, especially where AI can help people, such as in patient care and farming.</p>
        </div>
        <ul className="grid content-start gap-3">
          {facts.map(([Icon, text], i) => (
            <li key={text}>
              <Reveal delay={i * 80}>
                <div className="glass lift flex items-center gap-4 p-4"><Icon aria-hidden className="shrink-0 text-2xl text-cyan" />{text}</div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-10 flex flex-wrap gap-3 text-sm">
        {["CGPA 8.9/10"].map((t) => (
          <li key={t} className="glass px-4 py-2">{t}</li>
        ))}
        <li>
          <button type="button" className="glass lift flex cursor-pointer items-center gap-2 px-4 py-2 text-cyan"
            aria-expanded={open} aria-controls="hackathon-list" onClick={() => setOpen(!open)}>
            Participated in {hackathons.length} hackathons
            <LuChevronDown aria-hidden className={open ? "rotate-180" : ""} />
          </button>
        </li>
      </ul>
      <HackathonList open={open} />
    </Section>
  );
}

const icons: Record<string, IconType> = {
  Python: SiPython, C: SiC, "C++": SiCplusplus, Java: FaJava, HTML: SiHtml5, CSS: SiCss, JavaScript: SiJavascript,
  React: SiReact, "Node.js": SiNodedotjs, FastAPI: SiFastapi, PostgreSQL: SiPostgresql, OpenCV: SiOpencv, TensorFlow: SiTensorflow, "Scikit-learn": SiScikitlearn, SQL: LuDatabase, MongoDB: SiMongodb, Firebase: SiFirebase, "Data Structures and Algorithms": LuNetwork,
  "Problem Solving": LuLightbulb, "Git and GitHub": SiGit, "AI/ML Fundamentals": LuBrainCircuit,
};

export function Skills() {
  return (
    <Section id="skills" title="Skills" intro="The languages, tools and fundamentals I work with and keep learning.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ group, items }, i) => (
          <Reveal key={group} delay={i * 80}>
            <div className="glass lift h-full p-6">
              <h3 className="font-display text-xl font-semibold">{group}</h3>
              <ul className="mt-5 space-y-3">
                {items.map((name) => {
                  const Icon = icons[name] ?? LuSparkles;
                  return (
                    <li key={name} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm">
                      <Icon aria-hidden className="shrink-0 text-lg text-cyan" />{name}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const services: [IconType, string, string][] = [
  [LuMonitorSmartphone, "Responsive Website Development", "Sites that read and work well on phones, tablets and desktops."],
  [LuPanelsTopLeft, "Frontend Development", "Clean, accessible interfaces built with React, JavaScript and CSS."],
  [LuBot, "Python Automation", "Scripts that take repetitive file, data and reporting tasks off your plate."],
  [LuAppWindow, "Web Applications", "Interactive apps with forms, user data and a database behind them."],
  [LuSparkles, "AI Application Integration", "Adding AI APIs to a product where they solve a clear user problem."],
  [LuChartColumn, "Dashboard Development", "Charts and summaries that make your data easy to act on."],
];

export function Services() {
  return (
    <Section id="services" title="What I Can Build for You">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(([Icon, title, text], i) => (
          <Reveal key={title} delay={(i % 3) * 80}>
            <article className="glass lift group h-full p-6">
              <Icon aria-hidden className="text-3xl text-cyan transition-transform group-hover:-translate-y-1 group-hover:scale-110" />
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-mute">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <p className="font-display text-2xl font-semibold">Have an idea? Let's turn it into reality.</p>
        <Jump to="contact" className="btn btn-primary">Start a conversation</Jump>
      </div>
    </Section>
  );
}

export function Entrepreneur() {
  return (
    <Section id="entrepreneur" title="Entrepreneur" intro="Two startups I want to build from problems in patient care and farming.">
      <div className="grid gap-6 md:grid-cols-2">
        {startups.map(({ name, text, link }, i) => (
          <Reveal key={name} delay={i * 100}>
            <article className="glass glow lift flex h-full flex-col items-start gap-4 p-8">
              <LuRocket aria-hidden className="text-3xl text-violet" />
              <h3 className="font-display text-2xl font-semibold">{name}</h3>
              <p className="text-mute">{text}</p>
              {link && <SmartLink href={link} missing="" className="btn btn-ghost btn-sm mt-auto">View on GitHub</SmartLink>}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Resume() {
  return (
    <Section id="resume" title="Resume">
      <Reveal>
        <div className="glass glow flex flex-wrap items-center justify-between gap-6 p-8 md:p-12">
          <div className="flex min-w-0 items-center gap-5">
            <LuFileText aria-hidden className="shrink-0 text-5xl text-violet" />
            <p className="font-display text-xl md:text-2xl">Want to know more about my experience and skills?</p>
          </div>
          <SmartLink href={profile.resumeUrl} download className="btn btn-primary" missing="Resume not uploaded yet. Please check back soon.">
            <LuDownload aria-hidden /> Download Resume
          </SmartLink>
        </div>
      </Reveal>
    </Section>
  );
}
