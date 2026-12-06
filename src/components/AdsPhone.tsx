"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/siteContent";
import { facebookAd, instagramAd, reelAds } from "@/lib/ads";
import { useInterval } from "@/lib/hooks";
import { Reveal } from "./Reveal";

/* ---------------------------------------------------------------- phone */

function StatusBar({ dark }: { dark?: boolean }) {
  return (
    <div className={`phone-statusbar${dark ? " status-dark" : ""}`} aria-hidden="true">
      <span className="status-time">9:41</span>
      <span className="status-icons">
        <span className="si-signal"><i style={{ height: 4 }} /><i style={{ height: 6 }} /><i style={{ height: 8 }} /><i style={{ height: 10 }} /></span>
        <span style={{ width: 12, height: 8 }} />
        <span className="si-batt" />
      </span>
    </div>
  );
}

function PhoneFrame({
  children,
  media,
  label,
}: {
  children: React.ReactNode;
  media?: boolean;
  label: string;
}) {
  return (
    <div className="phone" role="img" aria-label={label}>
      <div className="phone-screen">
        {children}
        <div className="phone-notch" />
        <StatusBar dark={!media} />
        <div className={`phone-homebar${media ? " on-media" : ""}`} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------- feed placement */

type FeedAdT = typeof instagramAd;

function FeedView({ ad, sponsored }: { ad: FeedAdT; sponsored: string }) {
  return (
    <div className="feed">
      <div className="feed-head">
        <span className="feed-avatar"><img src={ad.avatar} alt="" loading="lazy" /></span>
        <span className="feed-who">
          <span className="feed-handle">{ad.handle}</span>
          <span className="feed-sub">
            {sponsored}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></svg>
          </span>
        </span>
        <span className="feed-dots" aria-hidden="true">···</span>
      </div>

      <p className="feed-text">{ad.primaryText}</p>

      <div className="feed-creative">
        <img src={ad.creative} alt={`Sample ad creative for ${ad.handle}`} loading="lazy" />
        <span className="feed-cta">
          {ad.cta}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
        </span>
      </div>

      <div className="feed-actions" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.5-1.6 2-3.2 2-4.6A4.4 4.4 0 0 0 16.6 5c-1.5 0-2.9.7-3.9 1.9l-.7.8-.7-.8A5.2 5.2 0 0 0 7.4 5 4.4 4.4 0 0 0 3 9.4c0 2 1.1 3.9 2.6 5.6L12 21l4.7-4.3" /></svg>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-2.9-.4-4.1-1.1L3 21l1.7-5.1A8.5 8.5 0 1 1 21 12Z" /></svg>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4 20-7Z" /></svg>
        <svg className="fa-save" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21 12 16.5 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16Z" /></svg>
      </div>
      <p className="feed-likes">{ad.likes} likes</p>
      <p className="feed-caption"><b>{ad.handle}</b>{ad.headline}</p>
    </div>
  );
}

/* ------------------------------------------------------ reels placement */

function ReelsView() {
  const [idx, setIdx] = useState(0);
  const reduce = useReducedMotion();
  useInterval(() => setIdx((i) => (i + 1) % reelAds.length), 4200, !reduce);
  const reel = reelAds[idx];

  return (
    <div className="reel-stage">
      <AnimatePresence initial={false}>
        <motion.div
          key={reel.id}
          className="reel-bg"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={reel.creative} alt={`Sample reels creative for ${reel.handle}`} loading="lazy" />
        </motion.div>
      </AnimatePresence>
      <div className="reel-shade" />

      <div className="reel-info">
        <p className="reel-handle">{reel.handle}</p>
        <p className="reel-cap">{reel.caption}</p>
        <p className="reel-music">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>
          {reel.music}
        </p>
      </div>

      <div className="reel-likes" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.5-1.6 2-3.2 2-4.6A4.4 4.4 0 0 0 16.6 5c-1.5 0-2.9.7-3.9 1.9l-.7.8-.7-.8A5.2 5.2 0 0 0 7.4 5 4.4 4.4 0 0 0 3 9.4c0 2 1.1 3.9 2.6 5.6L12 21l4.7-4.3" /></svg>
        <em>{reel.likes}</em>
      </div>
      <span className="reel-cta">{reel.cta}</span>

      <div className="reel-dots" aria-hidden="true">
        {reelAds.map((r, i) => (
          <i key={r.id} className={i === idx ? "on" : ""} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- section */

type Plat = "instagram" | "facebook" | "reels";

export function AdsPhone() {
  const [plat, setPlat] = useState<Plat>("instagram");
  const w = site.work.ads;
  const cap = w.captions[plat];

  return (
    <div className="work-block right">
      <Reveal>
        <div className="work-row-top">
          <div className="plat-tabs" role="tablist" aria-label="Ad placement">
            {w.tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                className="plat-tab"
                aria-selected={plat === t.id}
                onClick={() => setPlat(t.id as Plat)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ height: 14 }} />

        <PhoneFrame
          media={plat === "reels"}
          label={`Sample ${plat} ad inside a phone mockup`}
        >
          {plat === "instagram" && <FeedView ad={instagramAd} sponsored={w.sponsoredLabel} />}
          {plat === "facebook" && <FeedView ad={facebookAd} sponsored={w.sponsoredLabel} />}
          {plat === "reels" && <ReelsView />}
        </PhoneFrame>

        <p className="phone-cap">{cap}</p>
      </Reveal>
    </div>
  );
}
