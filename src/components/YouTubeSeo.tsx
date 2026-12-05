"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading, DemoBadge } from "./primitives";
import { IconCheck, IconSearch, IconTrendUp } from "./icons";

/* ------------------------------------------------ typed search simulation */

function useTypewriter(words: string[], enabled: boolean) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (!enabled || reduce) return;
    let word = 0;
    let char = words[0].length; // start fully typed
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const current = words[word];
      if (!deleting) {
        char++;
        if (char > current.length) {
          deleting = true;
          timer = setTimeout(tick, 1700);
          return;
        }
      } else {
        char--;
        if (char === 0) {
          deleting = false;
          word = (word + 1) % words.length;
        }
      }
      setText(words[word].slice(0, Math.max(0, char)));
      timer = setTimeout(tick, deleting ? 34 : 74);
    };
    timer = setTimeout(tick, 1700);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, reduce]);
  return text;
}

/* ------------------------------------------------------ search results UI */

type Result = {
  id: string;
  yours?: boolean;
  title: string;
  channel: string;
  meta: string;
  views: string;
  duration: string;
};

const baseResults: Result[] = [
  { id: "a", title: "Facebook Ads basics — full walkthrough", channel: "Competitor A", meta: "2 weeks ago", views: "84k", duration: "12:41" },
  { id: "b", yours: true, title: "How to run Facebook Ads (step by step)", channel: "Your Channel", meta: "3 days ago", views: "6.2k", duration: "9:58" },
  { id: "c", title: "Meta Ads Manager tutorial 2025", channel: "Competitor B", meta: "1 month ago", views: "112k", duration: "18:22" },
  { id: "d", title: "Beginner guide to paid social", channel: "Competitor C", meta: "5 days ago", views: "23k", duration: "11:05" },
];

