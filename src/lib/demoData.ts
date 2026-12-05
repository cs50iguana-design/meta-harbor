/* ============================================================================
   DEMO DATA — every number the on-screen dashboards display.
   These are FICTIONAL values chosen to look realistic on purpose.
   The UI labels them "illustrative demonstration — fictional data".
   You normally never need to touch this file.
============================================================================ */

export type DemoKpi = {
  key: string;
  label: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delta: string;
  dir: "up" | "down" | "flat";
  good: boolean;
  spark: number[];
};

export const demoKpis: DemoKpi[] = [
  { key: "impr", label: "Impressions", value: 284502, prefix: "", suffix: "", delta: "+8.2%", dir: "up", good: true, spark: [18, 24, 21, 27, 25, 31, 29, 34, 32, 38] },
  { key: "reach", label: "Reach", value: 121318, prefix: "", suffix: "", delta: "+6.1%", dir: "up", good: true, spark: [20, 23, 22, 26, 28, 27, 31, 30, 34, 36] },
  { key: "ctr", label: "CTR", value: 2.14, decimals: 2, suffix: "%", delta: "+0.3pt", dir: "up", good: true, spark: [12, 14, 13, 16, 15, 18, 17, 20, 19, 22] },
  { key: "cpc", label: "CPC", value: 0.96, decimals: 2, prefix: "$", delta: "-12.4%", dir: "down", good: true, spark: [30, 29, 31, 26, 25, 27, 23, 22, 21, 18] },
  { key: "spend", label: "Spend", value: 1249.5, decimals: 2, prefix: "$", delta: "on plan", dir: "flat", good: true, spark: [22, 23, 22, 24, 23, 24, 23, 24, 24, 23] },
  { key: "conv", label: "Conversions", value: 47, prefix: "", suffix: "", delta: "+9.8%", dir: "up", good: true, spark: [8, 12, 10, 14, 13, 17, 16, 19, 21, 24] },
];

/** Base series for the animated performance chart (impressions trend). */
export const demoSeriesBase: number[] = [
  38, 42, 40, 47, 44, 52, 49, 58, 54, 61, 57, 66, 62, 70, 67, 75, 71, 79, 74, 83, 79, 88, 84, 92,
];

/** Live-update wave — appended points cycle through this shape. */
export const demoSeriesNext: number[] = [95, 90, 98, 94, 101, 97, 105];

export const demoAudience = [
  { label: "25–34", pct: 42, color: "#22d3ee" },
  { label: "35–44", pct: 27, color: "#0ea5c9" },
  { label: "18–24", pct: 18, color: "#155E9E" },
  { label: "45+", pct: 13, color: "#3b556e" },
] as const;

export const demoLocations = [
  { label: "Karachi", pct: 34 },
  { label: "Lahore", pct: 22 },
  { label: "Islamabad", pct: 13 },
  { label: "Dubai", pct: 9 },
  { label: "Other", pct: 22 },
] as const;

export type CampaignStatus = "Active" | "Learning" | "Paused";

export const demoCampaigns = [
  { name: "MH — Conversions · Prospecting", status: "Active" as CampaignStatus, budget: "$25/day", impressions: "142.3k", ctr: "2.3%", cpc: "$0.91", conv: 21 },
  { name: "MH — Conversions · Retargeting", status: "Active" as CampaignStatus, budget: "$10/day", impressions: "38.1k", ctr: "3.6%", cpc: "$0.74", conv: 16 },
  { name: "MH — Broad Test · Learning", status: "Learning" as CampaignStatus, budget: "$8/day", impressions: "89.4k", ctr: "1.4%", cpc: "$1.18", conv: 6 },
  { name: "MH — Lookalike 1% · Hold", status: "Paused" as CampaignStatus, budget: "$5/day", impressions: "14.7k", ctr: "1.1%", cpc: "$1.42", conv: 4 },
] as const;

export const demoCreatives = [
  { label: "Hook A · Reel 9:16", from: "#0e7490", to: "#22d3ee" },
  { label: "Hook B · Static 1:1", from: "#155E9E", to: "#38bdf8" },
  { label: "Hook C · Story 9:16", from: "#0f172a", to: "#155E9E" },
] as const;

export const demoFlow = [
  { key: "research", label: "Research", icon: "search" },
  { key: "targeting", label: "Targeting", icon: "target" },
  { key: "campaigns", label: "Campaigns", icon: "megaphone" },
  { key: "reporting", label: "Reporting", icon: "chart" },
] as const;
