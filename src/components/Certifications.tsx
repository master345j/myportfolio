import { useRef } from "react";
import { LuX } from "react-icons/lu";
import { certifications, hackathons } from "../data/profile";
import { Section, SmartLink } from "./ui";

type CardProps = { title: string; subtitle: string; image: string; verifyUrl?: string };

function Card({ title, subtitle, image, verifyUrl }: CardProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const alt = `${title} certificate`;
  return (
    <article className="glass lift flex flex-col items-start gap-3 p-4">
      <button type="button" className="w-full cursor-pointer" aria-label={`View ${alt}`} onClick={() => dialog.current?.showModal()}>
        <img src={image} alt={alt} loading="lazy" className="w-full rounded-xl" />
      </button>
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="text-sm text-mute">{subtitle}</p>
      {verifyUrl && <SmartLink href={verifyUrl} missing="" className="btn btn-ghost btn-sm">Verify</SmartLink>}
      <dialog ref={dialog} aria-label={alt} onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[85vh] w-[min(56rem,calc(100%-2rem))] overflow-auto rounded-2xl border border-cyan/30 bg-panel p-4 text-fg backdrop:bg-black/70">
        <button type="button" className="icon-btn mb-3 ml-auto" aria-label="Close" onClick={() => dialog.current?.close()}><LuX aria-hidden /></button>
        <img src={image} alt={alt} className="w-full rounded-xl" />
      </dialog>
    </article>
  );
}

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => <Card key={c.title} title={c.title} subtitle={`${c.issuer} · ${c.date}`} image={c.image} verifyUrl={c.verifyUrl} />)}
      </div>
    </Section>
  );
}

export function HackathonCertifications() {
  return (
    <Section id="hackathon-certifications" title="Hackathon Certifications">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {hackathons.filter((h) => h.certificate).map((h) => <Card key={h.name} title={h.name} subtitle="Hackathon certificate" image={h.certificate} />)}
      </div>
    </Section>
  );
}
