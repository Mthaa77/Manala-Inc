"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/* ------------------------------------------------------------------ */
/* TypewriterText — character-by-character typewriter effect            */
/* ------------------------------------------------------------------ */
/* Cycles through an array of phrases, typing each character at a       */
/* configurable speed, pausing at the full phrase, then deleting and   */
/* moving to the next. Includes a blinking cursor.                     */
/*                                                                     */
/* Accessibility:                                                      */
/*  • Reduced motion: renders the first phrase statically (no cursor   */
/*    animation, no typing/deleting).                                  */
/*  • The live region is hidden from screen readers — the cycling is   */
/*    decorative. The full sentence meaning is preserved by the        */
/*    surrounding static text.                                         */
/* ------------------------------------------------------------------ */

interface TypewriterTextProps {
  /** Phrases to cycle through. */
  phrases: string[];
  /** ms per character when typing. */
  typeSpeed?: number;
  /** ms per character when deleting. */
  deleteSpeed?: number;
  /** ms to pause at the end of a fully typed phrase. */
  holdDuration?: number;
  /** ms to pause after deleting, before starting the next phrase. */
  restartDelay?: number;
  /** Optional className for the text span. */
  className?: string;
  /** Cursor character. Default "▍". */
  cursorChar?: string;
  /** Cursor blink speed (ms). Set to 0 to disable blink. */
  cursorBlinkMs?: number;
}

export function TypewriterText({
  phrases,
  typeSpeed = 65,
  deleteSpeed = 32,
  holdDuration = 1800,
  restartDelay = 400,
  className,
  cursorChar = "▍",
  cursorBlinkMs = 560,
}: TypewriterTextProps) {
  const reduce = useReducedMotion();
  // Lazy initial state: reduced-motion users see the first phrase immediately.
  const [displayText, setDisplayText] = useState(() =>
    reduce ? (phrases[0] ?? "") : ""
  );
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reduced-motion: ensure the first phrase is shown if it changes, no typing.
  // The lazy initial state already handles the first render; this effect only
  // updates if the phrases prop changes while reduced-motion is active.
  useEffect(() => {
    if (!reduce) return;
    // Use a microtask to avoid setState-during-render warnings; this is safe
    // because we only fire on a prop change, not every render.
    const id = requestAnimationFrame(() => {
      setDisplayText(phrases[0] ?? "");
      setCursorVisible(true);
    });
    return () => cancelAnimationFrame(id);
  }, [reduce, phrases]);

  // Typing / deleting loop (skipped for reduced-motion).
  useEffect(() => {
    if (reduce) return;
    const currentPhrase = phrases[phraseIndex] ?? "";

    if (!isDeleting && displayText === currentPhrase) {
      // Fully typed — hold, then start deleting.
      timeoutRef.current = setTimeout(() => {
        setIsDeleting(true);
      }, holdDuration);
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }

    if (isDeleting && displayText === "") {
      // Fully deleted — short pause, then next phrase.
      timeoutRef.current = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((i) => (i + 1) % phrases.length);
      }, restartDelay);
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }

    // Type or delete one character.
    const speed = isDeleting ? deleteSpeed : typeSpeed;
    const nextCharIndex = isDeleting
      ? displayText.length - 1
      : displayText.length + 1;
    timeoutRef.current = setTimeout(() => {
      setDisplayText(currentPhrase.slice(0, nextCharIndex));
    }, speed);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [
    displayText,
    isDeleting,
    phraseIndex,
    phrases,
    reduce,
    typeSpeed,
    deleteSpeed,
    holdDuration,
    restartDelay,
  ]);

  // Cursor blink (skipped for reduced-motion).
  useEffect(() => {
    if (reduce || cursorBlinkMs === 0) return;
    const interval = setInterval(() => {
      setCursorVisible((v) => !v);
    }, cursorBlinkMs);
    return () => clearInterval(interval);
  }, [reduce, cursorBlinkMs]);

  return (
    <span className={className} aria-hidden="true">
      {displayText}
      <span
        className="inline-block translate-y-[0.05em] ml-[0.05em]"
        style={{
          opacity: cursorVisible ? 1 : 0,
          color: "#D89B3F",
          // Override parent gradient's transparent fill so the cursor is solid.
          WebkitTextFillColor: "#D89B3F",
          fontWeight: 300,
          // No transition — crisp on/off blink, no fading.
        }}
      >
        {cursorChar}
      </span>
    </span>
  );
}
