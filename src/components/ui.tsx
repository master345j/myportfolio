import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { LuMail } from "react-icons/lu";
import { profile } from "../data/profile";
import { Scene } from "./Scene";

export const goTo = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  el.focus({ preventScroll: true });
};

export const toast = (message: string) =>
  window.dispatchEvent(new CustomEvent("toast", { detail: message }));

export function Jump({ to, className, children, onDone }: { to: string; className?: string; children: ReactNode; onDone?: () => void }) {
  return (
    <a href={`#${to}`} className={className} onClick={(e: MouseEvent) => { e.preventDefault(); onDone?.(); goTo(to); }}>
      {children}
    </a>
  );
}

/** A link when a URL is configured, otherwise a button that says what is missing. */
export function SmartLink({ href, missing, className, children, label, download }: {
  href: string; missing: string; className?: string; children: ReactNode; label?: string; download?: boolean;
}) {
  if (!href)
    return (
      <button type="button" className={className} aria-label={label} onClick={() => toast(missing)}>
        {children}
      </button>
    );
  const external = href.startsWith("http");
  return (
    <a className={className} aria-label={label} href={href} download={download}
      target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      {children}
    </a>
  );
}

export function Socials() {
  const items = [
    { label: "GitHub", href: profile.github, Icon: FaGithub },
    { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
    { label: "LeetCode", href: profile.leetcode, Icon: SiLeetcode },
    { label: "Email", href: profile.email && `mailto:${profile.email}`, Icon: LuMail },
  ];
  return (
    <ul className="flex gap-3">
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <SmartLink href={href} label={label} className="icon-btn" missing={`${label} link not added yet.`}>
            <Icon aria-hidden />
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

// Content stays visible by default; the animation only plays when it enters view.
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add("enter"); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className} style={{ animationDelay: `${delay}ms` }}>{children}</div>;
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="shell relative isolate scroll-mt-20 py-20 outline-none md:py-28">
      <Scene id={id} />
      <h2 id={`${id}-title`} className="grad-text w-fit font-display text-3xl font-bold md:text-5xl">{title}</h2>
      {intro && <p className="mt-4 max-w-2xl text-mute">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
