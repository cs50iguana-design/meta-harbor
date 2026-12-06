import { Reveal } from "./Reveal";
import { site } from "@/content/siteContent";

function UpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 15 7-7 7 7" />
    </svg>
  );
}
function DownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 9 7 7 7-7" />
    </svg>
  );
}

/* The sparkline is static demo data — an inline SVG keeps it dependency-free. */
function Sparkline() {
  return (
    <div className="spark" aria-hidden="true">
      <svg viewBox="0 0 336 48" preserveAspectRatio="none">
        <defs>
          <linearGradient id="gfill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1D4ED8" stopOpacity=".16" />
            <stop offset="1" stopColor="#1D4ED8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M2 40 L49 37 L96 38 L143 30 L190 31 L237 22 L284 17 L334 8 L334 48 L2 48 Z" fill="url(#gfill)" />
        <path d="M2 40 L49 37 L96 38 L143 30 L190 31 L237 22 L284 17 L334 8" fill="none" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Hero() {
  const h = site.hero;
  const wa = `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(site.contact.waPrefill)}`;

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 className="h1">
            {h.headline}
            <em>{h.headlineAccent}</em>
          </h1>
          <p className="sub">{h.subheadline}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href={wa} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c-.01 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29Z" /></svg>
              {h.primaryCtaLabel}
            </a>
            <a className="textlink" href="#services">
              {h.secondaryCtaLabel}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14m-7-7 7 7 7-7" /></svg>
            </a>
          </div>
        </div>

        <Reveal className="snapshot" aria-label="Example campaign snapshot">
          <div className="snap-head">
            <div>
              <span className="snap-title">{h.snapshot.title}</span>
              <span className="snap-sub"> · {h.snapshot.sub}</span>
            </div>
            <span className="tag"><span className="tag-dot" />{h.snapshot.badge}</span>
          </div>
          <div className="kpis">
            {h.snapshot.kpis.map((k) => (
              <div className="kpi" key={k.label}>
                <div className="kpi-label">{k.label}</div>
                <div className="kpi-value">{k.value}</div>
                <span className={`kpi-delta ${k.dir === "down" ? "up" : k.dir === "up" ? "up" : "flat"}`}>
                  {k.dir === "down" ? <DownIcon /> : k.dir === "up" ? <UpIcon /> : null}
                  {k.delta}
                </span>
              </div>
            ))}
          </div>
          <Sparkline />
        </Reveal>
      </div>
    </section>
  );
}
