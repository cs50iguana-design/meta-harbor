import { Reveal } from "./Reveal";
import { site } from "@/content/siteContent";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Services() {
  const s = site.services;

  return (
    <section className="sec" id="services">
      <div className="wrap">
        <p className="eyebrow">{s.eyebrow}</p>
        <h2 className="h2">{s.heading}</h2>
        <p className="sub">{s.intro}</p>

        <div className="svc-grid">
          <Reveal className="flagship">
            <div className="flag-top"><span className="chip-dark">{s.flagshipBadge}</span></div>
            <h3 className="flag-title">{s.flagship.title}</h3>
            <p className="flag-desc">{s.flagship.description}</p>
            <ul className="flag-list">
              {s.flagship.features.map((f) => (
                <li key={f}><CheckIcon />{f}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="support" stagger={0.12}>
            <div className="support-row">
              <span className="icon-tile" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /><path d="M8.5 11.5 10 10l1.5 1.5L13 10" /></svg>
              </span>
              <div>
                <h3 className="svc-title">{s.youtube.title}</h3>
                <p className="svc-desc">{s.youtube.description}</p>
              </div>
            </div>
            <div className="support-row">
              <span className="icon-tile" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="14" rx="3" /><path d="M8 21h8M12 18v3M8 9.5l2.2 1.5L8 12.7V9.5Zm4.5 0L14.7 11l-2.2 1.2V9.5Z" /></svg>
              </span>
              <div>
                <h3 className="svc-title">{s.video.title}</h3>
                <p className="svc-desc">{s.video.description}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
