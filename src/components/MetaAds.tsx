"use client";

import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading } from "./primitives";
import { AdsDashboard } from "./AdsDashboard";
import { BeforeAfter } from "./BeforeAfter";
import { IconCheck } from "./icons";

export function MetaAds() {
  const d = site.metaAdsDetail;
  return (
    <section id="meta-ads" className="relative py-24 sm:py-32">
      <Container className="relative">
        <SectionHeading eyebrow={d.eyebrow} heading={d.heading} intro={d.intro} />

        {/* what's included */}
        <Reveal>
          <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {d.included.map((item, i) => (
              <div
                key={item}
                className="card card-hover flex items-center gap-3 rounded-xl px-4 py-3"
                style={{ transitionDelay: `${i * 15}ms` }}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-tint">
                  <IconCheck className="h-3.5 w-3.5 text-brand" />
                </span>
                <span className="text-[13px] font-medium text-ink">{item}</span>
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