function SearchSim() {
  const d = site.youtubeSeoDetail;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const typed = useTypewriter([...d.searchQueries], inView);

  // rank climb: your video starts at #4, climbs to #2, holds, then loops a reset
  const [rank, setRank] = useState(3); // index within results
  useEffect(() => {
    if (!inView || reduce) {
      setRank(1);
      return;
    }
    let stage = 0;
    const id = setInterval(() => {
      stage = (stage + 1) % 6; // 0..5 cycle
      setRank(stage < 3 ? 3 : stage < 5 ? 1 : 3);
    }, 2100);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const results = [...baseResults];
  const yours = results.splice(3, 1)[0];
  results.splice(rank, 0, yours);

  return (
    <div ref={ref} className="glass-strong overflow-hidden rounded-3xl">
      {/* search bar */}
      <div className="border-b border-line bg-ink/60 px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3 rounded-full border border-line bg-white/[0.03] px-4 py-2.5">
          <IconSearch className="h-4 w-4 shrink-0 text-mist" />
          <span className="min-w-0 flex-1 truncate font-mono text-[13px] text-frost">
            {typed}
            <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-[3px] animate-pulse-dot bg-accent" aria-hidden="true" />
          </span>
          <span className="rounded-md border border-line px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-faint">
            simulated
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
          <span className="text-[11px] text-mist">{d.resultsHeading}</span>
          <span className="text-[10.5px] text-faint">
            your video: <span className="font-semibold text-accent">#{rank + 1}</span>
          </span>
        </div>
      </div>

      {/* results */}
      <div className="space-y-2.5 p-4 sm:p-5">
        {results.map((r, i) => (
          <motion.div
            key={r.id}
            layout={!reduce}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className={`relative flex items-center gap-3 rounded-2xl border px-3 py-2.5 ${
              r.yours
                ? "border-accent/45 bg-accent/[0.06] shadow-[0_0_28px_-8px_rgba(34,211,238,0.35)]"
                : "border-line bg-white/[0.015]"
            }`}
          >
            <span className={`w-6 shrink-0 text-center font-display text-[13px] font-bold tabular-nums ${r.yours ? "text-accent" : "text-faint"}`}>
              {i + 1}
            </span>
            {/* thumbnail */}
            <span
              className={`relative flex h-[54px] w-[92px] shrink-0 items-center justify-center overflow-hidden rounded-lg ${
                r.yours ? "bg-gradient-to-br from-accent/40 to-[#155E9E]/50" : "bg-gradient-to-br from-slate-700/50 to-slate-800/60"
              }`}
            >
              <span className="h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-white/85" aria-hidden="true" />
              <span className="absolute bottom-1 right-1 rounded bg-ink/80 px-1 text-[8.5px] font-medium text-white/90">{r.duration}</span>
            </span>
            <div className="min-w-0 flex-1">
              <div className={`truncate text-[12.5px] font-semibold ${r.yours ? "text-frost" : "text-frost/80"}`}>{r.title}</div>
              <div className="mt-0.5 truncate text-[10.5px] text-mist">
                {r.channel} · {r.meta} · {r.views} views
              </div>
              {r.yours && (
                <motion.span
                  layout={!reduce}
                  className="mt-1.5 inline-flex items-center gap-1 rounded-md border border-accent/35 bg-accent/10 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-accent"
                >
                  <IconTrendUp className="h-3 w-3" /> your video · climbing
                </motion.span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------- keyword research */

function KeywordPanel({ active }: { active: boolean }) {
  const d = site.youtubeSeoDetail;
  const reduce = useReducedMotion();
  return (
    <div className="glass rounded-2xl p-5">
      <div className="mb-4 text-[10.5px] font-medium uppercase tracking-[0.12em] text-faint">
        {d.keywordsHeading}
      </div>
      <ul className="space-y-3.5">
        {d.keywords.map((k, i) => (
          <li key={k.term}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="truncate text-[12.5px] text-frost/90">{k.term}</span>
              <span className="shrink-0 text-[11px] tabular-nums text-mist">
                {k.volume}<span className="text-faint">/mo</span>
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent to-accent/45"
                initial={reduce ? undefined : { width: 0 }}
                animate={active ? { width: `${k.pct}%` } : {}}
                transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CompetitorPanel({ active }: { active: boolean }) {
  const d = site.youtubeSeoDetail;
  return (
    <div className="glass rounded-2xl p-5">
      <div className="mb-4 text-[10.5px] font-medium uppercase tracking-[0.12em] text-faint">
        {d.competitorsHeading}
      </div>
      <div className="space-y-2.5">
        {d.competitors.map((c, i) => (
          <motion.div
            key={c.channel}
            initial={{ opacity: 0, y: 10 }}
            animate={active ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
            className="rounded-xl border border-line bg-white/[0.015] px-3.5 py-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[12px] font-semibold text-frost/90">{c.channel}</span>
              <span className="shrink-0 text-[10.5px] tabular-nums text-mist">{c.subs} subs</span>
            </div>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-1.5 text-[10.5px] text-mist">
              <span>avg {c.avgViews} views / video</span>
              <span className="max-w-full truncate rounded-md border border-accent/25 bg-accent/8 px-1.5 py-0.5 font-medium text-accent">{c.gap}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SeoChecklist({ active }: { active: boolean }) {
  const d = site.youtubeSeoDetail;
  const reduce = useReducedMotion();
  const [ticked, setTicked] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (reduce) {
      setTicked(d.checklist.length);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTicked(i);
      if (i >= d.checklist.length) clearInterval(id);
    }, 320);
    return () => clearInterval(id);
  }, [active, reduce, d.checklist.length]);

  const score = Math.round((ticked / d.checklist.length) * 86);
  const C = 2 * Math.PI * 34; // score ring circumference

  return (
    <div className="glass rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-faint">
          {d.checklistHeading}
        </span>
      </div>
      <div className="flex items-center gap-5">
        <div className="relative h-[92px] w-[92px] shrink-0">
          <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
            <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="7" />
            <circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C - (C * score) / 100}
              style={{ transition: "stroke-dashoffset 0.5s cubic-bezier(0.22,1,0.36,1)" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-lg font-bold tabular-nums text-frost">{score}</span>
            <span className="text-[8.5px] uppercase tracking-wider text-faint">/ 100</span>
          </div>
        </div>
        <ul className="min-w-0 flex-1 space-y-2">
          {d.checklist.map((item, i) => (
            <li key={item} className={`flex items-center gap-2.5 text-[12px] transition-opacity duration-300 ${i < ticked ? "opacity-100" : "opacity-40"}`}>
              <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md border transition-all duration-300 ${i < ticked ? "border-accent/50 bg-accent/15" : "border-line bg-white/[0.02]"}`}>
                {i < ticked && <IconCheck className="h-3 w-3 text-accent" />}
              </span>
              <span className={i < ticked ? "text-frost/90" : "text-mist"}>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- section */

export function YouTubeSeo() {
  const d = site.youtubeSeoDetail;
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { amount: 0.2 });

  return (
    <section id="youtube-seo" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-24 h-[420px] w-[420px] rounded-full bg-accent/5 blur-[130px]" aria-hidden="true" />

      <Container>
        <SectionHeading eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <SearchSim />
          </Reveal>
          <div ref={panelRef} className="space-y-6">
            <Reveal delay={0.1}>
              <KeywordPanel active={inView} />
            </Reveal>
            <Reveal delay={0.18}>
              <CompetitorPanel active={inView} />
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <SeoChecklist active={inView} />
            <div className="glass relative overflow-hidden rounded-2xl p-6">
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-accent/8 blur-3xl" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-frost">What this looks like in practice</h3>
              <ul className="mt-4 space-y-3.5">
                {[
                  "Topic and content research before a video is planned — built around real search behavior.",
                  "Titles and descriptions written for both the algorithm and the human reading them.",
                  "Competitor channel analysis to find the gaps your content can own.",
                  "A content strategy focused on discoverability — not just uploading and hoping.",
                ].map((t, i) => (
                  <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-mist">
                    <span className="mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md bg-accent/12 font-display text-[10px] font-bold text-accent">
                      {i + 1}
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <DemoBadge label={d.simNote} tone="amber" />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
