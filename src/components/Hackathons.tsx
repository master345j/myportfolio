import { useRef, useState } from "react";
import { LuImage, LuX } from "react-icons/lu";
import { hackathons, type Hackathon } from "../data/profile";

const slots = [
  ["certificate", "Certificate"],
  ["project", "Project template"],
  ["team", "Team photo"],
] as const;

export function HackathonList({ open }: { open: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Hackathon | null>(null);
  const show = (h: Hackathon) => { setSelected(h); dialog.current?.showModal(); };

  return (
    <>
      <ol id="hackathon-list" hidden={!open} className="glass mt-4 grid list-inside list-decimal gap-3 p-6 sm:grid-cols-2 lg:grid-cols-3">
        {hackathons.map((h) => (
          <li key={h.name}>
            <button type="button" className="cursor-pointer py-1 text-left underline decoration-cyan/50 underline-offset-4 hover:text-cyan" onClick={() => show(h)}>
              {h.name}
            </button>
          </li>
        ))}
      </ol>

      <dialog ref={dialog} aria-labelledby="hackathon-title" onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[85vh] w-[min(56rem,calc(100%-2rem))] overflow-auto rounded-2xl border border-cyan/30 bg-panel p-6 text-fg backdrop:bg-black/70">
        {selected && (
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-3">
              <h3 id="hackathon-title" className="font-display text-2xl font-semibold">{selected.name}</h3>
              <button type="button" className="icon-btn shrink-0" aria-label="Close" onClick={() => dialog.current?.close()}><LuX aria-hidden /></button>
            </div>
            {/* Only photos that have been added are shown; certificates come first */}
            {slots.some(([key]) => selected[key]) ? (
              <div className="grid gap-4">
                {slots.filter(([key]) => selected[key]).map(([key, label]) => (
                  <figure key={key}>
                    <img src={selected[key]} alt={`${label} from ${selected.name}`} decoding="async" className="w-full rounded-xl" />
                    <figcaption className="mt-2 text-center text-sm text-cyan">{label}</figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <p className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-ink p-10 text-sm text-mute">
                <LuImage aria-hidden className="text-3xl" />Participated in this hackathon.
              </p>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
