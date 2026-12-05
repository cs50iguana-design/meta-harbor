"use client";

import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading } from "./primitives";
import { AdsDashboard } from "./AdsDashboard";
import { BeforeAfter } from "./BeforeAfter";
import { IconCheck } from "./icons";

export function MetaAds() {
  const d = site.metaAdsDetail;
  return (
    <section id="meta-ads" className="relative overflow-hidden py-24 sm:py-32">
      {/* ambient background */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-accent/6 blur-[140px]" aria-hidden="true" />

      <Container className="relative">
        <SectionHeading eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} />

        {/* what's included */}
        <Reveal>
          <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {d.included.map((item, i) => (
              <div
                key={item}
                className="glass card-hover flex items-center gap-3 rounded-xl px-4 py-3"
                style={{ transitionDelay: `${i * 15}ms` }}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent/12">
                  <IconCheck className="h-3.5 w-3.5 text-accent" />
                </span>
                <span className="text-[13px] text-frost/90">{item}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* the animated dashboard */}
        <Reveal>
          <AdsDashboard />
        </Reveal>

        {/* before / after */}
        <div className="mt-20">
          <BeforeAfter />
        </div>
      </Container>
    </section>
  );
}
