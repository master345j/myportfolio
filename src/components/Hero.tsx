import { hackathons, profile, projects } from "../data/profile";
import { Jump, Socials } from "./ui";

export function Hero() {
  return (
    <section id="home" tabIndex={-1} className="hero outline-none">
      <div aria-hidden className="hero-photo" style={{ backgroundImage: "url(hero-bg.webp)" }} />
      <div className="shell relative flex min-h-[calc(100svh-4.5rem)] items-end py-10 lg:items-center lg:justify-end">
        <div className="enter w-full lg:w-[44%]">
          <h1 className="font-display text-5xl font-bold leading-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-5 font-display text-2xl text-cyan">Engineering the future, one idea at a time.</p>
          <p className="mt-3 text-mute">Computer Science Engineering student · Software Developer · AI/ML</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Jump to="projects" className="btn btn-primary">View Projects</Jump>
            <Jump to="contact" className="btn btn-ghost">Contact Me</Jump>
            <Socials />
          </div>
          <p className="mt-6 text-sm text-mute">{hackathons.length} hackathons · {projects.length} projects</p>
        </div>
      </div>
    </section>
  );
}

