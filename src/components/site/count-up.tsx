"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";

interface CountUpProps {
  /** The final value to count up to. */
  value: number;
  /** Optional suffix appended after the number (e.g. "%"). */
  suffix?: string;
  /** Optional prefix prepended before the number (e.g. "R"). */
  prefix?: string;
  /** Duration of the count-up in seconds. Default 1.6s. */
  duration?: number;
  /** Delay before starting in seconds. */
  delay?: number;
  /** Additional className applied to the rendered span. */
  className?: string;
}

/**
 * Animated count-up number that triggers when scrolled into view.
 * Respects reduced-motion (renders the final value immediately).
 * Uses tabular-nums so the digit width doesn't shift during animation.
 */
export function CountUp({
  value,
  suffix = "",
  prefix = "",
  duration = 1.6,
  delay = 0,
  className,
}: CountUpProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;
    if (reduce) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, duration, delay, reduce]);

  return (
    <motion.span
      ref={ref}
      className={className}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {prefix}
      {display}
      {suffix}
    </motion.span>
  );
}
