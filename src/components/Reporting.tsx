"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading, DemoBadge } from "./primitives";
import { useCountUp } from "@/lib/hooks";
import { IconCalendar, IconCheck, IconEye, IconLightbulb, IconSend } from "./icons";

const bars = [34, 52, 44, 61, 48, 72, 58];

function ReportCard() {
  const d = site.reporting;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();

  const spend = useCountUp(1249.5, {
    decimals: 2, active: inView, duration: 1.6, format: (n) => `$${n.toFixed(2)}`,
  });
  const impressions = useCountUp(284.5, {
    decimals: 1, active: inView, duration: 1.7, format: (n) => `${n.toFixed(1)}k`,
  });
  const ctr = useCountUp(2.14, {
    decimals: 2, active: inView, duration: 1.5, format: (n) => `${n.toFixed(2)}%`,
  });
  const conversions = useCountUp(47, { active: inView, duration: 1.8 });

  return (
    <div ref={ref} className="relative mx-auto max-w-md">
      {/* ghost card behind */}
      <div className="absolute -right-5 -top-5 hidden h-full w-full rotate-[3deg] rounded-3xl border border-line/60 bg-white/[0.012] sm:block" aria-hidden="true" />

      <div className="animate-float-soft glass-strong relative overflow-hidden rounded-3xl p-6 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.85)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

        {/* header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="font-display text-[15px] font-semibold text-frost">Weekly Performance Report</div>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-mist">
              <IconCalendar className="h-3.5 w-3.5 text-accent" />
              Week 47 · delivered Friday
            </div>
          </div>
          <DemoBadge label={d.reportBadge} tone="amber" />
        </div>

        {/* bar chart */}
        <div className="mt-5 rounded-2xl border border-line bg-white/[0.02] p-4">
          <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.12em] text-faint">
            <span>Daily spend</span>
            <span>Mon – Sun</span>
          </div>
          <div className="flex h-20 items-end gap-2">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className="flex-1 rounded-md bg-gradient-to-t from-accent/25 to-accent/75"
                initial={reduce ? undefined : { height: 0 }}
                animate={inView ? { height: `${h}%` } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>
          <div className="mt-1.5 flex gap-2 text-center text-[8.5px] text-faint">
            {["M", "T", "W", "T", "F", "S", "S"].map((x, i) => (
              <span key={i} className="flex-1">{x}</span>
            ))}
          </div>
        </div>

        {/* metrics */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 text-[12px]">
          {[
            { l: "Spend", v: spend },
            { l: "Impressions", v: impressions },
            { l: "CTR", v: ctr },
            { l: "Conversions*", v: conversions },
          ].map((m) => (
            <div key={m.l} className="rounded-xl border border-line bg-white/[0.02] px-3.5 py-2.5">
              <div className="text-[9.5px] uppercase tracking-[0.1em] text-faint">{m.l}</div>
              <div className="mt-0.5 font-display text-[15px] font-semibold tabular-nums text-frost">{m.v}</div>
            </div>
          ))}
        </div>

        {/* observations */}
        <div className="mt-4 rounded-2xl border border-line bg-white/[0.02] p-4">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-faint">
            <IconEye className="h-3.5 w-3.5 text-accent" /> Observations
          </div>
          <ul className="space-y-2 text-[12px] leading-relaxed text-mist">
            <motion.li
              initial={reduce ? undefined : { opacity: 0, x: -8 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex gap-2"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              Retargeting audience is responding strongest — lowest cost per result of the week.
            </motion.li>
            <motion.li
              initial={reduce ? undefined : { opacity: 0, x: -8 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex gap-2"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              Broad Test audience still in learning — recommend holding budget until it exits.
            </motion.li>
          </ul>
        </div>

        {/* recommendations */}
        <div className="mt-4">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-faint">
            <IconLightbulb className="h-3.5 w-3.5 text-accent" /> Next steps
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Shift 20% budget to Retargeting",
              "Test 3 new hooks",
              "Refresh top creative",
            ].map((r, i) => (
              <motion.span
                key={r}
                initial={reduce ? undefined : { opacity: 0, y: 6 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.85 + i * 0.1, duration: 0.4 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/8 px-3 py-1.5 text-[11px] font-medium text-accent"
              >
                <IconCheck className="h-3 w-3" /> {r}
              </motion.span>
            ))}
          </div>
        </div>

        {/* footer */}
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[10.5px] text-faint">
          <span className="inline-flex items-center gap-1.5">
            <IconSend className="h-3.5 w-3.5 text-mist" /> Delivered by email · every Friday
          </span>
          <span>* where tracking is configured</span>
        </div>
      </div>
    </div>
  );
}

export function Reporting() {
  const d = site.reporting;
  return (
    <section id="reporting" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-accent/5 blur-[140px]" aria-hidden="true" />

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} align="left" />
            <Reveal delay={0.12}>
              <ul className="-mt-6 grid gap-2.5 sm:grid-cols-2">
                {d.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] text-mist">
                    <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md bg-accent/12">
                      <IconCheck className="h-3 w-3 text-accent" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-[12px] leading-relaxed text-faint">
                {d.note}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ReportCard />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
