"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { site } from "@/content/siteContent";
import { Container, DemoBadge, Delta } from "./primitives";
import { IconArrowDown, IconArrowRight, IconCheck, IconSend } from "./icons";
import { useCountUp, useEntered } from "@/lib/hooks";

/* -------------------------------------------------- word-by-word headline */
function StaggerHeadline() {
  const reduce = useReducedMotion();
  const words = site.hero.headline.split(" ");
  const accentWords = site.hero.headlineAccent.split(" ");
  const accentFrom = words.length - accentWords.length;

  return (
    <h1 className="mt-7 font-display text-[2.55rem] font-semibold leading-[1.07] tracking-tight sm:text-5xl lg:text-[3.7rem]">
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
            <motion.span
              className={`inline-block ${i >= accentFrom ? "text-brand" : "text-ink"}`}
              initial={reduce ? undefined : { y: "112%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.75, delay: 0.14 + i * 0.065, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </h1>
  );
}

/* ------------------------------------------------ hero dashboard preview */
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
          <stop offset="0" stopColor="#1d4ed8" stopOpacity="0.22" />
          <stop offset="1" stopColor="#1d4ed8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill="url(#heroArea)"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={entered ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.5 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="#1d4ed8"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={reduce ? undefined : { pathLength: 0 }}
        animate={entered ? { pathLength: 1 } : {}}
        transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
      />
      {entered && !reduce && (
        <circle cx={toXY(pts[pts.length - 1], pts.length - 1)[0] - 1} cy={toXY(pts[pts.length - 1], pts.length - 1)[1]} r="3.2" fill="#0891b2">
          <animate attributeName="r" values="3.2;3.2;6.6;3.2" keyTimes="0;0.55;0.8;1" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;1;0;1" keyTimes="0;0.55;0.8;1" dur="2s" repeatCount="indefinite" />
        </circle>
      )}
    </svg>
  );
}

function HeroPreview() {
  const { ref, entered } = useEntered<HTMLDivElement>();
  const conv = useCountUp(47, { active: entered, duration: 1.7 });
  const ctr = useCountUp(2.14, { decimals: 2, active: entered, duration: 1.7, format: (n) => `${n.toFixed(2)}%` });
  const cpc = useCountUp(0.96, { decimals: 2, active: entered, duration: 1.7, format: (n) => `$${n.toFixed(2)}` });
  const spend = useCountUp(1249.5, { decimals: 2, active: entered, duration: 1.7, format: (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` });

  const locations = [
    { label: "Karachi", pct: 34 },
    { label: "Lahore", pct: 22 },
    { label: "Islamabad", pct: 13 },
  ];

  return (
    <div className="relative">
      {/* main campaign snapshot card */}
      <div ref={ref} className="card relative overflow-hidden rounded-3xl p-6 shadow-[0_24px_70px_-28px_rgba(15,23,42,0.22)]" aria-label="Illustrative campaign dashboard preview">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping-ring absolute inline-flex h-full w-full rounded-full bg-good/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-good" />
            </span>
            <span className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Campaign · Conversions
            </span>
          </div>
          <DemoBadge label={site.hero.heroCardNote} />
        </div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-faint">Results this week</div>
            <div className="mt-1 flex items-center gap-2.5">
              <span className="font-display text-4xl font-semibold tabular-nums leading-none text-ink">{conv}</span>
              <Delta dir="up">+9.8%</Delta>
            </div>
          </div>
          <div className="text-right text-[11px] leading-relaxed text-muted">
            Last 7 days<br />
            <span className="font-medium text-muted">Delivered weekly</span>
          </div>
        </div>

        <HeroSpark entered={entered} />

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {[
            { label: "CTR", value: ctr, delta: "+0.3pt", dir: "up" as const, good: true },
            { label: "CPC", value: cpc, delta: "-12.4%", dir: "down" as const, good: true },
            { label: "Spend", value: spend, delta: "on plan", dir: "flat" as const, good: true },
          ].map((k) => (
            <div key={k.label} className="rounded-xl border border-line bg-surface px-3 py-2.5">
              <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-faint">{k.label}</div>
              <div className="mt-1 flex items-baseline justify-between gap-1">
                <span className="font-display text-[15px] font-semibold tabular-nums text-ink">{k.value}</span>
              </div>
              <div className="mt-1"><Delta dir={k.dir} good={k.good}>{k.delta}</Delta></div>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-2 border-t border-line pt-4">
          <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-faint">Top locations</div>
          {locations.map((l, i) => (
            <div key={l.label} className="flex items-center gap-2.5 text-[11.5px]">
              <span className="w-[70px] shrink-0 text-muted">{l.label}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface">
                <motion.span
                  className="block h-full rounded-full bg-brand"
                  initial={undefined}
                  animate={entered ? { width: `${l.pct * 2.4}%` } : { width: 0 }}
                  transition={{ duration: 0.9, delay: 0.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
              <span className="w-8 text-right tabular-nums font-medium text-ink">{l.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* floating report chip (desktop) */}
      <div className="mt-4 flex justify-center lg:justify-start">
        <div className="animate-float-soft flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-[0_16px_40px_-20px_rgba(15,23,42,0.22)]" aria-hidden="true">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-tint text-brand">
            <IconSend className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-[12.5px] font-semibold text-ink">Weekly report delivered</span>
            <span className="block text-[11px] text-muted">Every Friday · by email</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ hero */
export function Hero() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  return (
    <section id="top" ref={sectionRef} className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28 sm:pt-32">
      {/* subtle engineering grid */}
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          {/* copy */}
          <div className="min-w-0">
            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-line bg-white px-4 py-2 shadow-[0_1px_2px_rgba(15,23,42,0.05)] lg:justify-start"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping-ring absolute inline-flex h-full w-full rounded-full bg-brand/50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              {site.hero.eyebrow.split(" · ").map((seg, i) => (
                <span key={seg} className="flex items-center gap-2.5">
                  {i > 0 && <span className="text-[11.5px] text-faint" aria-hidden="true">·</span>}
                  <span className="text-[11.5px] font-medium tracking-[0.12em] text-muted">{seg}</span>
                </span>
              ))}
            </motion.div>

            <StaggerHeadline />

            <motion.p
              initial={reduce ? undefined : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.62 }}
              className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-body"
            >
              {site.hero.subheadline}
            </motion.p>

            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.76 }}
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
              transition={{ duration: 0.9, delay: 1 }}
              className="mt-10 flex flex-wrap gap-x-7 gap-y-3"
            >
              {site.hero.principles.map((p) => (
                <li key={p} className="flex items-center gap-2 text-[13px] font-medium text-muted">
                  <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-brand-tint">
                    <IconCheck className="h-3 w-3 text-brand" />
                  </span>
                  {p}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* dashboard preview — gentle parallax as the visitor scrolls away */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={reduce ? undefined : { y: visualY }}
            className="min-w-0 px-1 sm:px-6 lg:px-0"
          >
            <HeroPreview />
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
          <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-brand" />
        </span>
      </motion.a>
    </section>
  );
}
