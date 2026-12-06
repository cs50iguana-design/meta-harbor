"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { site } from "@/content/siteContent";
import { clips } from "@/lib/ads";
import { useInterval } from "@/lib/hooks";
import { Reveal } from "./Reveal";

function StatusBar() {
  return (
    <div className="phone-statusbar" aria-hidden="true">
      <span className="status-time">9:41</span>
      <span className="status-icons">
        <span className="si-signal"><i style={{ height: 4 }} /><i style={{ height: 6 }} /><i style={{ height: 8 }} /><i style={{ height: 10 }} /></span>
        <span style={{ width: 12, height: 8 }} />
        <span className="si-batt" />
      </span>
    </div>
  );
}

/* One clip = one snap screen. The video plays only while its clip is
   the one in view — the feed itself scrolls with snap points. */
function Clip({ index, total }: { index: number; total: number }) {
  const clip = clips[index];
  const vidRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.6 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="clip">
      <video
        ref={vidRef}
        src={clip.src}
        poster={clip.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`Sample edit: ${clip.title}`}
      />
      <div className="clip-shade" />
      <span className="clip-idx" aria-hidden="true">{index + 1} / {total}</span>
      <div className="clip-info">
        <p className="clip-title">{clip.title}</p>
        <div className="clip-chips">
          <span className="clip-chip solid">{clip.tag}</span>
          <span className="clip-chip">{clip.meta}</span>
        </div>
      </div>
    </div>
  );
}

export function EditPhone() {
  const feedRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const reduce = useReducedMotion();
  const e = site.work.edits;

  /* Hover auto-advance: scroll the snap feed to the next clip. */
  useInterval(
    () => {
      const feed = feedRef.current;
      if (!feed) return;
      const next = (active + 1) % clips.length;
      feed.scrollTo({ top: next * feed.clientHeight, behavior: reduce ? "auto" : "smooth" });
    },
    3400,
    hovering && !reduce
  );

  /* Track which clip is in view (tap/swipe friendly). */
  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const i = Math.round(feed.scrollTop / Math.max(feed.clientHeight, 1));
        setActive(Math.min(Math.max(i, 0), clips.length - 1));
      });
    };
    feed.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      feed.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="work-block left">
      <Reveal>
        <div className="phone" role="img" aria-label="Sample short-form video edits inside a phone mockup">
          <div className="phone-screen">
            <div
              className="reel-feed"
              ref={feedRef}
              onPointerEnter={() => setHovering(true)}
              onPointerLeave={() => setHovering(false)}
            >
              {clips.map((c, i) => (
                <Clip key={c.id} index={i} total={clips.length} />
              ))}
            </div>
            <div className="phone-notch" />
            <StatusBar />
            <div className="phone-homebar on-media" />
          </div>
        </div>

        <p className="phone-cap">
          {e.caption}
          <span className="pc-sub">{e.tapNote}</span>
        </p>
      </Reveal>
    </div>
  );
}
