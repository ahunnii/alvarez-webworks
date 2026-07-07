/* ─────────────────────────────────────────────────────────
   HeroScene — SERVER component. Near-text-free hero: a full-viewport
   LOOPING VIDEO is the whole show. Text is reduced to a small, quiet
   bottom-left block, and a single "scroll to explore" pill anchors
   the bottom center — no frosted card, no CTAs.

   Structure (two parts under one [data-hero-root] wrapper):

     1. .hero-stage — position:fixed, inset:0, z-index:-1 (the page's
        backdrop floor). Holds, front-to-back:
          · <video class="hero-video"> — the illustrated lofi loop
            (see /public/hero/hero-loop.mp4 + hero-poster.jpg): man in
            a beanie at a laptop with a puppy (right of center), a big
            rainy window with trees + string lights (left), a desk
            lamp (right), and the little desk radio DeskRadio maps a
            button onto (top-right shelf). autoPlay+muted+loop+
            playsInline so it runs with zero JS; HeroVideoControl
            (client island) adds the required pause affordance +
            reduced-motion + scroll-pause behaviour on top.
          · [data-hero-corner-scrim] — an aria-hidden radial-gradient
            div seated over the lower-left quadrant, giving the small
            bottom-left text block a legibility floor over the
            undimmed video at scroll 0 (see contrast note by the JSX
            below). Sits above the video (same z-index as before) but
            below <div class="hero-blur-clone">, so it fades out of
            relevance naturally as the blur clone + scrim take over on
            scroll.
          · <div class="hero-blur-clone"> — a poster-image clone of
            the same frame (object-cover, same responsive object-
            position as the video) that .hero-blur-clone blurs + dims
            and fades in on scroll. Using the STILL poster (not the
            video) here is deliberate: this layer is only ever shown
            heavily blurred, so a static image is visually
            indistinguishable from a blurred video frame while costing
            nothing to decode/composite every frame.
          · <div class="hero-scrim" /> — dark gradient that fades in
            on scroll, sitting the following page "in front of" a
            receding backdrop.
        `.grain` lives on the stage. Everything here is presentational
        / aria-hidden except the one focusable pause/play control
        HeroVideoControl renders.

     2. <section class="hero-viewport"> — NORMAL flow, one viewport
        tall (100svh, min 560px). Holds only:
          · the bottom-left text block (kicker + the page's sole h1,
            both small/quiet — no sub paragraph, no buttons), pinned
            to the same max-w-6xl gutter the old card used.
          · a centered "Scroll to explore" pill at the bottom, a real
            <a href="#intro"> so it degrades under no-JS (see gap note
            below — #intro doesn't exist yet on the homepage).
        This is the labelled landmark.

   Two tiny islands mount inside the section:
     · <HeroVideoControl /> — WCAG 2.2.2 pause/play toggle (bottom
       right), prefers-reduced-motion handling, and scroll-past pause.
       Controls the <video> element directly via a data attribute; no
       parallax/pointer JS remains (the video IS the motion now).
     · <HeroScrollDriver /> — fallback that drives the scroll-blur via
       --hero-p where scroll-linked CSS animations aren't supported;
       no-op on the native path and under reduced motion. Unchanged.

   ── HERO_FOCUS (responsive focal point) ───────────────────────
   The video is framed with the character right-of-center (~66% x in
   the 1920×1072 source). At narrow widths `object-cover` on a 16:9-ish
   video inside a taller/narrower viewport crops in from the sides, so
   centering the crop (50%) would push the character further off-
   frame; below 768px we bias the crop to keep him in view (66%), and
   at/above 768px we use a centered crop (50%) since there's enough
   width to show the whole room. HERO_FOCUS is the single shared
   source for this split — desk-radio.tsx's slice-mapping math imports
   it directly so the button tracks whichever crop is active. The
   media query is implemented via the scoped <style> below (not
   Tailwind) because Tailwind has no arbitrary-variant for
   `object-position` at a custom breakpoint tied to a shared JS
   constant.

   Preserved exactly vs. the previous (SVG-scene) version:
     · reduced-motion behaviour (video pauses at the poster frame,
       scrim stays a static dimmed floor; "Scroll to explore" pill's
       chevron reuses .hero-scroll-cue-chevron so the existing
       reduced-motion kill still applies)
     · zero-CLS explicit heights (viewport height in %, video is
       absolute/fixed so it never participates in layout)

   REMOVED vs. the previous version (now dead with the SVG scene
   gone): the layered SVG imports, the PARALLAX factor table, the
   rain portal div + RainCanvas, the steam/screen-glow scoped
   animations, and the <HeroInteractive/> mount. scene-art.tsx AND
   ambient-backdrop.tsx were both later deleted (2026-07 PageStage
   unification) once every subpage moved off AmbientBackdrop onto the
   shared <PageStage> (src/app/_components/page-stage.tsx) — grep
   confirmed nothing else imported scene-art.tsx's exports at that
   point. hero-interactive.tsx and rain-canvas.tsx WERE deleted
   earlier — grep confirmed nothing else in the repo imports either
   (they were only ever imported from hero-scene.tsx / from each
   other).

   KNOWN GAP — the "Scroll to explore" pill points at "#intro", but
   src/app/page.tsx's first post-hero section has no id="intro" yet
   (only aria-label="Introduction"). Needs wiring there for the anchor
   (and smooth-scroll) to land anywhere.
   ───────────────────────────────────────────────────────── */
