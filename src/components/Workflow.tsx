"use client";

import { site } from "@/content/siteContent";
import { useEntered } from "@/lib/hooks";
import { Reveal } from "./Reveal";

/* Step icons — kept inline so the strip stays dependency-free. */
const icons = [
  /* your business */
  <svg key="a" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21h18M5 21V8l7-5 7 5v13" /><path d="M10 21v-6h4v6" />
  </svg>,
  /* market research */
  <svg key="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /><path d="M8.5 11.5 10 10l1.5 1.5L13 10" />
  </svg>,
  /* campaign design */
  <svg key="c" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v4M12 3l7 4v10l-7 4-7-4V7l7-4Z" /><path d="M12 11v2m0 4v-2" />
  </svg>,
  /* ads running */
  <svg key="d" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12v-1a9 9 0 0 1 18 0v1" /><path d="M21 12a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2v1ZM3 12a2 2 0 0 0 2 2h1V9H5a2 2 0 0 0-2 2v1Z" /><path d="M19 17v1a3 3 0 0 1-3 3h-3" />
  </svg>,
];

export function Workflow() {
  const w = site.workflow;
  const { ref, entered } = useEntered<HTMLDivElement>();

  return (
    <section className="sec" id="workflow">
      <div className="wrap">
        <p className="eyebrow">{w.eyebrow}</p>
        <h2 className="h2">{w.heading}</h2>
        <p className="sub">{w.intro}</p>

        <Reveal>
          <div className="steps" ref={ref}>
            {w.steps.map((s, i) => {
              const on = entered;
              return (
                <div
                  className={on ? "step on" : "step"}
                  key={s.title}
                  style={on ? { transitionDelay: `${i * 240}ms` } : undefined}
                >
                  <span className="step-dot" aria-hidden="true">{i + 1}</span>
                  <span className="step-rail" aria-hidden="true" />
                  <div className="step-body">
                    <p className="step-title">
                      {s.title}
                      {"liveLabel" in s && s.liveLabel ? (
                        <span className="step-live"><i />{s.liveLabel}</span>
                      ) : null}
                    </p>
                    <p className="step-desc">{s.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
