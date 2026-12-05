"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading } from "./primitives";
import {
  IconBrain,
  IconChart,
  IconLayers,
  IconLightbulb,
  IconSearch,
  IconTarget,
  IconUsers,
} from "./icons";

const inputIcons = [
  <IconLightbulb key="a" className="h-4 w-4" />,
  <IconSearch key="b" className="h-4 w-4" />,
  <IconUsers key="c" className="h-4 w-4" />,
  <IconChart key="d" className="h-4 w-4" />,
];

const outputIcons = [
  <IconTarget key="a" className="h-4 w-4" />,
  <IconLayers key="b" className="h-4 w-4" />,
  <IconChart key="c" className="h-4 w-4" />,
];

/* Connector paths — drawn behind the diagram (desktop layout). */
function FlowSvg({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const inputs = [30, 92, 154, 216]; // y centers of the four input cards
  const outputs = [54, 123, 192];   // y centers of the three output cards
  const hubX1 = 330; // right edge of input column
  const hubX2 = 470; // left edge of output column
  const hubY = 123;  // hub center

  const inPaths = inputs.map(
    (y) => `M 0 ${y} C ${hubX1 * 0.45} ${y}, ${hubX1 * 0.6} ${hubY}, ${hubX1} ${hubY}`
  );
  const outPaths = outputs.map(
    (y) => `M ${hubX2} ${hubY} C ${hubX2 + (hubX2 - hubX1) * 0.2}, ${hubY}, ${hubX2 + (hubX2 - hubX1) * 0.5} ${y}, 800 ${y}`
  );

  const path = (d: string, i: number, delay: number) => (
    <g key={i}>
      <path d={d} fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="1.4" />
      <motion.path
        d={d}
        fill="none"
        stroke="#22d3ee"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="5 9"
        initial={reduce ? undefined : { pathLength: 0, opacity: 0 }}
        animate={active ? { pathLength: 1, opacity: 0.85 } : {}}
        transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      {!reduce && active && (
        <circle r="3" fill="#67e8f9">
          <animateMotion dur="3.2s" begin={`${delay}s`} repeatCount="indefinite" path={d} />
        </circle>
      )}
    </g>
  );

  return (
    <svg
      viewBox="0 0 800 246"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-0 h-full w-full"
      aria-hidden="true"
    >
      {inPaths.map((d, i) => path(d, i, 0.1 + i * 0.15))}
      {outPaths.map((d, i) => path(d, 100 + i, 0.7 + i * 0.15))}
    </svg>
  );
}

export function AiResearch() {
  const d = site.aiResearch;
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { amount: 0.3 });
  const reduce = useReducedMotion();

  return (
    <section id="ai-research" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-[#155E9E]/10 blur-[130px]" aria-hidden="true" />

      <Container>
        <SectionHeading eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} />

        <div ref={wrapRef} className="relative">
          {/* desktop diagram */}
          <div className="relative hidden lg:block">
            <div className="relative z-10 grid grid-cols-[1fr_1.05fr_1fr] items-stretch gap-6">
              {/* inputs */}
              <div className="flex flex-col justify-between gap-4">
                {d.inputs.map((inp, i) => (
                  <motion.div
                    key={inp.title}
                    initial={reduce ? undefined : { opacity: 0, x: -22 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="glass card-hover rounded-2xl px-4 py-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                        {inputIcons[i]}
                      </span>
                      <div>
                        <div className="text-[13px] font-semibold text-frost">{inp.title}</div>
                        <div className="text-[11.5px] text-mist">{inp.desc}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* hub */}
              <div className="relative flex items-center justify-center">
                <div className="animate-float-soft relative">
                  <span className="animate-ping-ring absolute inset-0 rounded-[2rem] border border-accent/40" aria-hidden="true" />
                  <div className="glass-strong relative flex w-64 flex-col items-center rounded-[2rem] px-7 py-8 text-center shadow-[0_0_70px_-10px_rgba(34,211,238,0.35)]">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/40 bg-accent/12 text-accent">
                      <IconBrain className="h-7 w-7" />
                    </span>
                    <div className="mt-4 font-display text-[15px] font-semibold text-frost">{d.hubLabel}</div>
                    <div className="mt-1.5 text-[11.5px] leading-relaxed text-mist">
                      research &amp; data become structured decisions
                    </div>
                    <div className="mt-4 flex items-center gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="h-1.5 w-1.5 rounded-full bg-accent/70 animate-pulse-dot" style={{ animationDelay: `${i * 0.3}s` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* outputs */}
              <div className="flex flex-col justify-between gap-4 py-8">
                {d.outputs.map((out, i) => (
                  <motion.div
                    key={out.title}
                    initial={reduce ? undefined : { opacity: 0, x: 22 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="card-hover rounded-2xl border border-accent/20 bg-accent/[0.045] px-4 py-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/12 text-accent">
                        {outputIcons[i]}
                      </span>
                      <div>
                        <div className="text-[13px] font-semibold text-frost">{out.title}</div>
                        <div className="text-[11.5px] text-mist">{out.desc}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <FlowSvg active={inView} />
          </div>

          {/* mobile / tablet diagram */}
          <div className="relative z-10 space-y-3 lg:hidden">
            {d.inputs.map((inp, i) => (
              <Reveal key={inp.title} delay={i * 0.06}>
                <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                    {inputIcons[i]}
                  </span>
                  <div>
                    <div className="text-[13px] font-semibold text-frost">{inp.title}</div>
                    <div className="text-[11.5px] text-mist">{inp.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <div className="relative my-5 flex justify-center">
                <div className="glass-strong flex w-60 flex-col items-center rounded-[1.6rem] px-6 py-6 text-center shadow-[0_0_50px_-10px_rgba(34,211,238,0.3)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/40 bg-accent/12 text-accent">
                    <IconBrain className="h-6 w-6" />
                  </span>
                  <div className="mt-3 font-display text-[14px] font-semibold text-frost">{d.hubLabel}</div>
                </div>
              </div>
            </Reveal>
            {d.outputs.map((out, i) => (
              <Reveal key={out.title} delay={i * 0.06}>
                <div className="flex items-center gap-3 rounded-2xl border border-accent/20 bg-accent/[0.045] px-4 py-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/12 text-accent">
                    {outputIcons[i]}
                  </span>
                  <div>
                    <div className="text-[13px] font-semibold text-frost">{out.title}</div>
                    <div className="text-[11.5px] text-mist">{out.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* use cases */}
        <Reveal>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
            {d.uses.map((u) => (
              <span
                key={u}
                className="rounded-full border border-line bg-white/[0.025] px-4 py-2 text-[12px] text-mist transition-colors duration-300 hover:border-accent/40 hover:text-frost"
              >
                {u}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-warn/20 bg-warn/[0.04] px-5 py-4">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-warn/15 text-[11px] font-bold text-warn">i</span>
            <p className="text-[12.5px] leading-relaxed text-mist">{d.disclaimer}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
