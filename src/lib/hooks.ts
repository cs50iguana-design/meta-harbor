"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/**
 * Animated number counter — starts when `active` becomes true,
 * jumps instantly when the visitor prefers reduced motion.
 */
export function useCountUp(
  target: number,
  opts?: { duration?: number; decimals?: number; active?: boolean; format?: (n: number) => string }
) {
  const { duration = 1.6, decimals = 0, active = true, format } = opts ?? {};
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!active) return;
    if (reduce) {
      setValue(target);
      return;
    }
    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [target, active, duration, reduce]);

  const text = format
    ? format(value)
    : decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString("en-US");
  return text;
}

/** True shortly after the element enters the viewport. */
export function useEntered<T extends Element>(amount: "some" | "all" = "some") {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount: amount === "all" ? 0.9 : 0.25, margin: "0px 0px -60px 0px" });
  return { ref, entered: inView };
}

/** Interval that pauses when the tab is hidden or `enabled` is false. */
export function useInterval(cb: () => void, ms: number, enabled = true) {
  const saved = useRef(cb);
  useEffect(() => {
    saved.current = cb;
  }, [cb]);
  useEffect(() => {
    if (!enabled) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const tick = () => {
      if (!document.hidden) saved.current();
    };
    id = setInterval(tick, ms);
    return () => {
      if (id) clearInterval(id);
    };
  }, [ms, enabled]);
}
