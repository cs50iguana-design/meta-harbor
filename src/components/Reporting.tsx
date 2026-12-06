import { Reveal } from "./Reveal";
import { site } from "@/content/siteContent";

function UpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 15 7-7 7 7" />
    </svg>
  );
}

/* Static grouped bar chart (demo data) — inline SVG, no dependencies. */
function Chart() {
  const spend = [
    [8, 86], [49, 83], [90, 88], [131, 76], [172, 79], [213, 68], [254, 62], [295, 55],
  ];
  const revenue = [
    [25, 70], [66, 64], [107, 74], [148, 52], [189, 57], [230, 38], [271, 30], [312, 16],
  ];
  return (
    <div className="chart" aria-hidden="true">
      <svg viewBox="0 0 336 140" preserveAspectRatio="none">
        <g fill="#C7D6F5">
          {spend.map(([x, y]) => (
            <rect key={x} x={x} y={y} width="13" height={126 - y} rx="3" />
          ))}
        </g>
        <g fill="#1D4ED8">
          {revenue.map(([x, y]) => (
            <rect key={x} x={x} y={y} width="13" height={126 - y} rx="3" />
          ))}
        </g>
        <line x1="0" y1="127" x2="336" y2="127" stroke="#E4E9F0" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function Reporting() {
  const r = site.reporting;

  return (
    <section className="sec" id="reporting">
      <div className="wrap">
        <p className="eyebrow">{r.eyebrow}</p>
        <h2 className="h2">{r.heading}</h2>
        <p className="sub">{r.intro}</p>

        <Reveal className="dash">
          <div className="dash-head">
            <div>
              <span className="snap-title">{r.title}</span>
              <span className="snap-sub"> · {r.sub}</span>
            </div>
            <span className="tag"><span className="tag-dot" />{r.badge}</span>
          </div>

          <div className="kpis">
            {r.kpis.map((k) => (
              <div className="kpi" key={k.label}>
                <div className="kpi-label">{k.label}</div>
                <div className="kpi-value">{k.value}</div>
                <span className={`kpi-delta ${k.dir === "up" ? "up" : "flat"}`}>
                  {k.dir === "up" ? <UpIcon /> : null}
                  {k.delta}
                </span>
              </div>
            ))}
          </div>

          <div className="legend" aria-hidden="true">
            <span><span className="swatch" style={{ background: "#C7D6F5" }} />Spend</span>
            <span><span className="swatch" style={{ background: "#1D4ED8" }} />Revenue</span>
          </div>

          <Chart />

          <div className="campaigns">
            {r.campaigns.map((c) => (
              <div className="camp" key={c.name}>
                <span className={`dot ${c.status === "Active" ? "live" : "learn"}`} />
                <b>{c.name}</b>
                <span className="st">{c.status}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
