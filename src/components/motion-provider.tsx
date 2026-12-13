"use client";

import { MotionConfig } from "framer-motion";

// Honour prefers-reduced-motion for every framer-motion animation (antislop R-39).
// The CSS media query in globals.css cannot stop JS-driven transforms.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
