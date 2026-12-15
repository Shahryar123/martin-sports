"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const VARIANTS: Variants = {
  // Instant: only ever applied to sections that are still off-screen.
  hidden: { opacity: 0, y: 24, transition: { duration: 0 } },
  shown: { opacity: 1, y: 0 },
};

/** Fades/slides a section into view once as it crosses the viewport.
 * Respects prefers-reduced-motion globally via MotionProvider.
 *
 * Content is visible in the server HTML (`initial={false}`): it is never
 * hidden waiting for JavaScript, so slow connections and no-JS visitors
 * (and crawlers) see every section immediately. Only after hydration are
 * sections that are still below the fold hidden, so they can animate in
 * when scrolled to; anything already on screen just stays put. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [belowFold, setBelowFold] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el && el.getBoundingClientRect().top > window.innerHeight) {
      // Reading layout after mount is the only way to know this; it can't
      // be computed during render (no layout on the server).
      setBelowFold(true);
    }
  }, []);

  return (
    <motion.div
      ref={ref}
      variants={VARIANTS}
      initial={false}
      animate={belowFold && !inView ? "hidden" : "shown"}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
