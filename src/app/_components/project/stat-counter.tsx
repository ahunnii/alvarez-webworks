"use client";

import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────
   StatCounter — the tiny client island behind <ResultsBand>.

   Renders   prefix + <number> + tail + suffix   where only the
   number counts up (from 0 → target, eased) the first time the
   element scrolls into view. prefix/tail/suffix are static so
   ornaments like "≤", "s", "%", "+" never animate.

   Mirrors count-up.tsx: SSR/no-JS/reduced-motion show the final
   value immediately (state initialises to the target and only
   resets to 0 inside the effect when motion is allowed).
   ───────────────────────────────────────────────────────── */

export function StatCounter({
  target,
  decimals,
  prefix = "",
  tail = "",
  suffix = "",
}: {
  target: number;
  decimals: number;
  prefix?: string;
  tail?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf: number | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const dur = 800;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(target * eased);
          if (t < 1) raf = requestAnimationFrame(step);
          else setDisplay(target);
        };
        setDisplay(0);
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target]);

  const shown = display.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref}>
      {prefix}
      {shown}
      {tail}
      {suffix}
    </span>
  );
}
