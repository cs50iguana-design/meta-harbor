"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ Reveal */
/* Fade-and-rise entrance, once, when the element scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 26,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------ SectionHeading */
export function SectionHeading({
  eyebrow,
  heading,
  intro,
  align = "center",
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  align?: "center" | "left";
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignCls} mb-14`}>
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-tint px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse-dot" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          {heading}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.16}>
          <p className="mt-4 text-[15px] leading-relaxed text-body">{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------- Badge */
export function DemoBadge({ label, tone = "brand" }: { label: string; tone?: "brand" | "amber" }) {
  const cls =
    tone === "brand"
      ? "border-brand/25 bg-brand-tint text-brand"
      : "border-warn/25 bg-[#fdf6ec] text-warn";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${cls}`}
    >
      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v5M12 16.5v.01" strokeLinecap="round" />
      </svg>
      {label}
    </span>
  );
}

/* --------------------------------------------------------------- Delta chip */
export function Delta({ dir, good, children }: { dir: "up" | "down" | "flat"; good?: boolean; children: React.ReactNode }) {
  const tone =
    dir === "flat"
      ? "text-muted bg-surface border border-line"
      : good
        ? "text-good bg-good/10"
        : dir === "up"
          ? "text-good bg-good/10"
          : "text-bad bg-bad/10";
  return (
    <span className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${tone}`}>
      {dir === "up" ? "▲" : dir === "down" ? "▼" : "—"} {children}
    </span>
  );
}

/* ---------------------------------------------------------------- Container */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}