import { HERO } from "~/content";
import { DeskRadio } from "./desk-radio";
import { HeroScrollDriver } from "./hero-scroll-driver";
import { HeroVideoControl } from "./hero-video-control";

/* Shared responsive focal point for the hero video's object-position.
   x is a % along the video's width; y is fixed at 50% (the framing
   has no vertical crop concern — the scene fills the full height).
   desk-radio.tsx imports this same constant so its slice-mapping math
   (crop origin, not just CSS) always agrees with whichever value is
   actually painting the frame. Keep the 768px breakpoint here in sync
   with the one in the <style> below AND with desk-radio.tsx's media
   query if either ever changes. */
export const HERO_FOCUS = { desktopX: 50, mobileX: 66, breakpoint: 768 } as const;

export function HeroScene() {
  return (
    <div data-hero-root>
      {/* ── fixed backdrop stage (z-index -1) ── */}
      <div className="hero-stage grain" aria-hidden="true">
        {/* responsive object-position: centered at/above the shared
            breakpoint, biased toward the character below it. Scoped
            here (not Tailwind) so both the video and its blur-clone
            poster <img> read the exact same HERO_FOCUS constant. */}
        <style>{`
          .hero-video,
          .hero-blur-clone img {
            object-position: ${HERO_FOCUS.mobileX}% 50%;
          }
          @media (min-width: ${HERO_FOCUS.breakpoint}px) {
            .hero-video,
            .hero-blur-clone img {
              object-position: ${HERO_FOCUS.desktopX}% 50%;
            }
          }
        `}</style>

        {/* full-bleed looping video scene. Native autoplay+muted+loop+
            playsInline means this plays with zero JS; no-JS/JS-disabled
            users simply get the always-on native loop (no pause control
            is available to them — the accepted no-JS tradeoff, since a
            pause button requires a client island). data-hero-video-el is
            the hook HeroVideoControl uses to find this element (avoids a
            brittle tag-based querySelector if a second <video> is ever
            added to the page). */}
        <video
          data-hero-video-el
          className="hero-video absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero/hero-poster.jpg"
          aria-hidden="true"
          disableRemotePlayback
        >
          <source src="/hero/hero-loop.mp4" type="video/mp4" />
        </video>

        {/* bottom-left corner scrim: gives the small quiet text block a
            legibility floor over the undimmed video at scroll 0, without
            a frosted card. Same z-index the rain box used to occupy
            (sits above the video) but still below .hero-blur-clone
            (z-index 2), so it recedes naturally once the blur clone/
            scrim fade in on scroll — see contrast note in the JSX
            below. */}
        <div
          data-hero-corner-scrim
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            zIndex: 1,
            background:
              "radial-gradient(120% 120% at 0% 100%, rgba(18,17,26,0.82) 0%, rgba(18,17,26,0.45) 40%, transparent 68%)",
          }}
        />

        {/* blurred/dimmed clone of the scene — fades in on scroll via
            .hero-blur-clone (native scroll-linked or --hero-p fallback).
            A static poster <img> stands in for the video here: this
            layer only ever renders heavily blurred (28px) + dimmed, so
            a still frame is indistinguishable from a blurred live frame
            and avoids decoding/compositing a second video every frame.
            object-cover + the same responsive object-position as the
            video (via the shared .hero-blur-clone img selector above)
            keeps the crop identical between the two layers. */}
        <div className="hero-blur-clone" aria-hidden="true">
          <img
            src="/hero/hero-poster.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* dark scrim — fades in on scroll, seating the page over a
            receding backdrop */}
        <div className="hero-scrim" />
      </div>

      {/* ── normal-flow viewport: the labelled landmark, one screen
             tall, holding the small bottom-left text block + the
             "Scroll to explore" pill over the undimmed video at
             scroll 0 ── */}
      <section
        aria-label="Andrew at his desk, working late at a rainy window"
        className="hero-viewport"
      >
        {/* quiet bottom-left text block: mono kicker + the page's sole
            h1, both small — no sub paragraph, no buttons. Sits over the
            video at scroll 0; legibility comes from the corner scrim in
            the fixed stage above, not a card.

            Contrast check (fg #f0ede6 on the corner scrim over the
            video): the video's lower-left is the rainy window's dark
            plants/books band and the near-black wall sliver left of the
            frame — both sit in the same very-dark range the old SVG's
            RoomLayer wall fill (~#221c2e, relative luminance ≈0.0137)
            occupied, since the illustration style and palette are
            identical. Worst realistic case here is dark foliage silhouette
            against the window glass, comparably dark. With the gradient's
            0.82 corner stop (rgba(18,17,26,0.82)) over that pixel, the
            composite is ≈`#15131e` (L≈0.0072) — fg clears that at
            ≈15.7:1. Even the absurdly conservative case of compositing
            the same 0.82 stop over the single brightest pixel anywhere in
            the frame (the desk lamp's bulb glint / string lights, nowhere
            near this corner) still composites to ≈`#3d393b` (L≈0.042) —
            fg still clears 9.7:1. Both comfortably clear the 4.5:1 floor
            at any size these lines render at. (Verified against
            /public/hero/hero-poster.jpg's actual lower-left corner, which
            is dark trees/glass — consistent with this estimate.) */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-end">
          {/* Extra bottom clearance (pb-24 vs the old pb-10) so this
             block never collides with the "Scroll to explore" pill,
             which is independently `position: absolute; bottom: 1.5rem`
             in globals.css (~4.5rem tall including its own padding) and
             unaware of this block's height. Reduced back to md:pb-16
             once the pill sits well clear at wider widths. */}
          <div className="mx-auto w-full max-w-6xl px-5 pb-24 md:px-8 md:pb-16">
            <div className="pointer-events-auto">
              <p className="font-mono text-[0.72rem] tracking-wide text-body uppercase">
                {HERO.kicker}
              </p>
              {/* max-w in `ch` must sit on the h1 itself, not a wrapping
                 div — `ch` resolves against ITS OWN element's font-size,
                 and the wrapper here inherits the body sans font (~17px)
                 while the h1 renders at 20–54px of Baloo 2. Putting the
                 cap on the wrapper measured 18ch against the *wrong*
                 (smaller, different-typeface) font, so at md's 54px h1
                 size the box was only ~193px wide — a 5-line wrap. On
                 the h1 itself, 18ch scales with its own font-size at
                 every breakpoint and reliably holds 2 lines. */}
              <h1 className="mt-2 max-w-[18ch] font-display text-xl leading-tight font-semibold text-fg sm:text-2xl md:text-4xl">
                {HERO.headline}
              </h1>
            </div>
          </div>
        </div>

        {/* "Scroll to explore" pill, bottom center — real <a> so it
            degrades under no-JS (points at the first post-hero
            section's id; see KNOWN GAP in the file header comment —
            src/app/page.tsx's intro section doesn't have id="intro"
            yet). Chevron reuses .hero-scroll-cue-chevron so the
            existing reduced-motion kill list still silences its bob. */}
        <div className="hero-scroll-cue">
          <a href="#intro" className="pill-btn pointer-events-auto">
            Scroll to explore
            <svg
              className="hero-scroll-cue-chevron"
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </a>
        </div>

        {/* tiny client islands: video pause/reduced-motion/scroll-pause
            control, and the scroll-blur fallback driver. Both render no
            layout beyond HeroVideoControl's own small pill; absent
            under no-JS. */}
        <HeroVideoControl />
        <HeroScrollDriver />
        {/* desk-radio remote control for the global lofi player — see
            desk-radio.tsx for the positioning + event-bridge contract.
            Mounted here (inside hero-viewport, not the fixed stage) so
            it scrolls away with the hero in normal flow. */}
        <DeskRadio />
      </section>
    </div>
  );
}

export default HeroScene;
