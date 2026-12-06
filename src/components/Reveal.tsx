"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/* Fade-and-rise entrance, once, when the element scrolls into view.
   A scroll-past fallback guarantees the element can never stay
   hidden, even if the browser skips an IntersectionObserver tick
   (fast jumps, anchor navigation, restored scroll positions).
   `stagger` > 0 switches to variant propagation so direct motion
   children can stagger in from this one trigger. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 20,
  stagger = 0,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [forceShow, setForceShow] = useState(false);

  useEffect(() => {
    if (forceShow) return;
    let done = false;
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (done) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < window.innerHeight - 4) {
        done = true;
        setForceShow(true);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [forceShow]);

  if (reduce || forceShow) return <div className={className}>{children}</div>;

  if (stagger > 0) {
    return (
      <motion.div
        ref={ref}
        className={className}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.05 }}
        variants={{
          hidden: { opacity: 0, y },
          show: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delayChildren: delay,
              staggerChildren: stagger,
            },
          },
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
