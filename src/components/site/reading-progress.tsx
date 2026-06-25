"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ReadingProgressProps {
  /** Selector for the article container to track */
  containerSelector?: string;
}

export function ReadingProgress({ containerSelector = "article" }: ReadingProgressProps) {
  const [progress, setProgress] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const el = document.querySelector(containerSelector);
      if (!el) {
        // Fallback to page-based progress
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0);
        return;
      }
      const rect = el.getBoundingClientRect();
      const articleTop = rect.top + window.scrollY;
      const articleHeight = rect.height;
      const scrolled = window.scrollY - articleTop + window.innerHeight * 0.4;
      const pct = Math.max(0, Math.min(100, (scrolled / (articleHeight + window.innerHeight * 0.4)) * 100));
      setProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [containerSelector]);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[55] bg-transparent pointer-events-none">
      <motion.div
        className="h-full bg-gradient-to-r from-brass via-brass-light to-brass origin-left"
        style={{ width: `${progress}%` }}
        transition={reduce ? { duration: 0 } : { duration: 0.1 }}
      />
    </div>
  );
}
