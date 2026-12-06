"use client";

import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading } from "./primitives";
import { IconCheck, IconMapPin, IconShield } from "./icons";

function Monogram() {
  return (
    <div className="relative mx-auto h-40 w-40">
      <span className="animate-ping-ring absolute inset-0 rounded-[2.6rem] border border-brand/25" aria-hidden="true" />
      <span className="animate-spin-slower absolute inset-[-14px] rounded-full border border-dashed border-brand/15" aria-hidden="true" />
      <div className="card relative flex h-full w-full flex-col items-center justify-center rounded-[2.6rem]">
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <defs>
            <linearGradient id="aug" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#1d4ed8" />
              <stop offset="1" stopColor="#0891b2" />
            </linearGradient>
          </defs>
          <path d="M24 5 40 14.1v18.2L24 41.5 8 32.3V14.1L24 5Z" fill="none" stroke="url(#aug)" strokeWidth="2" opacity="0.95" />
          <path d="M16.5 18.5v11l7.5-6.2 7.5 6.2v-11" fill="none" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 33.2c1.3 1.1 2.5 1.6 4 1.6s2.7-.5 4-1.6" fill="none" stroke="#0891b2" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="mt-3 font-display text-[26px] font-bold tracking-wide text-ink">
          AU
        </div>
      </div>
    </div>
  );
}

export function About() {
  const d = site.about;
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={d.eyebrow} heading={d.heading} />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          {/* left: identity */}
          <Reveal>
            <div className="text-center lg:text-left">
              <Monogram />
              <div className="mt-7 font-display text-2xl font-semibold text-ink">{site.brand.founder}</div>
              <div className="mt-1 text-[13px] font-semibold text-brand">{site.brand.role}</div>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] text-muted shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                <IconMapPin className="h-3.5 w-3.5 text-brand" />
                {site.contact.location}
              </div>
              <div className="mt-6 space-y-2.5 text-left">
                {d.modelChips.map((c) => (
                  <div key={c} className="card flex items-center gap-3 rounded-xl px-4 py-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-tint">
                      <IconCheck className="h-3.5 w-3.5 text-brand" />
                    </span>
                    <span className="text-[12.5px] font-medium text-ink">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* right: story */}
          <div>
            <div className="space-y-5">
              {d.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="text-[14.5px] leading-relaxed text-body">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="relative mt-8 overflow-hidden rounded-2xl border border-brand/20 bg-brand-tint p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand/30 bg-white text-brand">
                    <IconShield className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-[15px] font-semibold text-ink">{d.honestTitle}</h3>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-body">{d.honestBody}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
