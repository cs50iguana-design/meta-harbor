"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading } from "./primitives";
import {
  IconChart,
  IconEye,
  IconLightbulb,
  IconMegaphone,
  IconRefresh,
  IconSearch,
  IconSettings,
} from "./icons";

const stepIcons = [
  <IconLightbulb key="0" className="h-5 w-5" />,
  <IconSearch key="1" className="h-5 w-5" />,
  <IconSettings key="2" className="h-5 w-5" />,
  <IconMegaphone key="3" className="h-5 w-5" />,
  <IconEye key="4" className="h-5 w-5" />,
  <IconChart key="5" className="h-5 w-5" />,
];

export function Process() {
  const d = site.process;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="process" className="relative overflow-hidden py-24 sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <Container>
        <SectionHeading eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} />

        <div ref={ref} className="relative mx-auto max-w-3xl">
          {/* rail */}
          <div className="absolute bottom-4 left-[27px] top-2 w-px bg-white/8 sm:left-1/2" aria-hidden="true">
            {!reduce && (
              <motion.div
                className="h-full w-full origin-top bg-gradient-to-b from-accent via-accent to-accent/30"
                style={{ scaleY: lineScale }}
              />
            )}
          </div>

          <ol className="space-y-10 sm:space-y-14">
            {d.steps.map((s, i) => {
              const leftSide = i % 2 === 0;
              return (
                <li key={s.title} className="relative sm:grid sm:grid-cols-2 sm:gap-14">
                  {/* node */}
                  <span className="absolute left-0 top-0 z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-panel text-accent shadow-[0_0_30px_-8px_rgba(34,211,238,0.4)] sm:left-1/2 sm:-translate-x-1/2">
                    {stepIcons[i]}
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent font-display text-[10px] font-bold text-[#041016]">
                      {i + 1}
                    </span>
                  </span>

                  <Reveal
                    className={`pl-[76px] sm:pl-0 ${
                      leftSide ? "sm:col-start-1 sm:pr-2 sm:text-right" : "sm:col-start-2 sm:pl-2"
                    }`}
                  >
                    <div
                      className={`glass card-hover rounded-2xl p-5 ${
                        leftSide ? "sm:ml-auto" : ""
                      } max-w-md`}
                    >
                      <h3 className="font-display text-[15.5px] font-semibold text-frost">
                        <span className="mr-2 text-accent">0{i + 1}</span>
                        {s.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-mist">{s.description}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>

          {/* loop note */}
          <Reveal>
            <div className="mt-12 flex justify-center">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/8 px-5 py-2.5 text-[12.5px] font-medium text-accent">
                <IconRefresh className="h-4 w-4" />
                {d.loopNote}
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
