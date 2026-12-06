/* ============================================================================
   DEMO DATA — every number the on-screen dashboards display.
   These are FICTIONAL values chosen to look realistic on purpose.
   The UI labels them "Sample data".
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

/** Base series for the animated performance chart (impressions trend).
 *  Values are daily impressions in the low thousands — consistent with the
 *  "48.6k impressions this week" KPI tile (sum of the last 7 points). */
export const demoSeriesBase: number[] = [
  3800, 4200, 4000, 4700, 4400, 5200, 4900, 5800, 5400, 6100, 5700, 6600, 6200, 7000, 6700,
  7500, 7100, 7900, 7400, 8300, 7900, 8800, 8400, 9200,
];

/** Live-update wave — appended points cycle through this shape. */
export const demoSeriesNext: number[] = [9500, 9000, 9800, 9400, 10100, 9700, 10500];

export const demoAudience = [
  { label: "25–34", pct: 42, color: "#1d4ed8" },
  { label: "35–44", pct: 27, color: "#0891b2" },
  { label: "18–24", pct: 18, color: "#60a5fa" },
  { label: "45+", pct: 13, color: "#cbd5e1" },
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
  { label: "Reel · 9:16", from: "#173fa6", to: "#1d4ed8" },
  { label: "Static · 1:1", from: "#0e7490", to: "#0891b2" },
  { label: "Story · 9:16", from: "#0f172a", to: "#173fa6" },
] as const;

export const demoFlow = [
  { key: "research", label: "Research", icon: "search" },
  { key: "targeting", label: "Targeting", icon: "target" },
  { key: "campaigns", label: "Campaigns", icon: "megaphone" },
  { key: "reporting", label: "Reporting", icon: "chart" },
] as const;
