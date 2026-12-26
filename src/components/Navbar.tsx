import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { Jump } from "./ui";

const links = ["home", "about", "projects", "entrepreneur", "skills", "services", "resume", "contact"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { io.disconnect(); window.removeEventListener("keydown", esc); };
  }, []);

  const items = links.map((id) => (
    <li key={id}>
      <Jump to={id} onDone={() => setOpen(false)}
        className={`block rounded-lg px-3 py-2 text-sm capitalize transition-colors hover:text-cyan ${active === id ? "text-cyan" : "text-mute"}`}>
        {id}
      </Jump>
    </li>
  ));

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-40 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-3">
        <Jump to="home" className="brand shrink-0">
                    JAYADWAJ <b>MS</b>
        </Jump>
        <ul className="hidden lg:flex">{items}</ul>
        <div className="flex items-center gap-2">
          <Jump to="contact" className="btn btn-primary !min-h-10 !px-4">Contact</Jump>
          <button type="button" className="icon-btn lg:!hidden" aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <LuX aria-hidden /> : <LuMenu aria-hidden />}
          </button>
        </div>
      </nav>
      {open && <ul id="mobile-menu" className="shell grid grid-cols-2 gap-1 pb-4 lg:hidden">{items}</ul>}
    </header>
  );
}
