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
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-[13.5px] text-ink placeholder:text-faint transition-colors focus:border-brand/60 focus:shadow-[0_0_0_3px_rgba(29,78,216,0.1)] focus:outline-none";

  return (
    <section id="contact" className="relative overflow-hidden bg-surface py-24 sm:py-32">
      <Container className="relative">
        <SectionHeading eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {/* contact channels */}
          <Reveal>
            <div className="flex h-full min-w-0 flex-col gap-4">
              <a
                href={c.whatsappNumber ? `https://wa.me/${c.whatsappNumber}` : undefined}
                target={c.whatsappNumber ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-disabled={!c.whatsappNumber}
                className={`card card-hover group flex items-center gap-4 rounded-2xl p-5 ${
                  c.whatsappNumber ? "" : "cursor-default opacity-70"
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-good/25 bg-good/8 text-good">
                  <IconWhatsapp className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-semibold text-ink">WhatsApp</span>
                  <span className="mt-0.5 block truncate text-[12px] text-muted">
                    {c.whatsappNumber ? c.whatsappDisplay : "Being set up — use the form"}
                  </span>
                </span>
                {c.whatsappNumber ? (
                  <IconSend className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
                ) : (
                  <span className="rounded-full border border-line px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-wider text-faint">soon</span>
                )}
              </a>

              <a
                href={c.email ? `mailto:${c.email}` : undefined}
                aria-disabled={!c.email}
                className={`card card-hover group flex items-center gap-4 rounded-2xl p-5 ${
                  c.email ? "" : "cursor-default opacity-70"
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand-tint text-brand">
                  <IconMail className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-semibold text-ink">Email</span>
                  <span className="mt-0.5 block truncate text-[12px] text-muted">
                    {c.email ? c.email : "Being set up — use the form"}
                  </span>
                </span>
                {c.email ? (
                  <IconSend className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
                ) : (
                  <span className="rounded-full border border-line px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-wider text-faint">soon</span>
                )}
              </a>

              <div className="card flex items-center gap-4 rounded-2xl p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-muted">
                  <IconMapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[14px] font-semibold text-ink">{c.location}</span>
                  <span className="mt-0.5 block text-[12px] text-muted">{c.responseNote}</span>
                </span>
              </div>

              {!c.whatsappNumber && !c.email && (
                <p className="card rounded-xl px-4 py-3 text-[11.5px] leading-relaxed text-muted">
                  {c.pendingNote}
                </p>
              )}
            </div>
          </Reveal>

          {/* form */}
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="card relative min-w-0 overflow-hidden rounded-3xl p-6 shadow-[0_24px_70px_-34px_rgba(15,23,42,0.25)] sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className="mb-1.5 block text-[11.5px] font-medium text-muted">
                    {d.formNameLabel} <span className="text-brand">*</span>
                  </label>
                  <input id="cf-name" className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" required />
                </div>
                <div>
                  <label htmlFor="cf-business" className="mb-1.5 block text-[11.5px] font-medium text-muted">
                    {d.formBusinessLabel}
                  </label>
                  <input id="cf-business" className={field} value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="Business name" autoComplete="organization" />
                </div>
                <div>
                  <label htmlFor="cf-email" className="mb-1.5 block text-[11.5px] font-medium text-muted">
                    {d.formEmailLabel} <span className="text-brand">*</span>
                  </label>
                  <input id="cf-email" type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
                </div>
                <div>
                  <label htmlFor="cf-interest" className="mb-1.5 block text-[11.5px] font-medium text-muted">
                    {d.formInterestLabel}
                  </label>
                  <select id="cf-interest" className={`${field} appearance-none`} value={interest} onChange={(e) => setInterest(e.target.value)}>
                    {d.interests.map((o) => (
                      <option key={o} value={o} className="bg-white text-ink">
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cf-message" className="mb-1.5 block text-[11.5px] font-medium text-muted">
                    {d.formMessageLabel} <span className="text-brand">*</span>
                  </label>
                  <textarea id="cf-message" rows={4} className={`${field} resize-none`} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What do you want advertising to do for your business?" required />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="submit" disabled={!valid} className={`btn-primary ${!valid ? "pointer-events-none opacity-55" : ""}`}>
                  {d.submitLabel}
                  <IconSend className="h-4 w-4" />
                </button>
                {!valid && <span className="text-[11.5px] text-muted">Name, a valid email, and a short message are needed.</span>}
              </div>

              {/* prepared handoff */}
              {(status === "prepared" || status === "copied") && (
                <div className="mt-5 rounded-2xl border border-brand/25 bg-brand-tint p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] font-medium text-ink">{status === "copied" ? site.contactSection.copiedNote : site.contactSection.preparedNote}</span>
                    <button type="button" onClick={copy} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand/40 bg-white px-3.5 py-2 text-[11.5px] font-semibold text-brand transition-colors hover:bg-brand hover:text-white">
                      <IconCopy className="h-3.5 w-3.5" />
                      {status === "copied" ? "Copied" : "Copy message"}
                    </button>
                  </div>
                  <pre className="mt-3 max-h-36 overflow-auto whitespace-pre-wrap rounded-xl border border-line bg-white p-3.5 font-mono text-[11px] leading-relaxed text-body">
                    {summary}
                  </pre>
                </div>
              )}

              {status === "sent" && (
                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-good/30 bg-good/8 p-4 text-[13px] font-medium text-good">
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
