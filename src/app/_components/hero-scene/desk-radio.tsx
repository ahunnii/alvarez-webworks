"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { HERO_FOCUS } from "./hero-scene";

/* ─────────────────────────────────────────────────────────
   DeskRadio — an accessible REMOTE CONTROL for the existing global
   lofi player (see ../lofi-player.tsx), disguised as the little desk
   radio drawn into the hero VIDEO's artwork (a small radio on the
   shelf, top-right of frame).

   This is NOT a second audio source. It never creates an
   HTMLAudioElement. It only:
     - dispatches "aw:lofi-toggle" on click (the player's bridge in
       lofi-player.tsx runs the exact same code path as its own
       play/pause button)
     - listens for "aw:lofi-state" to keep aria-pressed / the little
       equalizer glyph in sync with the ACTUAL playing state, which
       may change from the global player's own UI, media-session keys,
       another tab's pagehide, etc.

   ── positioning: object-cover slice math against the VIDEO box ──
   The hero video (hero-scene.tsx) is drawn `object-fit: cover` inside
   a `.hero-video` that is `position: absolute; inset: 0` within
   `.hero-stage` (`position: fixed; inset: 0`) — i.e. it always exactly
   covers the viewport. `object-cover` scales the VIDEO_BOX (the source
   file's pixel dimensions — see the constant below) up uniformly by
   `max(vw / videoW, vh / videoH)` and crops the overflow according to
   `object-position` — so a naive `%`-based placement of the button
   would drift both with viewport aspect ratio AND with which
   object-position is active. We replicate that exact scale/crop math
   in JS instead, INCLUDING the responsive object-position swap.

   The crop origin (top-left of the visible viewport within the scaled
   video) shifts by the object-position percentage on each axis:
     originX = (renderedW - vw) * (posX / 100)
     originY = (renderedH - vh) * (posY / 100)
   (equivalently `(vw - renderedW) * (posX/100)` as the negative-space
   offset — same value, see computeRadioRect below). posX is
   HERO_FOCUS.mobileX below HERO_FOCUS.breakpoint, else
   HERO_FOCUS.desktopX (imported from hero-scene.tsx so this can never
   drift out of sync with the CSS actually painting the frame). posY
   is fixed at 50 (vertical framing never changes).

   A button position in video-pixel space (RADIO_BOX below, in the
   VIDEO_BOX basis) then maps to viewport px as:
     left = RADIO_BOX.x * scale + originX
     top  = RADIO_BOX.y * scale + originY
   ...then clamped fully inside [0, viewport - buttonSize] on each
   axis. RADIO_BOX sits near the video's right edge, so at squarish/
   narrow viewports object-cover's crop can push most of the raw
   position past the viewport edge; unclamped, an absolutely-
   positioned button out there would force a page-wide horizontal
   scrollbar (verified at 800×600 — the raw left lands at ~886px, past
   an 800px viewport). Clamping trades a small amount of positional
   accuracy at those extreme aspect ratios for never breaking page
   layout; at 1440×900 and other reasonable widths the clamp never
   engages and the button sits exactly on the drawn radio.

   ── mounting: absolute-in-flow, not fixed ────────────────
   Two ways to keep the button glued to the art while still letting it
   "scroll away" with the hero were considered:
     (a) render at `position: fixed` (matching the stage) and
         hide/disable it once the user has scrolled past the hero
         (mirroring the old HeroInteractive scroll-past gate), or
     (b) mount it `position: absolute` *inside* `<section
         class="hero-viewport">`, which is normal flow, exactly one
         viewport tall, and sits flush at the top of the page.

   (b) is what's implemented here — it's the cleaner option: the
   hero-viewport section is already sized/positioned to exactly match
   the fixed stage's viewport-covering box for as long as the hero is
   on screen (that's the whole point of it being "one viewport tall,
   pinned at the top"), so computing the slice mapping against
   `window.innerWidth/innerHeight` and placing the button
   `position: absolute` at the resulting px offsets *within that
   section* lands it in the same spot `position: fixed` would have —
   but for free, it scrolls out with the section's own normal-flow
   height once the user scrolls past the hero, with no extra
   scroll-listener/gating code needed to hide it.

   Recomputed on resize (rAF-throttled). Hidden below 640px viewport
   width — the radio is too small to hit reliably on phones, and the
   global cassette player already covers mobile.

   ── no-JS / SSR ───────────────────────────────────────────
   Server output is empty (`mounted` starts false and the component
   returns null before the first effect runs) — the global player
   remains the only control. Zero CLS: this island never occupies
   layout space its parent didn't already reserve (it's `position:
   absolute`, out of flow).
   ───────────────────────────────────────────────────────── */

const MIN_WIDTH = 640;

/* Source video pixel dimensions (see /public/hero/hero-loop.mp4). */
const VIDEO_BOX = { width: 1280, height: 720 } as const;

/* Radio bounding box in VIDEO pixel coordinates (1280×720 basis) —
   small radio on the shelf, top-right of frame. Measured from the
   current footage; unlike the old RADIO_REGION this is fixed art
   (baked into the footage), not something this codebase draws.
   Re-measure if the hero video asset is swapped. */
const RADIO_BOX = { x: 1085, y: 150, width: 160, height: 125 } as const;

type Rect = { left: number; top: number; width: number; height: number };

