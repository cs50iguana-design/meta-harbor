"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading } from "./primitives";
import {
  IconArrowRight,
  IconCheck,
  IconMegaphone,
  IconVideo,
  IconYoutube,
} from "./icons";
import { useEntered } from "@/lib/hooks";

/* Mini animated campaign visual inside the flagship card. */
function FlagshipVisual() {
  const { ref, entered } = useEntered<HTMLDivElement>();
  const reduce = useReducedMotion();
  const bars = [42, 68, 51, 76, 62, 88, 71, 96];

  return (
    <div ref={ref} className="relative" aria-hidden="true">
      <div className="glass-strong overflow-hidden rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-faint">
            Campaigns
          </span>
          <span className="flex items-center gap-1.5 text-[10px] text-good">
            <span className="h-1.5 w-1.5 rounded-full bg-good animate-pulse-dot" /> 3 active
          </span>
        </div>
        <div className="space-y-2">
          {["MH — Conversions", "MH — Retargeting", "MH — Broad Test"].map((n, i) => (
            <div key={n} className="flex items-center justify-between rounded-lg border border-line bg-white/[0.02] px-3 py-2">
              <div className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${i === 2 ? "bg-warn animate-pulse-dot" : "bg-good"}`} />
                <span className="text-[11.5px] font-medium text-frost/90">{n}</span>
              </div>
              <span className="text-[10.5px] tabular-nums text-faint">
                {["$25/day", "$10/day", "$8/day"][i]}
              </span>
            </div>
          ))}
        </div>
        {/* animated bars */}
        <div className="mt-4 flex h-16 items-end gap-1.5 border-t border-line pt-3">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-accent/25 to-accent/80"
              initial={reduce ? undefined : { height: 0, opacity: 0 }}
              animate={entered ? { height: `${h}%`, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.25 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-accent/8 blur-2xl" />
    </div>
  );
}

export function Services() {
  const s = site.services;

  const smallCard = (
    data: { title: string; description: string; features: string[]; ctaLabel: string },
    href: string,
    icon: React.ReactNode
  ) => (
    <div className="card-hover glass group relative h-full overflow-hidden rounded-3xl p-7">
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-accent/6 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
        {icon}
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-frost">{data.title}</h3>
      <p className="mt-3 text-[13.5px] leading-relaxed text-mist">{data.description}</p>
      <ul className="mt-5 space-y-2.5">
        {data.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[13px] text-mist">
            <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
            {f}
          </li>
        ))}
      </ul>
      <a
        href={href}
        className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-accent transition-transform duration-300 hover:translate-x-1"
      >
        {data.ctaLabel}
        <IconArrowRight className="h-3.5 w-3.5" />
      </a>
    </div>
  );

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={s.eyebrow} heading={s.heading} intro={s.intro} />

        {/* flagship card — dominant */}
        <Reveal>
          <div className="card-hover group relative overflow-hidden rounded-3xl border border-accent/22 bg-gradient-to-br from-panel-2/90 via-panel/85 to-ink/90 p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />

            <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
                    {s.metaAds.badge}
                  </span>
                  <span className="text-[11px] text-faint">Facebook & Instagram</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-frost sm:text-3xl">
                  {s.metaAds.title}
                </h3>
                <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-mist">
                  {s.metaAds.description}
                </p>
                <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {s.metaAds.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13px] text-mist">
                      <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#meta-ads" className="mt-7 inline-flex items-center gap-2 text-[13.5px] font-semibold text-accent transition-transform duration-300 hover:translate-x-1">
                  {s.metaAds.ctaLabel}
                  <IconArrowRight className="h-4 w-4" />
                </a>
              </div>
              <FlagshipVisual />
            </div>
          </div>
        </Reveal>

        {/* supporting cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.1} className="h-full">{smallCard(s.youtubeSeo, "#youtube-seo", <IconYoutube className="h-5 w-5" />)}</Reveal>
          <Reveal delay={0.18} className="h-full">{smallCard(s.videoEditing, "#creative", <IconVideo className="h-5 w-5" />)}</Reveal>
        </div>
      </Container>
    </section>
  );
}
