"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  demoAudience,
  demoCampaigns,
  demoCreatives,
  demoFlow,
  demoKpis,
  demoLocations,
  demoSeriesBase,
  demoSeriesNext,
  type CampaignStatus,
} from "@/lib/demoData";
import { useCountUp } from "@/lib/hooks";
import { DemoBadge } from "./primitives";
import {
  IconChart,
  IconMegaphone,
  IconPlay,
  IconSearch,
  IconTarget,
} from "./icons";

/* -------------------------------------------------------------- KPI cards */

function KpiCard({
  kpi,
  active,
  index,
}: {
  kpi: (typeof demoKpis)[number];
  active: boolean;
  index: number;
}) {
  const decimals = kpi.decimals ?? 0;
  const value = useCountUp(kpi.value, {
    decimals,
    active,
    duration: 1.4 + index * 0.08,
    format: (n) =>
      `${kpi.prefix ?? ""}${
        decimals
          ? n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
          : Math.round(n).toLocaleString("en-US")
      }${kpi.suffix ?? ""}`,
  });

  const sparkD = useMemo(() => {
    const pts = kpi.spark;
    const w = 72;
    const h = 22;
    const max = Math.max(...pts);
    const min = Math.min(...pts);
    const range = max - min || 1;
    return pts
      .map((v, i) => {
        const x = (i / (pts.length - 1)) * w;
        const y = h - ((v - min) / range) * (h - 4) - 2;
        const cmd = i === 0 ? "M" : "L";
        return `${cmd}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }, [kpi]);

  const deltaTone = kpi.dir === "flat" ? "text-muted" : kpi.good ? "text-good" : "text-bad";

  return (
    <div className="rounded-xl border border-line bg-white px-4 py-3.5 transition-colors duration-300 hover:border-brand/40">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-faint">
          {kpi.label}
        </span>
        <span className={`text-[10.5px] font-semibold tabular-nums ${deltaTone}`}>
          {kpi.dir === "up" ? "▲" : kpi.dir === "down" ? "▼" : "—"} {kpi.delta}
        </span>
      </div>
      <div className="mt-2 font-display text-[1.35rem] font-semibold tabular-nums leading-none text-ink">
        {value}
      </div>
      <svg viewBox="0 0 72 22" className="mt-2.5 h-[18px] w-[72px]" aria-hidden="true">
        <path d={sparkD} fill="none" stroke="#0891b2" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* ----------------------------------------------------------- Live chart */

function LiveChart({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const [series, setSeries] = useState<number[]>(demoSeriesBase);
  const nextIdx = useRef(0);

  useEffect(() => {
    if (!active || reduce) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      const v = demoSeriesNext[nextIdx.current % demoSeriesNext.length];
      nextIdx.current += 1;
      setSeries((prev) => [...prev.slice(1), v]);
    }, 2200);
    return () => clearInterval(id);
  }, [active, reduce]);

  const W = 560;
  const H = 210;
  const PAD = { t: 12, r: 10, b: 26, l: 38 };

  const geo = useMemo(() => {
    const n = series.length;
    const max = Math.max(...series) * 1.12;
    const px = (i: number) => PAD.l + (i / (n - 1)) * (W - PAD.l - PAD.r);
    const py = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);
    const point = (i: number, v: number) => {
      const cmd = i === 0 ? "M" : "L";
      return `${cmd}${px(i).toFixed(1)},${py(v).toFixed(1)}`;
    };
    const line = series.map((v, i) => point(i, v)).join(" ");
    const area = `${line} L${px(n - 1).toFixed(1)},${H - PAD.b} L${PAD.l},${H - PAD.b} Z`;
    const convLine = series.map((v, i) => point(i, v * 0.2 + 200)).join(" ");
    const xTicks = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => ({
      x: px(Math.round((i * (n - 1)) / 6)),
      label: d,
    }));
    const yTicks = [1, 0.75, 0.5, 0.25, 0].map((f) => ({
      y: PAD.t + (1 - f) * (H - PAD.t - PAD.b),
      label: Math.round(max * f / 1000) + "k",
    }));
    return { line, area, convLine, xTicks, yTicks, lastX: px(n - 1), lastY: py(series[n - 1]) };
  }, [series]);

  return (
    <div className="rounded-xl border border-line bg-white p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-faint">
          Performance over time
        </span>
        <div className="flex items-center gap-4 text-[10.5px] text-muted">
          <span className="flex items-center gap-1.5"><span className="h-[3px] w-4 rounded-full bg-brand" />Impressions</span>
          <span className="flex items-center gap-1.5"><span className="h-[3px] w-4 rounded-full bg-cyan" />Conversions</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Illustrative animated campaign performance chart — sample data">
        <defs>
          <linearGradient id="chartArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d4ed8" stopOpacity="0.16" />
            <stop offset="1" stopColor="#1d4ed8" stopOpacity="0" />
          </linearGradient>
        </defs>
        {geo.yTicks.map((t, i) => (
          <g key={i}>
            <line x1={PAD.l} y1={t.y} x2={W - PAD.r} y2={t.y} stroke="rgba(15,23,42,0.07)" strokeDasharray="3 5" />
            <text x={PAD.l - 7} y={t.y + 3} textAnchor="end" fontSize="9" fill="#64748b">{t.label}</text>
          </g>
        ))}
        {geo.xTicks.map((t, i) => (
          <text key={i} x={t.x} y={H - 8} textAnchor="middle" fontSize="9" fill="#64748b">{t.label}</text>
        ))}
        <path d={geo.convLine} fill="none" stroke="#0891b2" strokeWidth="1.6" strokeOpacity="0.85" />
        <path d={geo.area} fill="url(#chartArea)" />
        <path
          d={geo.line}
          fill="none"
          stroke="#1d4ed8"
          strokeWidth="2.4"
          strokeLinecap="round"
          style={{ transition: "d 0.6s cubic-bezier(0.22,1,0.36,1)" }}
        />
        {!reduce && (
          <g>
            <circle cx={geo.lastX} cy={geo.lastY} r="6" fill="#1d4ed8" opacity="0.22">
              <animate attributeName="r" values="6;14" dur="1.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.22;0" dur="1.8s" repeatCount="indefinite" />
            </circle>
            <circle cx={geo.lastX} cy={geo.lastY} r="4" fill="#1d4ed8" stroke="#ffffff" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------ Audience */

function AudiencePanel({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const R = 15.9155; // circumference = 100
  let acc = 0;
  const segments = demoAudience.map((a) => {
    const start = acc;
    acc += a.pct;
    return { ...a, start };
  });

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-line bg-white p-4">
        <div className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-faint">
          Audience breakdown
        </div>
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 44 44" className="h-[104px] w-[104px] shrink-0 -rotate-90" aria-hidden="true">
            <circle cx="22" cy="22" r={R} fill="none" stroke="#eef1f6" strokeWidth="6" />
            {segments.map((s, i) => (
              <motion.circle
                key={s.label}
                cx="22"
                cy="22"
                r={R}
                fill="none"
                stroke={s.color}
                strokeWidth="6"
                strokeLinecap="butt"
                strokeDasharray={`${s.pct - 1} ${100 - s.pct + 1}`}
                initial={reduce ? undefined : { strokeDashoffset: -s.start - s.pct }}
                animate={active ? { strokeDashoffset: -s.start } : {}}
                transition={{ duration: 1.1, delay: 0.2 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </svg>
          <ul className="min-w-0 flex-1 space-y-1.5">
            {demoAudience.map((a) => (
              <li key={a.label} className="flex items-center justify-between gap-3 text-[11.5px]">
                <span className="flex items-center gap-2 text-muted">
                  <span className="h-2 w-2 rounded-[3px]" style={{ background: a.color }} />
                  {a.label}
                </span>
                <span className="tabular-nums font-medium text-ink">{a.pct}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-white p-4">
        <div className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-faint">
          Top locations
        </div>
        <ul className="space-y-2">
          {demoLocations.map((l, i) => (
            <li key={l.label} className="flex items-center gap-2.5 text-[11.5px]">
              <span className="w-[68px] shrink-0 text-muted">{l.label}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface">
                <motion.span
                  className="block h-full rounded-full bg-brand"
                  initial={reduce ? undefined : { width: 0 }}
                  animate={active ? { width: `${l.pct * 2.4}%` } : {}}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
              <span className="w-8 text-right tabular-nums font-medium text-ink">{l.pct}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ Campaigns */

const statusStyle: Record<CampaignStatus, string> = {
  Active: "bg-good/10 text-good",
  Learning: "bg-warn/10 text-warn",
  Paused: "bg-surface text-muted border border-line",
};
function CampaignTable({ active }: { active: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-faint">Campaigns</span>
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-muted">
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-good" />3 active</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-warn animate-pulse-dot" />1 learning</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-faint" />1 paused</span>
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-[11.5px]">
          <thead>
            <tr className="border-t border-line bg-surface/60 text-[9.5px] uppercase tracking-[0.1em] text-muted">
              <th className="px-4 py-2.5 font-semibold">Campaign</th>
              <th className="px-3 py-2.5 font-semibold">Status</th>
              <th className="px-3 py-2.5 font-semibold">Budget</th>
              <th className="px-3 py-2.5 font-semibold">Impr.</th>
              <th className="px-3 py-2.5 font-semibold">CTR</th>
              <th className="px-3 py-2.5 font-semibold">CPC</th>
              <th className="px-4 py-2.5 text-right font-semibold">Conv.</th>
            </tr>
          </thead>
          <tbody>
            {demoCampaigns.map((c, i) => (
              <tr
                key={c.name}
                className="border-t border-line/70 transition-colors hover:bg-surface/70"
                style={{
                  opacity: active ? 1 : 0.001,
                  transition: `opacity 0.6s ${0.15 + i * 0.08}s`,
                }}
              >
                <td className="whitespace-nowrap px-4 py-2.5 font-medium text-ink">{c.name}</td>
                <td className="px-3 py-2.5">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusStyle[c.status]}`}>
                    {c.status === "Learning" ? (
                      <span className="h-1 w-1 rounded-full bg-warn animate-pulse-dot" />
                    ) : (
                      <span className={`h-1 w-1 rounded-full ${c.status === "Active" ? "bg-good" : "bg-faint"}`} />
                    )}
                    {c.status}
                  </span>
                </td>
                <td className="px-3 py-2.5 tabular-nums text-muted">{c.budget}</td>
                <td className="px-3 py-2.5 tabular-nums text-muted">{c.impressions}</td>
                <td className="px-3 py-2.5 tabular-nums text-muted">{c.ctr}</td>
                <td className="px-3 py-2.5 tabular-nums text-muted">{c.cpc}</td>
                <td className="whitespace-nowrap px-4 py-2.5 text-right font-semibold tabular-nums text-ink">{c.conv}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ----------------------------------------------------- Creative previews */

function CreativeStrip() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {demoCreatives.map((c, i) => (
        <div
          key={c.label}
          className="group relative aspect-[9/14] overflow-hidden rounded-xl border border-line"
          style={{ background: `linear-gradient(150deg, ${c.from}, ${c.to})` }}
        >
          <div className="animate-sheen absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: `${i * 0.7}s` }} />
          <span className="absolute left-2 top-2 rounded-md bg-ink/55 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="absolute inset-0 m-auto flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand shadow-sm transition-transform duration-300 group-hover:scale-110">
            <IconPlay className="ml-0.5 h-3.5 w-3.5" />
          </span>
          <span className="absolute inset-x-2 bottom-2 text-center text-[9.5px] font-medium text-white">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------- Flow strip */

const flowIcons: Record<string, React.ReactNode> = {
  search: <IconSearch className="h-3.5 w-3.5" />,
  target: <IconTarget className="h-3.5 w-3.5" />,
  megaphone: <IconMegaphone className="h-3.5 w-3.5" />,
  chart: <IconChart className="h-3.5 w-3.5" />,
};

function FlowStrip({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className="rounded-xl border border-line bg-white px-5 py-4">
      <div className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-faint">
        How it connects — research, targeting, campaigns, reporting
      </div>
      <div className="relative flex items-center justify-between gap-2">
        <svg className="pointer-events-none absolute inset-x-6 top-[18px] hidden h-2 w-[calc(100%-3rem)] sm:block" aria-hidden="true">
          <line x1="0" y1="4" x2="100%" y2="4" stroke="rgba(15,23,42,0.12)" strokeWidth="1.5" />
          <line
            x1="0"
            y1="4"
            x2="100%"
            y2="4"
            stroke="#1d4ed8"
            strokeWidth="1.5"
            strokeDasharray="4 24"
            className={reduce ? "" : "animate-dash-flow"}
          />
        </svg>
        {demoFlow.map((f, i) => (
          <div key={f.key} className="relative z-10 flex flex-col items-center gap-1.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 ${
                active ? "border-brand/40 bg-brand-tint text-brand" : "border-line bg-surface text-muted"
              }`}
              style={{ transitionDelay: `${i * 0.18}s` }}
            >
              {flowIcons[f.icon]}
            </span>
            <span className="text-[10.5px] font-medium text-muted">{f.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Dashboard */

export function AdsDashboard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { amount: 0.2 });

  return (
    <div ref={wrapRef} className="card relative min-w-0 overflow-hidden rounded-3xl shadow-[0_30px_90px_-40px_rgba(15,23,42,0.25)]">
      {/* top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface/70 px-5 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-lg border border-line bg-white px-3 py-1.5 text-[11.5px] font-medium text-ink shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            Campaign · Conversions — Spring Launch
          </span>
          <span className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-[10.5px] font-medium text-body">
            Last 7 days
          </span>
          <span className="hidden items-center gap-1.5 rounded-lg border border-good/25 bg-good/8 px-2.5 py-1.5 text-[10.5px] font-medium text-good sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-good animate-pulse-dot" />
            Live preview
          </span>
        </div>
        <DemoBadge label="Sample data" tone="amber" />
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        {/* KPI row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {demoKpis.map((k, i) => (
            <KpiCard key={k.key} kpi={k} active={inView} index={i} />
          ))}
        </div>

        {/* chart + audience */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_290px]">
          <LiveChart active={inView} />
          <AudiencePanel active={inView} />
        </div>

        {/* campaigns + creatives */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_220px]">
          <CampaignTable active={inView} />
          <div className="space-y-2">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-faint">
              Creative previews
            </div>
            <CreativeStrip />
            <div className="text-[9.5px] leading-snug text-faint">3 hooks per ad set · rotated weekly</div>
          </div>
        </div>

        {/* flow */}
        <FlowStrip active={inView} />

        <p className="pt-1 text-center text-[10.5px] text-faint">
          Sample data — your live dashboard reflects your real campaigns.
        </p>
      </div>
    </div>
  );
}