function computeRadioRect(vw: number, vh: number): Rect {
  const scale = Math.max(vw / VIDEO_BOX.width, vh / VIDEO_BOX.height);
  const renderedW = VIDEO_BOX.width * scale;
  const renderedH = VIDEO_BOX.height * scale;

  // Same responsive breakpoint the video/blur-clone <style> in
  // hero-scene.tsx uses, driven by the same HERO_FOCUS constant.
  const posX = vw < HERO_FOCUS.breakpoint ? HERO_FOCUS.mobileX : HERO_FOCUS.desktopX;
  const posY = 50;

  // object-position shifts the crop: at posX/posY 0% the left/top edge
  // of the scaled media aligns with the viewport's left/top edge; at
  // 100% the right/bottom edges align. The visible viewport's origin
  // within the scaled media is therefore the overflow (negative when
  // cropped) weighted by the position fraction.
  const offsetX = (vw - renderedW) * (posX / 100);
  const offsetY = (vh - renderedH) * (posY / 100);

  const width = RADIO_BOX.width * scale;
  const height = RADIO_BOX.height * scale;
  const rawLeft = offsetX + RADIO_BOX.x * scale;
  const rawTop = offsetY + RADIO_BOX.y * scale;

  // Clamp fully on-screen: RADIO_BOX sits near the video's right edge
  // (x 1650..1830 of 1920), so at squarish/narrow viewports (e.g.
  // ~800x600) object-cover's crop can push most or all of the button
  // past the right edge of the viewport — harmless to the video itself
  // (it's just cropped framing) but an absolutely-positioned button
  // left at that raw offset would extend past `100vw` and force a
  // horizontal scrollbar on the whole page, which nothing else on this
  // site has. Clamping keeps the button fully reachable/visible (as
  // close as possible to its true position) instead of contributing
  // page-level overflow; it only engages at aspect ratios extreme
  // enough to crop the radio near-fully out of frame regardless.
  const left = Math.min(Math.max(rawLeft, 0), Math.max(vw - width, 0));
  const top = Math.min(Math.max(rawTop, 0), Math.max(vh - height, 0));

  return { left, top, width, height };
}

export function DeskRadio() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false); // ≥640px gate
  const [rect, setRect] = useState<Rect | null>(null);
  const [playing, setPlaying] = useState(false);

  const rafRef = useRef<number | null>(null);

  const recompute = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setVisible(vw >= MIN_WIDTH);
    setRect(computeRadioRect(vw, vh));
  }, []);

  useEffect(() => {
    setMounted(true);
    recompute();

    let queued = false;
    const onResize = () => {
      if (queued) return;
      queued = true;
      rafRef.current = requestAnimationFrame(() => {
        queued = false;
        recompute();
      });
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [recompute]);

  // Sync with the global player's actual state — single source of
  // truth lives there, this is only a mirror.
  useEffect(() => {
    function handleState(e: Event) {
      const detail = (e as CustomEvent<{ playing: boolean }>).detail;
      if (detail && typeof detail.playing === "boolean") {
        setPlaying(detail.playing);
      }
    }
    window.addEventListener("aw:lofi-state", handleState);
    return () => window.removeEventListener("aw:lofi-state", handleState);
  }, []);

  const handleClick = useCallback(() => {
    window.dispatchEvent(new CustomEvent("aw:lofi-toggle"));
  }, []);

  if (!mounted || !visible || !rect) return null;

  return (
    <div
      className="pointer-events-none absolute z-10"
      style={{
        left: `${rect.left}px`,
        top: `${rect.top}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
      }}
    >
      {/* discovery affordance: a small mono "♪" chip floating just
          above the radio bounds, pulse-free so it never becomes a
          persistent-motion nag */}
      <span
        aria-hidden="true"
        className="chip chip-on-image pointer-events-none absolute left-1/2 -translate-x-1/2"
        style={{ bottom: "100%", marginBottom: "6px", whiteSpace: "nowrap" }}
      >
        ♪ radio
      </span>

      <button
        type="button"
        onClick={handleClick}
        aria-label="Play lo-fi radio"
        aria-pressed={playing}
        className="pointer-events-auto absolute inset-0 flex items-center justify-center rounded-lg bg-transparent"
      >
        {playing ? <RadioEqualizerBars /> : null}
      </button>
    </div>
  );
}

/* Three tiny equalizer bars shown only while playing, mirroring the
   global player's own EqualizerBars but scoped locally here (no
   shared global keyframe exists yet — see globals.css — so this
   follows the same component-scoped <style> pattern already used by
   lofi-player.tsx's EqualizerBars rather than introducing one).
   Under prefers-reduced-motion the bars render static, at varied
   heights, instead of animating. */
function RadioEqualizerBars() {
  return (
    <span
      className="radio-eq flex h-3 items-end gap-[2px]"
      aria-hidden="true"
    >
      <span className="radio-eq-bar w-[2px] bg-accent" />
      <span className="radio-eq-bar w-[2px] bg-accent" />
      <span className="radio-eq-bar w-[2px] bg-accent" />
      <style>{`
        .radio-eq-bar { animation: radio-eq-bounce 0.9s ease-in-out infinite; }
        .radio-eq-bar:nth-child(1) { height: 40%; animation-delay: 0ms; }
        .radio-eq-bar:nth-child(2) { height: 100%; animation-delay: 150ms; }
        .radio-eq-bar:nth-child(3) { height: 65%; animation-delay: 300ms; }
        @keyframes radio-eq-bounce {
          0%, 100% { transform: scaleY(0.4); }
          50% { transform: scaleY(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .radio-eq-bar {
            animation: none;
          }
          .radio-eq-bar:nth-child(1) { height: 40%; }
          .radio-eq-bar:nth-child(2) { height: 100%; }
          .radio-eq-bar:nth-child(3) { height: 65%; }
        }
      `}</style>
    </span>
  );
}

export default DeskRadio;
