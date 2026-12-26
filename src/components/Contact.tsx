import { useState, type FormEvent } from "react";
import { LuArrowUp, LuCopy, LuSend } from "react-icons/lu";
import { profile } from "../data/profile";
import { Jump, Section, Socials, toast } from "./ui";

const fields = ["name", "email", "subject", "message"] as const;
type Field = (typeof fields)[number];
const empty: Record<Field, string> = { name: "", email: "", subject: "", message: "" };

function validate(v: Record<Field, string>) {
  const e: Partial<Record<Field, string>> = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Add a short subject.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
}

const copy = (text: string, done: string) =>
  navigator.clipboard.writeText(text).then(() => toast(done), () => toast("Copy failed. Please select the text and copy it."));

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const body = () => `${values.message}\n\nFrom: ${values.name} (${values.email})`;

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setStatus("");
    const first = fields.find((f) => found[f]);
    if (first) return document.getElementById(`f-${first}`)?.focus();

    if (!profile.formEndpoint) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body())}`;
      setStatus("This opens a draft in your email app. It is not sent until you press send there. If nothing opened, copy the message and email it to me.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error();
      setValues(empty);
      setStatus("Message sent. Thank you!");
    } catch {
      setStatus(`The message could not be sent. Please email ${profile.email} instead.`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Section id="contact" title="Have an idea? Let's build something extraordinary." intro="I'm open to freelance opportunities, internships, collaborations, and innovative projects.">
      <div aria-hidden className="portal" />
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <form noValidate onSubmit={submit} className="glass grid gap-4 p-6 sm:grid-cols-2 md:p-8">
          {fields.map((f) => {
            const props = {
              id: `f-${f}`, name: f, value: values[f], required: true, className: "field",
              "aria-invalid": !!errors[f], "aria-describedby": errors[f] ? `e-${f}` : undefined,
              onChange: (e: { target: { value: string } }) => setValues({ ...values, [f]: e.target.value }),
            };
            return (
              <div key={f} className={f === "name" || f === "email" ? "min-w-0" : "sm:col-span-2"}>
                <label htmlFor={props.id} className="mb-1.5 block text-sm capitalize text-mute">{f}</label>
                {f === "message" ? <textarea rows={5} {...props} />
                  : <input type={f === "email" ? "email" : "text"} autoComplete={f === "subject" ? "off" : f} {...props} />}
                {errors[f] && <p id={`e-${f}`} className="mt-1 text-sm text-pink-300">{errors[f]}</p>}
              </div>
            );
          })}
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <button type="submit" disabled={busy} className="btn btn-primary"><LuSend aria-hidden /> {busy ? "Sending…" : "Send Message"}</button>
            <button type="button" className="btn btn-ghost" onClick={() => copy(`Subject: ${values.subject}\n\n${body()}`, "Message copied")}>
              <LuCopy aria-hidden /> Copy message
            </button>
          </div>
          <p role="status" className="text-sm text-cyan sm:col-span-2">{status}</p>
        </form>

        <div className="glass h-fit space-y-5 p-6 md:p-8">
          <h3 className="font-display text-xl font-semibold">Reach me directly</h3>
          <p className="select-all break-all">{profile.email}</p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => copy(profile.email, "Email copied")}><LuCopy aria-hidden /> Copy email</button>
          <Socials />
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="shell flex flex-wrap items-center justify-between gap-6 py-10">
        <div>
          <p className="font-display font-semibold">Designed &amp; Built by Mano Sai Tej Yenugula</p>
          <p className="text-sm text-mute">Dream Big. Build Bigger. 🚀</p>
        </div>
        <Socials />
        <Jump to="home" className="btn btn-ghost btn-sm"><LuArrowUp aria-hidden /> Back to top</Jump>
      </div>
    </footer>
  );
}
