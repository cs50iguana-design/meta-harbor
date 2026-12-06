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
      <div className="card absolute -right-5 -top-5 hidden h-full w-full rotate-[3deg] rounded-3xl opacity-60 sm:block" aria-hidden="true" />

      <div className="card animate-float-soft relative overflow-hidden rounded-3xl p-6 shadow-[0_30px_80px_-36px_rgba(15,23,42,0.3)]">
        {/* header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="font-display text-[15px] font-semibold text-ink">Weekly Performance Report</div>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
              <IconCalendar className="h-3.5 w-3.5 text-brand" />
              Week 47 · delivered Friday
            </div>
          </div>
          <DemoBadge label={d.reportBadge} tone="amber" />
        </div>

        {/* bar chart */}
        <div className="mt-5 rounded-2xl border border-line bg-surface/60 p-4">
          <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-faint">
            <span>Daily spend</span>
            <span>Mon – Sun</span>
          </div>
          <div className="flex h-20 items-end gap-2">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className="flex-1 rounded-t-[4px] bg-gradient-to-t from-brand/25 to-brand"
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
            <div key={m.l} className="min-w-0 rounded-xl border border-line bg-white px-3 py-2.5">
              <div className="truncate text-[9px] font-semibold uppercase tracking-[0.05em] text-faint">{m.l}</div>
              <div className="mt-0.5 font-display text-[15px] font-semibold tabular-nums text-ink">{m.v}</div>
            </div>
          ))}
        </div>

        {/* observations */}
        <div className="mt-4 rounded-2xl border border-line bg-surface/60 p-4">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-faint">
            <IconEye className="h-3.5 w-3.5 text-brand" /> Observations
          </div>
          <ul className="space-y-2 text-[12px] leading-relaxed text-body">
            <motion.li
              initial={reduce ? undefined : { opacity: 0, x: -8 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex gap-2"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
              Retargeting audience is responding strongest — lowest cost per result of the week.
            </motion.li>
            <motion.li
              initial={reduce ? undefined : { opacity: 0, x: -8 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex gap-2"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
              Broad Test audience still in learning — recommend holding budget until it exits.
            </motion.li>
          </ul>
        </div>

        {/* recommendations */}
        <div className="mt-4">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-faint">
            <IconLightbulb className="h-3.5 w-3.5 text-brand" /> Next steps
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
                className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand-tint px-3 py-1.5 text-[11px] font-medium text-brand"
              >
                <IconCheck className="h-3 w-3" /> {r}
              </motion.span>
            ))}
          </div>
        </div>

        {/* footer */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-[10.5px] text-faint">
          <span className="inline-flex items-center gap-1.5">
            <IconSend className="h-3.5 w-3.5 text-muted" /> Delivered by email · every Friday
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
    <section id="reporting" className="relative overflow-hidden bg-surface py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} align="left" />
            <Reveal delay={0.12}>
              <ul className="-mt-6 grid gap-2.5 sm:grid-cols-2">
                {d.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] text-body">
                    <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md border border-line bg-white">
                      <IconCheck className="h-3 w-3 text-brand" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="card mt-6 rounded-xl px-4 py-3 text-[12px] leading-relaxed text-muted">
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
