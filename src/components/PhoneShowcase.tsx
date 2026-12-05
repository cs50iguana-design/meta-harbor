"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/siteContent";
import { Container, Reveal, SectionHeading } from "./primitives";
import {
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconPause,
  IconPlay,
  IconVolume,
  IconVolumeOff,
} from "./icons";

/* ------------------------------------------------------------------ player */

function isYouTube(url: string) {
  return /youtube\.com|youtu\.be/.test(url);
}

function youTubeEmbed(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{6,})/);
  const id = m ? m[1] : "";
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0`;
}

function VideoStage({ index }: { index: number }) {
  const reduce = useReducedMotion();
  const d = site.showcase;
  const video = d.videos[index];

  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showBigPlay, setShowBigPlay] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  /* load + (auto)play on change */
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    setProgress(0);
    setMuted(true);
    if (reduce) {
      setLoading(false);
      setPlaying(false);
      return;
    }
    setLoading(true);
    setPlaying(true);
    v.muted = true;
    const p = v.play();
    if (p) p.catch(() => setPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, reduce]);

  const flashBigPlay = useCallback((visible: boolean) => {
    setShowBigPlay(visible);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    if (visible) {
      hideTimer.current = setTimeout(() => setShowBigPlay(false), 900);
    }
  }, []);

  const togglePlay = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      const p = v.play();
      if (p) p.catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
    flashBigPlay(true);
  }, [flashBigPlay]);

  const toggleMute = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next && v.paused) {
      const p = v.play();
      if (p) p.catch(() => {});
      setPlaying(true);
    }
  }, []);

  const onLoaded = () => setLoading(false);

  const bigPlayVisible = showBigPlay || (!playing && !loading);

  return (
    <div className="absolute inset-0">
      {/* YouTube embed variant */}
      {isYouTube(video.src) ? (
        <iframe
          key={video.src}
          src={youTubeEmbed(video.src)}
          title={video.title}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <video
          ref={ref}
          key={video.src}
          src={video.src}
          poster={video.poster}
          className="absolute inset-0 h-full w-full object-cover"
          playsInline
          loop
          muted={muted}
          preload="auto"
          onLoadedData={onLoaded}
          onCanPlay={onLoaded}
          onWaiting={() => setLoading(true)}
          onPlaying={() => setLoading(false)}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress((v.currentTime / v.duration) * 100);
          }}
          onClick={togglePlay}
          aria-label={`${video.title} — ${video.subtitle}`}
        />
      )}

      {/* gradient scrims */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 to-transparent" aria-hidden="true" />

      {/* loading spinner */}
      {loading && !isYouTube(video.src) && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-white/15 border-t-accent" />
        </div>
      )}

      {!isYouTube(video.src) && (
        <>
          {/* center play / pause */}
          <AnimatePresence>
            {bigPlayVisible && !loading && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.18 }}
                onClick={togglePlay}
                aria-label={playing ? "Pause video" : "Play video"}
                className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-ink/55 text-white backdrop-blur-md transition-transform hover:scale-105"
              >
                {playing ? <IconPause className="h-6 w-6" /> : <IconPlay className="ml-1 h-6 w-6" />}
              </motion.button>
            )}
          </AnimatePresence>

          {/* top row: tag + mute */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-4 pt-12">
            <span className="rounded-full border border-white/20 bg-ink/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-frost/90 backdrop-blur-md">
              {video.tag}
            </span>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-ink/50 text-frost/90 backdrop-blur-md transition-transform hover:scale-105"
            >
              {muted ? <IconVolumeOff className="h-4 w-4" /> : <IconVolume className="h-4 w-4" />}
            </button>
          </div>

          {/* bottom: titles + progress */}
          <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="font-display text-[15px] font-semibold text-white">{video.title}</div>
                <div className="mt-0.5 text-[11px] text-white/70">{video.subtitle}</div>
              </motion.div>
            </AnimatePresence>
            <button
              type="button"
              aria-label="Seek video"
              className="mt-3 block h-4 w-full cursor-pointer"
              onClick={(e) => {
                const v = ref.current;
                if (!v || !v.duration) return;
                const rect = e.currentTarget.getBoundingClientRect();
                v.currentTime = ((e.clientX - rect.left) / rect.width) * v.duration;
              }}
            >
              <span className="block h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                <span
                  className="block h-full rounded-full bg-accent transition-[width] duration-200"
                  style={{ width: `${progress}%` }}
                />
              </span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* --------------------------------------------------------------- showcase */

export function PhoneShowcase() {
  const d = site.showcase;
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const count = d.videos.length;

  const go = useCallback(
    (dir: 1 | -1) => {
      setIndex((i) => (i + dir + count) % count);
    },
    [count]
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  return (
    <section id="creative" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/6 blur-[150px]" aria-hidden="true" />

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* copy */}
          <div>
            <SectionHeading
              eyebrow={d.eyebrow}
              heading={d.heading}
              intro={d.intro}
              align="left"
            />
            <Reveal delay={0.15}>
              <ul className="-mt-6 space-y-3">
                {d.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[13.5px] text-mist">
                    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-lg bg-accent/12">
                      <IconCheck className="h-3.5 w-3.5 text-accent" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="mt-7 text-[12px] italic text-faint">{d.note}</p>
            </Reveal>
          </div>

          {/* phone */}
          <Reveal delay={0.1}>
            <div className="flex flex-col items-center">
              <div
                tabIndex={0}
                role="region"
                aria-label="Short-form video showcase — use left and right arrow keys to browse videos"
                onKeyDown={onKeyDown}
                className="group relative"
              >
                {/* prev / next (desktop hover) */}
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous video"
                  className="absolute -left-[92px] top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/80 text-mist backdrop-blur-md transition-all hover:border-accent/50 hover:text-accent sm:flex"
                >
                  <IconChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next video"
                  className="absolute -right-[92px] top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/80 text-mist backdrop-blur-md transition-all hover:border-accent/50 hover:text-accent sm:flex"
                >
                  <IconChevronRight className="h-5 w-5" />
                </button>

                {/* phone frame */}
                <div className="relative w-[300px] rounded-[3.1rem] bg-gradient-to-b from-[#39424f] via-[#131a24] to-[#232d3b] p-[11px] shadow-[0_44px_110px_-30px_rgba(0,0,0,0.85)] sm:w-[324px]">
                  {/* side buttons */}
                  <span className="absolute -left-[2.5px] top-[130px] h-12 w-[3px] rounded-l-md bg-[#39424f]" aria-hidden="true" />
                  <span className="absolute -left-[2.5px] top-[188px] h-12 w-[3px] rounded-l-md bg-[#39424f]" aria-hidden="true" />
                  <span className="absolute -right-[2.5px] top-[160px] h-16 w-[3px] rounded-r-md bg-[#39424f]" aria-hidden="true" />

                  {/* screen */}
                  <div className="relative aspect-[9/19] overflow-hidden rounded-[2.55rem] bg-black">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.div
                        key={index}
                        className="absolute inset-0"
                        initial={reduce ? undefined : { opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <VideoStage index={index} />
                      </motion.div>
                    </AnimatePresence>

                    {/* dynamic island */}
                    <div className="absolute left-1/2 top-[14px] z-30 h-[24px] w-[92px] -translate-x-1/2 rounded-full bg-black" aria-hidden="true">
                      <span className="absolute right-[11px] top-1/2 h-[9px] w-[9px] -translate-y-1/2 rounded-full bg-[#111722] ring-1 ring-[#1e2836]" />
                    </div>

                    {/* screen sheen */}
                    <div className="pointer-events-none absolute inset-0 z-20 rounded-[2.55rem] bg-gradient-to-tr from-transparent via-white/[0.025] to-white/[0.06]" aria-hidden="true" />
                  </div>
                </div>

                {/* mobile arrows */}
                <div className="mt-5 flex items-center gap-3 sm:hidden">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous video"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ink/80 text-mist active:bg-accent/15 active:text-accent"
                  >
                    <IconChevronLeft className="h-5 w-5" />
                  </button>
                  <span className="font-display text-[12px] tabular-nums text-mist">
                    {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next video"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ink/80 text-mist active:bg-accent/15 active:text-accent"
                  >
                    <IconChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* thumbnail rail */}
              <div className="mt-7 flex items-end gap-2.5" role="tablist" aria-label="Video selection">
                {d.videos.map((v, i) => (
                  <button
                    key={v.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show ${v.title}`}
                    onClick={() => setIndex(i)}
                    className={`group relative h-[64px] w-[36px] shrink-0 overflow-hidden rounded-lg border transition-all duration-300 ${
                      i === index
                        ? "border-accent/70 shadow-[0_0_18px_-4px_rgba(34,211,238,0.5)]"
                        : "border-line opacity-55 hover:opacity-90"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={v.poster} alt="" className="h-full w-full object-cover" loading="lazy" />
                    <span className={`absolute inset-0 flex items-center justify-center transition-opacity ${i === index ? "opacity-0" : "opacity-100 bg-ink/25"}`}>
                      <IconPlay className="h-3 w-3 text-white/80" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
