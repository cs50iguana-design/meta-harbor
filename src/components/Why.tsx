import { Reveal } from "./Reveal";
import { site } from "@/content/siteContent";

const tiles = [
  /* chat */
  <svg key="a" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4 8.6 8.6 0 0 1-3.9-.9L3 21l1.9-5.6a8.4 8.4 0 1 1 16.1-3.9Z" /><path d="M8.5 10.5h7M8.5 13.5h4" />
  </svg>,
  /* ai + human */
  <svg key="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l1.9 4.6L18.5 9l-4.6 1.4L12 15l-1.9-4.6L5.5 9l4.6-1.4L12 3Z" /><path d="M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" /><path d="M5 15v6M2 18h6" />
  </svg>,
  /* report */
  <svg key="c" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />
  </svg>,
  /* focus */
  <svg key="d" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
  </svg>,
];

export function Why() {
  const w = site.why;

  return (
    <section className="sec why" id="about">
      <div className="wrap">
        <p className="eyebrow">{w.eyebrow}</p>
        <h2 className="h2">{w.heading}</h2>

        <Reveal className="bio-card">
          <span className="bio-avatar" aria-hidden="true">AU</span>
          <div>
            <p className="bio-lead">
              {w.bioLead}
              <span className="bio-tag">{w.bioTag}</span>
            </p>
            <p className="bio-body">{w.bio}</p>
          </div>
        </Reveal>

        <ul className="why-list">
          {w.items.map((item, i) => (
            <li className="why-item" key={item.lead}>
              <Reveal delay={i * 0.08}>
                <span className="icon-tile" aria-hidden="true">{tiles[i]}</span>
                <div>
                  <p className="why-lead">{item.lead}</p>
                  <p className="why-body">{item.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
