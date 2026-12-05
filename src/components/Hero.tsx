"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/siteContent";
import { HeroCanvas } from "./HeroCanvas";
import { Container, DemoBadge, Delta } from "./primitives";
import { IconArrowDown, IconArrowRight, IconCheck } from "./icons";
import { useCountUp, useEntered } from "@/lib/hooks";

/* Small live-feel sparkline for the floating hero card. */
function HeroSpark({ entered }: { entered: boolean }) {
  const reduce = useReducedMotion();
  const pts = [8, 14, 11, 19, 16, 24, 21, 30, 27, 36, 33, 42];
  const w = 240;
  const h = 64;
  const max = Math.max(...pts);
  const step = w / (pts.length - 1);
  const toXY = (v: number, i: number) => [i * step, h - (v / max) * (h - 8) - 4] as const;
  const line = pts.map((v, i) => toXY(v, i)).map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${w},${h} L0,${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-16 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.32" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill="url(#heroArea)"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={entered ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.4 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={reduce ? undefined : { pathLength: 0 }}
        animate={entered ? { pathLength: 1 } : {}}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      {entered && !reduce && (
        <circle cx={toXY(pts[pts.length - 1], pts.length - 1)[0] - 1} cy={toXY(pts[pts.length - 1], pts.length - 1)[1]} r="3.4" fill="#67e8f9">
          <animate attributeName="r" values="3.4;3.4;7;3.4" keyTimes="0;0.55;0.8;1" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;1;0;1" keyTimes="0;0.55;0.8;1" dur="2s" repeatCount="indefinite" />
        </circle>
      )}
    </svg>
  );
}

function FloatingCard() {
  const { ref, entered } = useEntered<HTMLDivElement>();
  const ctr = useCountUp(2.1, { decimals: 1, active: entered, duration: 1.8, format: (n) => `${n.toFixed(1)}%` });
  const cpc = useCountUp(0.96, { decimals: 2, active: entered, duration: 1.8, format: (n) => `$${n.toFixed(2)}` });

  return (
    <motion.div
      ref={ref}
      className="relative"
      aria-label="Illustrative campaign dashboard preview"
    >
      <div className="animate-float-slow glass-strong relative overflow-hidden rounded-2xl p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping-ring absolute inline-flex h-full w-full rounded-full bg-good/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-good" />
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-mist">
              Campaign · Conversions
            </span>
          </div>
          <DemoBadge label={site.hero.heroCardNote} />
        </div>

        <div className="mt-3 font-display text-lg font-semibold text-frost">Spring Launch — Weekly</div>
        <HeroSpark entered={entered} />

        <div className="mt-2 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-line bg-white/[0.03] px-3.5 py-3">
            <div className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-faint">CTR</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="font-display text-xl font-semibold tabular-nums text-frost">{ctr}</span>
              <Delta dir="up">0.3pt</Delta>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-white/[0.03] px-3.5 py-3">
            <div className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-faint">CPC</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="font-display text-xl font-semibold tabular-nums text-frost">{cpc}</span>
              <Delta dir="down">8.1%</Delta>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const line = (text: string, delay: number, accent = false) => (
    <motion.span
      className={`block ${accent ? "accent-gradient-text" : "text-frost"}`}
      initial={reduce ? undefined : { opacity: 0, y: 34 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {text}
    </motion.span>
  );

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-24">
      {/* layered background */}
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <HeroCanvas />
      <div className="animate-glow-drift pointer-events-none absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-accent/12 blur-[130px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-12%] h-[440px] w-[440px] rounded-full bg-[#155E9E]/14 blur-[140px]" aria-hidden="true" />

      <Container className="relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          {/* copy */}
          <div>
            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-4 py-2 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-ring absolute inline-flex h-full w-full rounded-full bg-accent/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="text-[11.5px] font-medium tracking-[0.14em] text-mist">{site.hero.eyebrow}</span>
            </motion.div>

            <h1 className="mt-7 font-display text-[2.7rem] font-semibold leading-[1.06] tracking-tight sm:text-[3.6rem] lg:text-[4.1rem]">
              {line(site.hero.headlineLine1, 0.12, true)}
              {line(site.hero.headlineLine2, 0.26, true)}
              {line(site.hero.headlineLine3, 0.4)}
            </h1>

            <motion.p
              initial={reduce ? undefined : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.58 }}
              className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-mist"
            >
              {site.hero.subheadline}
            </motion.p>

            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.72 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a href="#contact" className="btn-primary">
                {site.hero.primaryCtaLabel}
                <IconArrowRight className="h-4 w-4" />
              </a>
              <a href="#process" className="btn-ghost">
                {site.hero.secondaryCtaLabel}
                <IconArrowDown className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.ul
              initial={reduce ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.95 }}
              className="mt-10 flex flex-wrap gap-x-7 gap-y-3"
            >
              {site.hero.principles.map((p) => (
                <li key={p} className="flex items-center gap-2 text-[13px] text-mist">
                  <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-accent/12">
                    <IconCheck className="h-3 w-3 text-accent" />
                  </span>
                  {p}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* floating dashboard preview */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="px-2 sm:px-6 lg:px-0"
          >
            <FloatingCard />
          </motion.div>
        </div>
      </Container>

      {/* scroll indicator */}
      <motion.a
        href="#services"
        aria-label="Scroll to services"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className={`absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 md:flex ${
          scrolled ? "pointer-events-none" : ""
        }`}
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-faint">Scroll</span>
        <span className="flex h-9 w-[22px] justify-center rounded-full border border-line pt-1.5">
          <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
      </motion.a>
    </section>
  );
}
