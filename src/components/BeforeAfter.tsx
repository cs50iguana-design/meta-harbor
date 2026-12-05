"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/siteContent";
import { Reveal, SectionHeading, DemoBadge } from "./primitives";
import { IconChevronLeft, IconChevronRight, IconShield, IconZap } from "./icons";

/* ------------------------------------------------------------------ panels */

function BeforePanel() {
  const d = site.beforeAfter;
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0c0e13] p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full border border-bad/25 bg-bad/8 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-bad">
          {d.beforeLabel}
        </span>
        <span className="text-[10px] text-faint">illustrative</span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className="space-y-1.5">
          {d.beforeStatuses.map((s) => (
            <div key={s.name} className="flex items-center justify-between rounded-lg border border-white/6 bg-white/[0.015] px-3 py-2">
              <span className="text-[11.5px] text-mist/80 line-through decoration-bad/40">{s.name}</span>
              <span className="text-[9.5px] text-bad/80">{s.note}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-row gap-2 sm:flex-col">
          {d.beforeKpis.map((k) => (
            <div key={k.label} className="rounded-lg border border-white/6 bg-white/[0.015] px-3 py-2 text-center">
              <div className="text-[9px] uppercase tracking-wide text-faint">{k.label}</div>
              <div className="text-[13px] font-semibold text-mist line-through decoration-bad/40">{k.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* jagged declining chart */}
      <div className="mt-3 rounded-lg border border-white/6 bg-white/[0.015] p-3">
        <svg viewBox="0 0 300 60" className="h-14 w-full" aria-hidden="true">
          <path
            d="M0,14 L25,22 L50,10 L75,26 L100,18 L125,34 L150,24 L175,40 L200,30 L225,46 L250,38 L275,52 L300,46"
            fill="none"
            stroke="#f87171"
            strokeWidth="1.8"
            strokeOpacity="0.75"
            strokeDasharray="3 3"
          />
        </svg>
        <div className="mt-1 flex items-center gap-1.5 text-[10px] text-bad/80">
          <span className="h-1.5 w-1.5 rounded-full bg-bad" />
          No clear trend · results unexplained
        </div>
      </div>

      <ul className="mt-3 space-y-1">
        {d.beforePoints.map((p) => (
          <li key={p} className="flex items-center gap-2 text-[11.5px] text-mist/75">
            <span className="h-1 w-1 shrink-0 rounded-full bg-bad/70" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AfterPanel() {
  const d = site.beforeAfter;
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#081018] to-[#0a1520] p-5 sm:p-7">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
          {d.afterLabel}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] text-good">
          <IconShield className="h-3 w-3" /> tracked
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className="space-y-1.5">
          {d.afterTree.map((t) => (
            <div key={t.campaign} className="rounded-lg border border-accent/20 bg-accent/[0.04] px-3 py-2">
              <div className="text-[11.5px] font-semibold text-frost">{t.campaign}</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {t.adSets.map((a, i) => (
                  <span
                    key={a}
                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] ${
                      i === 2 ? "border-warn/25 bg-warn/8 text-warn" : "border-good/25 bg-good/8 text-good"
                    }`}
                  >
                    {i === 2 && <span className="h-1 w-1 rounded-full bg-warn animate-pulse-dot" />}
                    {a}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <div className="rounded-lg border border-line bg-white/[0.02] px-3 py-2 text-[10.5px] text-mist">
            3 creatives per ad set · weekly creative rotation
          </div>
        </div>
        <div className="flex flex-row gap-2 sm:flex-col">
          {d.afterKpis.map((k) => (
            <div key={k.label} className="rounded-lg border border-accent/25 bg-accent/[0.05] px-3 py-2 text-center">
              <div className="text-[9px] uppercase tracking-wide text-faint">{k.label}</div>
              <div className="text-[13px] font-semibold text-accent">{k.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* clean rising chart */}
      <div className="mt-3 rounded-lg border border-accent/15 bg-accent/[0.02] p-3">
        <svg viewBox="0 0 300 60" className="h-14 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="baArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#22d3ee" stopOpacity="0.3" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,52 L25,48 L50,50 L75,42 L100,44 L125,36 L150,38 L175,30 L200,32 L225,24 L250,26 L275,18 L300,20 L300,60 L0,60 Z" fill="url(#baArea)" />
          <path d="M0,52 L25,48 L50,50 L75,42 L100,44 L125,36 L150,38 L175,30 L200,32 L225,24 L250,26 L275,18 L300,20" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="mt-1 flex items-center gap-1.5 text-[10px] text-good">
          <span className="h-1.5 w-1.5 rounded-full bg-good animate-pulse-dot" />
          Clear trend · monitored weekly
        </div>
      </div>

      <ul className="mt-3 space-y-1">
        {d.afterPoints.map((p) => (
          <li key={p} className="flex items-center gap-2 text-[11.5px] text-mist">
            <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ slider */

export function BeforeAfter() {
  const d = site.beforeAfter;
  const [pos, setPos] = useState(50);
  const [interacted, setInteracted] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const reduce = useReducedMotion();

  const setFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(94, Math.max(6, pct)));
  }, []);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!dragging.current) return;
      setFromClientX(e.clientX);
    };
    const up = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [setFromClientX]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    setInteracted(true);
    setFromClientX(e.clientX);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    setInteracted(true);
    if (e.key === "ArrowLeft") setPos((p) => Math.max(6, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(94, p + 4));
  };

  return (
    <div>
      <SectionHeading eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} />

      <Reveal>
        <div
          ref={trackRef}
          className="relative h-[560px] cursor-ew-resize touch-none select-none overflow-hidden rounded-3xl border border-line sm:h-[520px]"
          onPointerDown={onPointerDown}
          role="slider"
          tabIndex={0}
          aria-label="Before and after campaign comparison — use arrow keys to move the divider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
        >
          <BeforePanel />
          {/* AFTER panel revealed to the right of the handle */}
          <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
            <AfterPanel />
          </div>

          {/* labels */}
          <span className="pointer-events-none absolute left-4 top-1/2 hidden -translate-y-1/2 -rotate-90 font-display text-[10px] font-bold uppercase tracking-[0.3em] text-bad/50 sm:block" aria-hidden="true">
            {d.beforeLabel.split("—")[0]}
          </span>
          <span className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rotate-90 font-display text-[10px] font-bold uppercase tracking-[0.3em] text-accent/60 sm:block" aria-hidden="true">
            {d.afterLabel.split("—")[0]}
          </span>

          {/* divider */}
          <div className="absolute inset-y-0 z-10" style={{ left: `${pos}%` }}>
            <div className="absolute inset-y-0 -left-px w-0.5 bg-gradient-to-b from-accent via-accent to-accent/40 shadow-[0_0_20px_rgba(34,211,238,0.6)]" />
            <div
              className={`absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent/60 bg-ink/90 text-accent shadow-[0_0_30px_rgba(34,211,238,0.45)] backdrop-blur-md ${
                !interacted && !reduce ? "animate-handle-hint" : ""
              }`}
            >
              <IconChevronLeft className="h-4 w-4" />
              <IconChevronRight className="-ml-1 h-4 w-4" />
            </div>
          </div>

          {/* metric comparison chips */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2 px-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink/85 px-3.5 py-1.5 text-[11px] font-medium text-mist backdrop-blur-md">
              <IconZap className="h-3 w-3 text-accent" />
              CTR 0.9% → 2.3% · CPC $1.84 → $1.06
              <span className="text-faint">| fictional demo</span>
            </span>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="mt-5 flex flex-col items-center gap-2">
          <DemoBadge label="Illustrative comparison" tone="cyan" />
          <p className="text-center text-[12px] leading-relaxed text-faint">{d.caption}</p>
        </div>
      </Reveal>
    </div>
  );
}
