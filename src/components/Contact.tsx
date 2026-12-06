"use client";

import { useState } from "react";
import { site } from "@/content/siteContent";
import { Reveal } from "./Reveal";

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c-.01 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export function Contact() {
  const c = site.contactSection;
  const [note, setNote] = useState(c.formNote);

  /* Static export — the form hands off to the visitor's email app. */
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `New inquiry — ${data.get("interest") ?? "Meta Harbor"}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Interested in: ${data.get("interest")}`,
      "",
      String(data.get("message") ?? ""),
    ].join("\n");
    setNote(c.preparedNote);
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="sec contact" id="contact">
      <div className="wrap">
        <p className="eyebrow">{c.eyebrow}</p>
        <h2 className="h2">{c.heading}</h2>
        <p className="sub">{c.intro}</p>

        <div className="contact-grid">
          <Reveal className="channel-btns">
            <a
              className="btn btn-wa"
              href={`https://wa.me/${site.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WaIcon />
              WhatsApp&nbsp;·&nbsp;{site.contact.whatsappDisplay}
            </a>
            <a className="btn btn-email" href={`mailto:${site.contact.email}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 7.6 5.4a1.6 1.6 0 0 0 1.8 0L20.5 7" /></svg>
              {site.contact.email}
            </a>
          </Reveal>

          <Reveal className="form-card">
            <form onSubmit={onSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="f-name">{c.formNameLabel} <b>*</b></label>
                  <input id="f-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="f-email">{c.formEmailLabel} <b>*</b></label>
                  <input id="f-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
                </div>
              </div>
              <div className="field">
                <label htmlFor="f-interest">{c.formInterestLabel}</label>
                <select id="f-interest" name="interest" defaultValue={c.interests[0]}>
                  {c.interests.map((i) => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-msg">{c.formMessageLabel} <b>*</b></label>
                <textarea id="f-msg" name="message" placeholder="A few lines are enough." required />
              </div>
              <button className="btn btn-primary" type="submit">
                {c.submitLabel}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4 20-7Z" /></svg>
              </button>
              <p className="form-note" role="status">{note}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
