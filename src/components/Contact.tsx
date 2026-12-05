"use client";

import { useState } from "react";
import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading } from "./primitives";
import { IconCheck, IconCopy, IconMail, IconMapPin, IconSend, IconWhatsapp } from "./icons";

type Status = "idle" | "prepared" | "copied" | "sent";

export function Contact() {
  const d = site.contactSection;
  const c = site.contact;
  const [status, setStatus] = useState<Status>("idle");
  const [summary, setSummary] = useState("");

  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(d.interests[0]);
  const [message, setMessage] = useState("");

  const valid = name.trim() !== "" && /\S+@\S+\.\S+/.test(email) && message.trim() !== "";

  const buildSummary = () =>
    [
      `New inquiry — ${site.brand.name}`,
      ``,
      `Name: ${name.trim()}`,
      business.trim() ? `Business: ${business.trim()}` : null,
      `Email: ${email.trim()}`,
      `Interested in: ${interest}`,
      ``,
      message.trim(),
    ]
      .filter((l) => l !== null)
      .join("\n");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    const text = buildSummary();
    setSummary(text);

    /* Option A — a form service URL is configured: send directly. */
    if (c.formActionUrl) {
      const body = new URLSearchParams({ name, business, email, interest, message });
      fetch(c.formActionUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      })
        .then(() => setStatus("sent"))
        .catch(() => setStatus("prepared"));
      return;
    }

    /* Option B — a WhatsApp number is configured: open a chat. */
    if (c.whatsappNumber) {
      window.open(`https://wa.me/${c.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setStatus("sent");
      return;
    }

    /* Option C — an email is configured: open the mail app. */
    if (c.email) {
      const subject = encodeURIComponent(`New inquiry — ${name.trim()}`);
      window.location.href = `mailto:${c.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
      setStatus("sent");
      return;
    }

    /* Nothing configured yet: prepare + copy handoff. */
    setStatus("prepared");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setStatus("copied");
      setTimeout(() => setStatus("prepared"), 2200);
    } catch {
      /* clipboard blocked — the summary stays visible for manual selection */
    }
  };

  const field =
    "w-full rounded-xl border border-line bg-white/[0.025] px-4 py-3 text-[13.5px] text-frost placeholder:text-faint transition-colors focus:border-accent/50 focus:bg-white/[0.04] focus:outline-none";

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/7 blur-[150px]" aria-hidden="true" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <Container className="relative">
        <SectionHeading eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} />

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* contact channels */}
          <Reveal>
            <div className="flex h-full flex-col gap-4">
              <a
                href={c.whatsappNumber ? `https://wa.me/${c.whatsappNumber}` : undefined}
                target={c.whatsappNumber ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-disabled={!c.whatsappNumber}
                className={`card-hover glass group flex items-center gap-4 rounded-2xl p-5 ${
                  c.whatsappNumber ? "" : "cursor-default opacity-80"
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-good/30 bg-good/10 text-good">
                  <IconWhatsapp className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-semibold text-frost">WhatsApp</span>
                  <span className="mt-0.5 block truncate text-[12px] text-mist">
                    {c.whatsappNumber ? c.whatsappDisplay : "Being set up — use the form"}
                  </span>
                </span>
                {c.whatsappNumber ? (
                  <IconSend className="h-4 w-4 text-faint transition-transform group-hover:translate-x-1" />
                ) : (
                  <span className="rounded-full border border-line px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-wider text-faint">soon</span>
                )}
              </a>

              <a
                href={c.email ? `mailto:${c.email}` : undefined}
                aria-disabled={!c.email}
                className={`card-hover glass group flex items-center gap-4 rounded-2xl p-5 ${
                  c.email ? "" : "cursor-default opacity-80"
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <IconMail className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-semibold text-frost">Email</span>
                  <span className="mt-0.5 block truncate text-[12px] text-mist">
                    {c.email ? c.email : "Being set up — use the form"}
                  </span>
                </span>
                {c.email ? (
                  <IconSend className="h-4 w-4 text-faint transition-transform group-hover:translate-x-1" />
                ) : (
                  <span className="rounded-full border border-line px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-wider text-faint">soon</span>
                )}
              </a>

              <div className="glass flex items-center gap-4 rounded-2xl p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-mist">
                  <IconMapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[14px] font-semibold text-frost">{c.location}</span>
                  <span className="mt-0.5 block text-[12px] text-mist">{c.responseNote}</span>
                </span>
              </div>

              {!c.whatsappNumber && !c.email && (
                <p className="rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-[11.5px] leading-relaxed text-faint">
                  {c.pendingNote}
                </p>
              )}
            </div>
          </Reveal>

          {/* form */}
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="glass-strong relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" aria-hidden="true" />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className="mb-1.5 block text-[11.5px] font-medium text-mist">
                    {d.formNameLabel} <span className="text-accent">*</span>
                  </label>
                  <input id="cf-name" className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" required />
                </div>
                <div>
                  <label htmlFor="cf-business" className="mb-1.5 block text-[11.5px] font-medium text-mist">
                    {d.formBusinessLabel}
                  </label>
                  <input id="cf-business" className={field} value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="Business name" autoComplete="organization" />
                </div>
                <div>
                  <label htmlFor="cf-email" className="mb-1.5 block text-[11.5px] font-medium text-mist">
                    {d.formEmailLabel} <span className="text-accent">*</span>
                  </label>
                  <input id="cf-email" type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
                </div>
                <div>
                  <label htmlFor="cf-interest" className="mb-1.5 block text-[11.5px] font-medium text-mist">
                    {d.formInterestLabel}
                  </label>
                  <select id="cf-interest" className={`${field} appearance-none`} value={interest} onChange={(e) => setInterest(e.target.value)}>
                    {d.interests.map((o) => (
                      <option key={o} value={o} className="bg-panel text-frost">
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cf-message" className="mb-1.5 block text-[11.5px] font-medium text-mist">
                    {d.formMessageLabel} <span className="text-accent">*</span>
                  </label>
                  <textarea id="cf-message" rows={4} className={`${field} resize-none`} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What do you want advertising to do for your business?" required />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="submit" disabled={!valid} className={`btn-primary ${!valid ? "pointer-events-none opacity-45" : ""}`}>
                  {d.submitLabel}
                  <IconSend className="h-4 w-4" />
                </button>
                {!valid && <span className="text-[11.5px] text-faint">Name, a valid email, and a short message are needed.</span>}
              </div>

              {/* prepared handoff */}
              {(status === "prepared" || status === "copied") && (
                <div className="mt-5 rounded-2xl border border-accent/25 bg-accent/[0.05] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] font-medium text-frost">{status === "copied" ? site.contactSection.copiedNote : site.contactSection.preparedNote}</span>
                    <button type="button" onClick={copy} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-2 text-[11.5px] font-semibold text-accent transition-colors hover:bg-accent/20">
                      <IconCopy className="h-3.5 w-3.5" />
                      {status === "copied" ? "Copied" : "Copy message"}
                    </button>
                  </div>
                  <pre className="mt-3 max-h-36 overflow-auto whitespace-pre-wrap rounded-xl border border-line bg-ink/70 p-3.5 font-mono text-[11px] leading-relaxed text-mist">
                    {summary}
                  </pre>
                </div>
              )}

              {status === "sent" && (
                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-good/30 bg-good/8 p-4 text-[13px] text-good">
                  <IconCheck className="h-4 w-4" />
                  Message ready — your email or WhatsApp app should have opened with it pre-filled.
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
