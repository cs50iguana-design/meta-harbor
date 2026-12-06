"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { site } from "@/content/siteContent";
import { LogoMark } from "./Logo";
import { IconMenu, IconX } from "./icons";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-line bg-white/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        {!reduce && (
          <motion.div
            className="absolute inset-x-0 top-0 h-[2px] origin-left bg-brand"
            style={{ scaleX: progress }}
          />
        )}
        <nav className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
          <a href="#top" aria-label="Meta Harbor — back to top" className="transition-opacity hover:opacity-85">
            <LogoMark withWordmark />
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {site.nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-muted transition-colors hover:text-ink"
              >
                {l.label}
                <span className="absolute inset-x-3.5 -bottom-px h-[2px] origin-left scale-x-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden items-center rounded-full bg-brand px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_20px_-6px_rgba(29,78,216,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-[0_10px_28px_-8px_rgba(29,78,216,0.6)] sm:inline-flex"
            >
              {site.nav.ctaLabel}
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink transition-colors hover:border-brand/40 lg:hidden"
            >
              {open ? <IconX className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-white/98 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex h-full flex-col justify-center gap-1 px-8">
              {site.nav.links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line/70 py-4 font-display text-2xl font-medium text-ink"
                  initial={{ opacity: 0, x: reduce ? 0 : -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.35 }}
                >
                  <span className="mr-3 text-sm font-semibold text-brand">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex w-fit items-center rounded-full bg-brand px-6 py-3 font-semibold text-white shadow-[0_8px_24px_-8px_rgba(29,78,216,0.6)]"
                initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.35 }}
              >
                {site.nav.ctaLabel}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
