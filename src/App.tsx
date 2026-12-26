import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About, Services, Resume, Entrepreneur } from "./components/Sections";
import { Projects } from "./components/Projects";
import { Certifications, HackathonCertifications } from "./components/Certifications";
import { Skills, Journey } from "./components/Universe";
import { Movie, Credits } from "./components/Cinema";
import { Contact, Footer } from "./components/Contact";

function Toast() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    let timer = 0;
    const show = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(""), 3500);
    };
    window.addEventListener("toast", show);
    return () => window.removeEventListener("toast", show);
  }, []);
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] z-50 flex justify-center px-4">
      {message && <p className="rounded-xl border border-cyan/40 bg-panel px-4 py-3 text-sm shadow-lg">{message}</p>}
    </div>
  );
}

export default function App() {
  return (
    <>
            <Movie />
      <div aria-hidden className="grain" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Entrepreneur />
        <Skills />
        <Journey />
        <Certifications />
        <HackathonCertifications />
        <Services />
        <Resume />
        <Contact />
      </main>
      <Credits />
      <Footer />
      <Toast />
    </>
  );
}
