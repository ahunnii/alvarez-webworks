"use client";

import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────
   HeroScrollDriver — the fallback path for the scroll-blur
   mechanic, for browsers WITHOUT scroll-linked animations.

   Native path (Chrome/Edge, Safari TP): CSS drives .hero-blur-clone
   + .hero-scrim opacity off `animation-timeline: scroll(root)` (see
   globals.css). When that's supported this island does nothing.

   Fallback path (Firefox today, older engines): we flip the stage
   into [data-fallback] mode — which makes those layers read their
   opacity from `--hero-p` — and drive that variable from scrollY:
     p = clamp(scrollY / (0.6 * innerHeight), 0, 1)
   matching the native `animation-range: 0 60svh`. We only touch the
   DOM when the rounded value actually changes, inside one rAF.

   prefers-reduced-motion: never attach. The reduced-motion CSS block
   forces a static dimmed-but-unblurred state, and adding
   [data-fallback] here would let --hero-p override that — so we bail
   before touching the DOM at all.

   No-JS: the stage is NOT in [data-fallback] mode, so non-supporting
   browsers show opacity 0 (undimmed sharp scene) — content stays
   readable over the card regardless. Renders no layout (no CLS).
   ───────────────────────────────────────────────────────── */

export function HeroScrollDriver() {
  // zero-size anchor used only to locate the .hero-stage element
  const anchorRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    // Native scroll-linked animations available → CSS handles it.
    if (
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline: scroll()")
    ) {
      return;
    }
    // Respect reduced motion: static CSS state governs, do nothing.
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const stage =
      anchorRef.current
        ?.closest<HTMLElement>("[data-hero-root]")
        ?.querySelector<HTMLElement>(".hero-stage") ?? null;
    if (!stage) return;

    // Opt this stage into the JS-driven opacity mapping.
    stage.setAttribute("data-fallback", "");

    let raf: number | null = null;
    let queued = false;
    let last = -1; // last written --hero-p (hundredths), so we skip no-op writes

    const compute = () => {
      raf = null;
      queued = false;
      const denom = 0.6 * (window.innerHeight || 1);
      const p = Math.max(0, Math.min(1, window.scrollY / denom));
      const rounded = Math.round(p * 100);
      if (rounded !== last) {
        last = rounded;
        stage.style.setProperty("--hero-p", (rounded / 100).toFixed(2));
      }
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      raf = requestAnimationFrame(compute);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    compute(); // set initial state (handles a reload mid-page)

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
      stage.removeAttribute("data-fallback");
      stage.style.removeProperty("--hero-p");
    };
  }, []);

  return <span ref={anchorRef} aria-hidden="true" style={{ display: "none" }} />;
}

export default HeroScrollDriver;
