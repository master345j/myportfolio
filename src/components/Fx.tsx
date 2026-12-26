import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

/** Scroll progress bar, cursor light and magnetic buttons. */
export function Fx() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let btn: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const root = document.documentElement.style;
      root.setProperty("--mx", `${e.clientX}px`);
      root.setProperty("--my", `${e.clientY}px`);
      const next = (e.target as Element).closest<HTMLElement>(".btn");
      if (btn && btn !== next) btn.style.translate = "";
      btn = next;
      if (btn) {
        const r = btn.getBoundingClientRect();
        btn.style.translate = `${(e.clientX - r.x - r.width / 2) * 0.15}px ${(e.clientY - r.y - r.height / 2) * 0.25}px`;
      }
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);
  return (
    <>
      <div aria-hidden className="cursor-light" />
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-linear-to-r from-cyan via-violet to-fuchsia-500" style={{ scaleX }} />
    </>
  );
}

/** Rotating point sphere with rings, tilted by the mouse. */
export function EnergyCore({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = innerWidth < 640 ? 260 : 520;
    const pts = Array.from({ length: n }, (_, i) => {
      const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    let raf = 0, mx = 0, my = 0, seen = true;
    const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const draw = (t: number) => {
      const w = c.clientWidth, d = Math.min(devicePixelRatio, 2);
      if (c.width !== w * d) c.width = c.height = w * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      g.clearRect(0, 0, w, w);
      const m = w / 2, R = w * 0.3, a = t / 4000 + mx * 1.5, b = 0.35 + my;
      const core = g.createRadialGradient(m, m, 0, m, m, R);
      core.addColorStop(0, "rgba(217,70,239,.55)");
      core.addColorStop(1, "rgba(34,211,238,0)");
      g.fillStyle = core;
      g.fillRect(0, 0, w, w);
      for (const [x, y, z] of pts) {
        const X = x * Math.cos(a) + z * Math.sin(a), Z = z * Math.cos(a) - x * Math.sin(a);
        const Y = y * Math.cos(b) - Z * Math.sin(b), depth = (Z * Math.cos(b) + y * Math.sin(b) + 1) / 2;
        g.fillStyle = `hsla(${190 + (y + 1) * 55},95%,68%,${0.15 + depth * 0.85})`;
        g.fillRect(m + X * R, m + Y * R, 1 + depth * 2, 1 + depth * 2);
      }
      ["#22d3ee", "#d946ef", "#a3e635"].forEach((col, i) => {
        const rot = i * 1.05 + t / (9000 + i * 2000), rx = R * 1.5, ry = R * (0.4 + my * 0.3);
        g.strokeStyle = col; g.globalAlpha = 0.45;
        g.beginPath(); g.ellipse(m, m, rx, Math.abs(ry), rot, 0, 7); g.stroke();
        g.globalAlpha = 1; g.fillStyle = col;
        const p = t / 1200 + i * 2, px = Math.cos(p) * rx, py = Math.sin(p) * Math.abs(ry);
        g.beginPath(); g.arc(m + px * Math.cos(rot) - py * Math.sin(rot), m + px * Math.sin(rot) + py * Math.cos(rot), 4, 0, 7); g.fill();
      });
      if (!calm && seen) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(draw); });
    io.observe(c);
    addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden className={`aspect-square w-full ${className}`} />;
}
