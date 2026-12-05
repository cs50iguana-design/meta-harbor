"use client";

import { MotionConfig } from "framer-motion";

/**
 * Global motion settings — automatically respects the visitor's
 * operating-system "reduced motion" preference.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  );
}
