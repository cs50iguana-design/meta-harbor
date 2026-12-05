"use client";

import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading } from "./primitives";
import { IconCheck, IconMapPin, IconShield } from "./icons";

function Monogram() {
  return (
    <div className="relative mx-auto h-40 w-40">
      <span className="animate-ping-ring absolute inset-0 rounded-[2.6rem] border border-accent/25" aria-hidden="true" />
      <span className="animate-spin-slow absolute inset-[-14px] rounded-full border border-dashed border-accent/15" aria-hidden="true" />
      <div className="glass-strong relative flex h-full w-full flex-col items-center justify-center rounded-[2.6rem]">
        <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
          <defs>
            <linearGradient id="aug" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#0e7490" />
            </linearGradient>
          </defs>
          <path d="M24 5 40 14.1v18.2L24 41.5 8 32.3V14.1L24 5Z" fill="none" stroke="url(#aug)" strokeWidth="2" opacity="0.9" />
          <path d="M16.5 18.5v11l7.5-6.2 7.5 6.2v-11" fill="none" stroke="#eaf6fb" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 33.2c1.3 1.1 2.5 1.6 4 1.6s2.7-.5 4-1.6" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="mt-3 font-display text-[26px] font-bold tracking-wide text-frost">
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
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />

      <Container>
        <SectionHeading eyebrow={d.eyebrow} heading={d.heading} />

        <div className="grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          {/* left: identity */}
          <Reveal>
            <div className="text-center lg:text-left">
              <Monogram />
              <div className="mt-7 font-display text-2xl font-semibold text-frost">{site.brand.founder}</div>
              <div className="mt-1 text-[13px] text-accent">{site.brand.role}</div>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3.5 py-1.5 text-[12px] text-mist">
                <IconMapPin className="h-3.5 w-3.5 text-accent" />
                {site.contact.location}
              </div>
              <div className="mt-6 space-y-2.5 text-left">
                {d.modelChips.map((c) => (
                  <div key={c} className="glass flex items-center gap-3 rounded-xl px-4 py-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent/12">
                      <IconCheck className="h-3.5 w-3.5 text-accent" />
                    </span>
                    <span className="text-[12.5px] font-medium text-frost/90">{c}</span>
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
                  <p className="text-[14.5px] leading-relaxed text-mist">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="relative mt-8 overflow-hidden rounded-2xl border border-warn/20 bg-warn/[0.035] p-6">
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-warn/10 blur-3xl" aria-hidden="true" />
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-warn/30 bg-warn/10 text-warn">
                    <IconShield className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-[15px] font-semibold text-frost">{d.honestTitle}</h3>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-mist">{d.honestBody}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
