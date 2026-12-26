import { useEffect, useRef, type CSSProperties } from "react";

const glyphs: Record<string, string[]> = {
  about: ["</>", "{ }", "def", "01", "=>", "#"],
  projects: [""],
  skills: ["✦", "·", "✧"],
  journey: [""],
  certifications: [""],
  "hackathon-certifications": ["■", "▲", "●"],
  entrepreneur: ["🚀", "✦"],
  services: ["⚙", "＋"],
  resume: ["▤"],
  contact: [""],
};

/** Decorative moving graphics behind a section. Plays only while on screen. */
export function Scene({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => ref.current?.classList.toggle("playing", e.isIntersecting));
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  const set = glyphs[id] ?? [""];
  return (
    <div ref={ref} aria-hidden className={`scene scene-${id}`}>
      {Array.from({ length: 18 }, (_, i) => (
        <i key={i} style={{ "--i": i, "--x": `${(i * 37) % 100}%`, "--y": `${(i * 53) % 100}%` } as CSSProperties}>{set[i % set.length]}</i>
      ))}
    </div>
  );
}
