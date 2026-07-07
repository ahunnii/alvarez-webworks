"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────
   HeroVideoControl — the ONLY client JS the hero video needs.
   Replaces HeroInteractive's role now that the hero scene is a
   <video> rather than a parallax SVG + rain canvas.

   Finds the video via [data-hero-video-el] inside [data-hero-root]
   (see hero-scene.tsx) and:

     1. WCAG 2.2.2 (Pause, Stop, Hide) — the video autoplays and loops
        indefinitely with a ~5s cycle, i.e. "moving content" that
        starts automatically and lasts >5s, so a visible mechanism to
        pause it is required. Renders a small pill, bottom-RIGHT of
        the hero viewport, mirroring the "Scroll to explore" pill's
        `.pill-btn` styling but with a `.chip-on-image`-style opaque
        dark backdrop (rgba(22,21,31,0.8), same fill globals.css
        already uses for legibility over live artwork) so the label is
        readable over any frame of the video, not just dark ones.
        aria-pressed reflects play state; aria-label is static (does
        NOT toggle between "pause"/"play" wording) so screen-reader
        users get a stable landmark name — the visible label + icon
        swap instead.

     2. prefers-reduced-motion — checked on mount and on media-query
        change. When reduced, the video is paused and seeked to 0
        (the poster-equivalent first frame) so the hero reads exactly
        like the poster image; the toggle reflects the paused state,
        and the user can still explicitly press Play to opt in (per
        WCAG's intent — reduced-motion is a default, not a lockout).
        SSR/the raw HTML keeps the `autoPlay` attribute (so no-JS and
        pre-hydration users get the native loop); this effect runs in
        a useEffect (after first paint), so there is a brief window
        where a reduced-motion user could see the video start before
        this pauses it. That's an accepted tradeoff of doing the
        autoplay natively for zero-JS/no-JS support — the alternative
        (server-side UA sniffing of the media query) isn't reliable,
        and dropping the `autoPlay` attribute entirely would mean
        motion-ok users see a static poster until JS runs. An
        `onLoadedData` re-check guards the case where the reduced-
        motion effect races the video element's own creation.

     3. Perf — pauses the video once scrolled roughly a full viewport
        past the hero (scrollY > innerHeight), matching the previous
        HeroInteractive "past" gate, resuming on scroll back — but
        NEVER auto-resumes if the pause is for a reason the user (or
        their OS settings) controls: an explicit manual pause, or an
        active reduced-motion preference. `pauseReasonRef` tracks
        which reason(s) are active; the video only plays when none are.

   No-JS: the <video> autoplays/loops from its own HTML attributes
   with no pause control at all — accepted tradeoff, since the pause
   affordance is inherently a JS feature (WCAG 2.2.2 is satisfied for
   JS users; no-JS users get the same "no control over decorative
   background media" experience the rest of the web ships).
   ───────────────────────────────────────────────────────── */

/* fraction of a viewport scrolled past which the hero is "gone" —
   matches HeroInteractive's old PAST_FACTOR-ish gate closely enough
   (this one uses a flat 1.0 * innerHeight, since there's no parallax
   easing to protect against a hard cut anymore). */
const PAST_THRESHOLD = 1;

type PauseReason = "user" | "reduced-motion";

export function HeroVideoControl() {
  // Root of THIS component's own output, used only to locate the
  // hero video via .closest("[data-hero-root]"). Deliberately placed
  // on a wrapper that renders unconditionally on every render (see the
  // JSX below) — an earlier version put this ref on a span that only
  // rendered once `mounted` was true, which meant the ref could never
  // attach on the very first render (mounted starts false, so that
  // branch returned null and the span never existed for the ref to
  // find), leaving videoRef.current permanently null and the toggle
  // silently inert. Keeping this wrapper's render unconditional avoids
  // that chicken-and-egg gap.
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Which reasons are currently holding the video paused. Scroll-past
  // is intentionally NOT tracked here — it's transient/automatic and
  // should always yield to returning scroll position, unlike the
  // other two which are sticky until the user (or OS) changes them.
  const pauseReasons = useRef<Set<PauseReason>>(new Set());
  const scrolledPast = useRef(false);

  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(true);

  // resolve the video element once. wrapperRef is guaranteed attached
  // by this point because the wrapper below renders unconditionally
  // (see the comment on wrapperRef's declaration above).
  useEffect(() => {
    const root = wrapperRef.current?.closest<HTMLElement>("[data-hero-root]");
    const video =
      root?.querySelector<HTMLVideoElement>("[data-hero-video-el]") ?? null;
    videoRef.current = video;
    if (video) {
      /* React never serializes the `muted` attribute into SSR HTML (it
         only sets the DOM property during hydration — long-standing React
         behavior). Mobile Safari inspects the ATTRIBUTE when deciding
         whether an autoplaying video is allowed, so pre-hydration iOS
         sees autoplay-without-muted and refuses to start — "the video
         doesn't play at all on mobile". Re-assert both the property and
         (via defaultMuted) the attribute BEFORE any play() call below;
         the mount-time applyState() kick then succeeds as a muted
         programmatic play, which iOS permits without a user gesture. */
      video.defaultMuted = true;
      video.muted = true;
    }
    setMounted(true);
  }, []);

  const applyState = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const shouldPause = pauseReasons.current.size > 0 || scrolledPast.current;
    if (shouldPause) {
      if (!video.paused) video.pause();
      // Read back rather than assuming: covers the case where the
      // video was ALREADY paused before this call (e.g. the browser's
      // autoplay policy silently withheld autoplay) — calling
      // .pause() again is a no-op that fires no `pause` event, so the
      // `play`/`pause` listeners below would never correct a stale
      // "playing" toggle. Setting state directly here makes this path
      // self-correcting instead of depending entirely on events.
      setPlaying(false);
    } else {
      if (video.paused) {
        void video
          .play()
          .then(() => setPlaying(true))
          .catch(() => {
            /* autoplay/play() rejected by the browser (e.g. no user
               gesture yet on some engines) — reflect that the video
               is in fact still paused instead of leaving the toggle
               claiming "Pause" over a paused video. */
            setPlaying(false);
          });
      } else {
        setPlaying(true);
      }
    }
  }, []);

  // reduced-motion: pause at the first frame on mount + on change
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncReducedMotion = (reduced: boolean) => {
      if (reduced) {
        pauseReasons.current.add("reduced-motion");
        video.pause();
        video.currentTime = 0;
      } else {
        pauseReasons.current.delete("reduced-motion");
      }
      applyState();
    };

    syncReducedMotion(mq.matches);
    // guard: if the video wasn't ready yet when the effect first ran,
    // re-apply once its first frame is actually loaded.
    const onLoadedData = () => syncReducedMotion(mq.matches);
    video.addEventListener("loadeddata", onLoadedData);

    const onChange = (e: MediaQueryListEvent) => syncReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    return () => {
      mq.removeEventListener("change", onChange);
      video.removeEventListener("loadeddata", onLoadedData);
    };
  }, [mounted, applyState]);

  // scroll-past pause/resume, rAF-throttled passive listener
  useEffect(() => {
    if (!videoRef.current) return;

    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scrolledPast.current =
          window.scrollY > PAST_THRESHOLD * (window.innerHeight || 1);
        applyState();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mounted, applyState]);

  // Belt-and-braces sync: catches state changes applyState() didn't
  // cause directly (devtools, media-session "pause" from the OS/
  // lock-screen widget on some engines, a second script on the page,
  // etc). applyState() itself now also sets `playing` synchronously
  // after each play()/pause() call (see above) so the toggle stays
  // correct even when the DOM call is a no-op — e.g. the browser's
  // autoplay policy silently withheld the initial autoplay, so the
  // element was ALREADY paused before any of our code ran, and a
  // redundant .pause() fires no `pause` event for these listeners to
  // catch.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    setPlaying(!video.paused);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, [mounted]);

  const handleToggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (pauseReasons.current.has("user")) {
      pauseReasons.current.delete("user");
      // an explicit Play press also counts as opting back in from a
      // reduced-motion pause, per WCAG 2.2.2's intent that the pause
      // default must stay user-overridable.
      pauseReasons.current.delete("reduced-motion");
    } else {
      pauseReasons.current.add("user");
    }
    applyState();
  }, [applyState]);

  // The wrapper itself renders unconditionally (see the wrapperRef
  // comment above) so its ref can attach on the very first render; only
  // the button inside is gated on `mounted`, so no-JS/pre-hydration
  // markup never includes a control it can't wire up, but the ref
  // resolution isn't starved by that same gate.
  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-end px-5 md:px-8"
    >
      {mounted && (
        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={playing}
          aria-label="Pause background animation"
          className="pill-btn hero-video-toggle pointer-events-auto"
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
          {playing ? "Pause" : "Play"}
        </button>
      )}
      {/* Opaque dark backdrop fill so the pill reads clearly over any
          frame of the video (light window/sky pixels included), not
          just the darker desk-side of the frame. Same fill globals.css
          already uses for .chip-on-image (rgba(22,21,31,0.8)) — kept
          scoped here rather than reusing .chip-on-image's class name
          since this is a .pill-btn (different padding/shape), just
          borrowing the same proven scrim value. .pill-btn's own fg
          (#f0ede6, --fg) over this fill is the same composite
          .chip-on-image already relies on for AA, and focus-visible
          continues to use .pill-btn's existing accent-color swap, so
          both contrast and focus indication are inherited, not
          reinvented. */}
      <style>{`
        .hero-video-toggle {
          background: rgba(22, 21, 31, 0.8);
        }
      `}</style>
    </div>
  );
}

function PauseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7 4.5v15l13-7.5Z" />
    </svg>
  );
}

export default HeroVideoControl;
