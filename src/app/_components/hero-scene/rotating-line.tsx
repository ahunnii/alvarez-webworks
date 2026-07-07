"use client";

import { useEffect, useRef, useState } from "react";

/* Rotating continuation line for the hero headline.

   Behaviour:
   - Cycles every 4.5s using the `fade-swap` keyframe.
   - Pauses while the document is hidden.
   - Under prefers-reduced-motion: no cycling, first line shown
     statically (matches globals.css which also kills fade-swap).
   - No-JS: SSR renders the first line (state starts at 0), so it
     shows statically — animation only starts after hydration.
   - Screen readers get ONE static sentence (visually hidden);
     the animated span is aria-hidden so AT never hears churn. */

const CYCLE_MS = 4500;

export interface RotatingLineProps {
  lines: readonly string[];
  /** the sentence the animated lines continue, for the AT-only copy */
  leadIn?: string;
  className?: string;
}

export function RotatingLine({ lines, leadIn, className }: RotatingLineProps) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (lines.length <= 1) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const start = () => {
      if (timerRef.current) return;
      timerRef.current = setInterval(() => {
        setIndex((i) => (i + 1) % lines.length);
      }, CYCLE_MS);
    };
    const stop = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [lines.length]);

  const current = lines[index] ?? lines[0] ?? "";

  return (
    <span className={className}>
      {/* AT-only: one calm static sentence */}
      <span className="sr-only">
        {leadIn ? `${leadIn} ` : ""}
        {lines[0]}
      </span>
      {/* visible, animated; re-mounts per index to re-trigger fade-swap */}
      <span
        key={index}
        aria-hidden="true"
        style={{ animation: "fade-swap 4.5s ease both" }}
      >
        {current}
      </span>
    </span>
  );
}

export default RotatingLine;
