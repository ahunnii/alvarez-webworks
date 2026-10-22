/* ─────────────────────────────────────────────────────────
   PageStage — SERVER component. The shared fixed backdrop for every
   subpage (services, services/[slug], pricing, work, about, contact).
   Same scroll-blur mechanic as the homepage hero and /work/[slug]'s
   ProjectStage (.hero-stage / .hero-blur-clone / .hero-scrim /
   .over-scene — see globals.css): sharp art at scroll 0, blurring/
   dimming as the reader scrolls past.

   TWO MODES, chosen by whether an `image` prop is passed:
     · gradient mode (no `image`) — the original art-directed StageArt
       gradient recipe. Unchanged. ProjectStage still consumes this
       mode directly (imports StageArt from here).
     · image mode (`image={{ src, alt? }}`) — the sharp layer becomes
       a full-bleed <img>, and .hero-blur-clone wraps the SAME <img>
       instead of a second StageArt (mirroring hero-scene.tsx's poster
       approach: one real photo asset gets reused sharp-and-blurred
       rather than rendering two independent things). Image mode also
       gets a bottom-anchored legibility band (PageBottomBand) sized
       to match PAGE_HERO_BAND_SVH — see its contrast comment for why.

   This is the ONE implementation of the gradient-art recipe —
   ProjectStage (src/app/_components/project/project-stage.tsx)
   imports `StageArt` from here instead of keeping its own copy.
   ProjectStage never renders images, so it is untouched by any of
   the image-mode additions below.

   Structure (image mode):
     <div class="hero-stage grain">  -- fixed, z:-1
       · sharp art layer — full-bleed <img>, object-cover, plain
         <img> not next/image (see PageImage below for why)
       · bottom-anchored legibility band (PageBottomBand — sized to
         PAGE_HERO_BAND_SVH so its solid zone lands under PageHero's
         bottom-left text, see its contrast comment)
       · bottom-left corner legibility radial — unchanged, same
         pattern as gradient mode / hero-scene.tsx / project-stage.tsx
       · <div class="hero-blur-clone"> wrapping the SAME <img> src
       · <div class="hero-scrim" />
     <HeroScrollDriver />  -- client island, no-op on the native
       scroll-linked-animation path

   2026-07 "showcase the art" rework: subpage headers used to sit
   top-left (pt-32/pt-40) immediately below scroll 0, covered almost
   immediately by content — the artwork barely had room to read before
   the header (and the old GradientTopBand/ImageTopBand protecting it)
   dimmed the top of the frame anyway. Headers now render via <PageHero>
   below, pinned bottom-left of a tall ~56svh art-showcase band
   (homepage hero-scene.tsx's composition), and the top-band gradients
   are GONE in image mode (they would just dim the art the user now
   has room to see, with nothing left up there to protect — the header
   isn't there anymore). Gradient mode keeps GradientTopBand as-is:
   ProjectStage (the only remaining gradient-mode consumer) still
   anchors its header top-left and still needs it.

   No flow section here — unlike ProjectStage, subpages keep their
   own `<section>`/headers in normal flow; this component only ever
   renders the fixed backdrop. Subpages compose <PageStage> (backdrop)
   with <PageHero> (the flow band + bottom-left text) — see PageHero
   below. */
import type { ReactNode } from "react";

import { HeroScrollDriver } from "./hero-scene/hero-scroll-driver";

export type StageMotif = "grid" | "dots" | "rays";

export type StageImage = { src: string; alt?: string };

/* ── shared band-height constant ──────────────────────────────────
   Single source of truth for how tall the art-showcase band is, read
   by BOTH the flow section (PageHero, via inline style — Tailwind has
   no arbitrary-value hook that can share a JS constant) and the fixed
   backdrop's PageBottomBand (so the darkening zone lands exactly
   where PageHero's text sits, not above or below it by convention
   alone). svh (small viewport height) matches .hero-viewport's unit
   choice — stable across mobile browser chrome show/hide, unlike vh.
   56 chosen per the brief: tall enough that the artwork gets real
   room to read before the blur ramp (animation-range: 0 60svh, see
   globals.css) takes over, short enough that content is reachable
   without excessive scrolling. min height in px is a floor for very
   short viewports (landscape phones etc.) so the band never collapses
   thinner than the text block itself needs. */
export const PAGE_HERO_BAND_SVH = 56;
export const PAGE_HERO_BAND_MIN_PX = 420;

/* ── responsive focal point for image mode ───────────────────────
   All six seasonal illustrations share the homepage hero video's
   exact composition (same character/room, generated at the same
   1920×1072 framing): the character sits right-of-center, roughly
   60-70% along the width, desk/laptop on the right, window on the
   left. Verified by inspecting thumbnails of all six illustrations
   — every one matches this layout. Below 768px, object-cover on a
   ~16:9-ish image inside a taller/narrower viewport crops in from
   the sides; centering (50%) would push the character further out
   of frame, so — exactly like hero-scene.tsx's HERO_FOCUS — bias the
   crop to 66% below 768px and use a centered 50% at/above it. Kept
   as a separate constant (not importing HERO_FOCUS from hero-scene)
   because PageStage is a lower-level shared component and shouldn't
   depend on the hero's module; the values are intentionally kept in
   sync by convention (both are "the same room"). */
const IMAGE_FOCUS = { desktopX: 50, mobileX: 66, breakpoint: 768 } as const;

/* ── shared art recipe ────────────────────────────────────────
   Two-stop gradient duo (`art`) rendered as a base diagonal wash +
   two off-center soft radial highlights (so it never reads as a flat
   two-stop swatch) + a faint geometric motif on top, for a "built"
   rather than default-gradient quality. Kept deliberately dusky —
   the highlights sit at modest alpha and the motif lines are
   near-invisible — so the art reads as atmosphere, not a bright
   poster, even at scroll 0 before any scrim applies. */
export function StageArt({
  art,
  motif = "grid",
}: {
  art: readonly [string, string];
  motif?: StageMotif;
}) {
  const [c1, c2] = art;

  const motifLayers: Record<StageMotif, string[]> = {
    // hairline grid — two crossing hatches (used by project-stage's
    // original recipe)
    grid: [
      "repeating-linear-gradient(115deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 1px, transparent 1px, transparent 64px)",
      "repeating-linear-gradient(25deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 64px)",
    ],
    // widely-spaced dot lattice — softer, less architectural than the grid
    dots: [
      "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
    ],
    // faint diagonal rays fanning from one corner
    rays: [
      "repeating-linear-gradient(100deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 2px, transparent 2px, transparent 88px)",
    ],
  };

  const motifBackgroundSize: Record<StageMotif, string | undefined> = {
    grid: undefined,
    dots: "22px 22px",
    rays: undefined,
  };

  return (
    <div
      className="absolute inset-0 h-full w-full"
      style={{
        backgroundImage: [
          ...motifLayers[motif],
          // off-center soft highlights for depth
          `radial-gradient(60% 50% at 82% 12%, ${c2}66, transparent 70%)`,
          `radial-gradient(55% 60% at 8% 92%, ${c1}55, transparent 70%)`,
          // base diagonal gradient
          `linear-gradient(135deg, ${c1}, ${c2})`,
        ].join(", "),
        backgroundSize: motifBackgroundSize[motif],
      }}
    />
  );
}

/* ── gradient-mode top band (UNCHANGED) ──────────────────────────
   subpage headers sit top-left (h1 starts at pt-32/pt-40), so this
   is the primary contrast guarantee for this treatment (unlike the
   hero/project stage, which anchor bottom-left and rely on the
   corner radial instead). Fades out by ~40% of viewport height.
     rgba(18,17,26,0.72) at 0% -> rgba(18,17,26,0.30) at 65% ->
     rgba(18,17,26,0) at 100% (of this div's own 40%-viewport height)
   Contrast math (worst-case brightest art pixel — the c2 highlight
   radial at ~66 hex alpha, brightest family used is sky-glow
   #6cb8dd / ember #e8955f; ember is the brighter of the two by
   relative luminance): raw ember L ~= 0.409. Composite
   rgba(18,17,26,0.72) over that: per-channel
     (r,g,b) = ember*(1-.72) + scrim*.72
       = (232,149,95)*.28 + (18,17,26)*.72
       = (65+13, 42+12, 27+19) = (78,54,46), L ~= 0.037
   h1 (--fg #f0ede6, L=0.876) contrast vs L=0.037:
     (0.876+0.05)/(0.037+0.05) ~= 10.6:1 — clears 3:1 (large text)
     with wide margin. text-body lede (#d8d4cc, L=0.660) vs the same
     floor: (0.660+.05)/(0.037+.05) ~= 8.2:1 — clears 4.5:1 too.
   This math only used the band's 0% (fully-solid) stop, though — it
   doesn't account for the header actually sitting partway down the
   fade (this mattered enough for image mode's photo backgrounds that
   image mode moved its header entirely off the top band — see
   PageBottomBand's comment below). Left as-is for gradient mode: no
   PAGE_ART gradient gets anywhere near daytime-sky brightness, so the
   margin holds in practice even though the worst-case-position math
   wasn't fully rigorous, and ProjectStage (gradient mode's only
   remaining consumer) still anchors its header top-left. */
function GradientTopBand() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0"
      style={{
        zIndex: 1,
        height: "40%",
        background:
          "linear-gradient(to bottom, rgba(18,17,26,0.72) 0%, rgba(18,17,26,0.30) 65%, transparent 100%)",
      }}
    />
  );
}

/* ── image-mode BOTTOM band (replaces the old top band — see math
   below) ──────────────────────────────────────────────────────────
   2026-07 "showcase the art": PageHero now pins the kicker/h1(/lede)
   to the BOTTOM-LEFT of a PAGE_HERO_BAND_SVH-tall (56svh) flow
   section, homepage-hero-style, instead of top-left immediately
   below scroll 0. That takes the header OUT of the old top band's
   protected zone entirely, which is the whole point (the user's ask
   was "give it enough room to showcase it") — so the old top-band
   treatment is gone in image mode, replaced by this bottom-anchored
   band sized to protect wherever the text block actually lands.

   FIRST DRAFT OF THIS BAND WAS WRONG — kept the postmortem here since
   it's the reason the final shape looks the way it does. The initial
   version assumed the text block (kicker+h1, or kicker+h1+lede on
   pricing/work) stays small and hugs the very bottom of the band, so
   only the bottom ~10% needed real darkening. Measuring the ACTUAL
   rendered block in the dev preview across viewport widths falsified
   that: pricing's 233-char lede (the longest on the site) wraps to
   4+ lines at common desktop widths and 6+ lines on narrow mobile
   widths, and at mobile widths the h1 itself can wrap to 3 lines —
   together the block can be ~270-390px tall, which on a mobile-height
   band (e.g. 56% of an 878px-tall viewport ≈ 473px) leaves the KICKER
   sitting as high as ~8.4% of the band's own height (measured: kicker
   top at exactly the 40px `pt-10` padding, i.e. the block fills
   nearly the whole band). That's far above where a bottom-weighted
   gradient (old draft: solid only from 92% of band down) provides
   any real protection, and the corner radial alone doesn't reach that
   high either (see below) — the combination left the kicker, and on
   the worst viewports the h1 too, sitting over near-full-brightness
   sky/foliage with contrast as low as ~1.3:1. Confirmed visually in
   the dev preview at /pricing (autumn-day art, the brightest asset):
   the h1 was genuinely hard to read against the sky behind it.

   Fix: since real content length is unbounded-in-practice (long
   ledes, translations, user font-size overrides all push the block
   taller), the band can't safely assume the block stays small — the
   solid zone has to start almost immediately, near the very top of
   the band, and stay solid the rest of the way down. The only part of
   the band that's genuinely guaranteed clear is PageHero's own top
   padding itself (`pt-28` = 112px, bumped up from this postmortem's
   original `pt-10` for the separate nav-collision fix described in
   PageHero's own comment — never occupied by text either way), so the
   ramp is sized to finish well within even the SHORTER pre-fix padding
   at the shortest realistic band height, rather than against any
   assumption about text position.

   Why the corner radial can't cover the gap either: CornerScrim is
   `radial-gradient(120% 120% at 0% 100%, ...)` over .hero-stage
   (`position:fixed; inset:0`) — anchored to the actual VIEWPORT's
   bottom-left corner, not to PageHero's band. On the homepage,
   hero-scene.tsx's text sits at the bottom of a 100svh section, so
   text-bottom ≈ viewport-bottom ≈ the radial's strongest point (raw
   stop alpha 0.82). Here the band is only 56svh tall and starts at
   the top of the document, so even at the BOTTOM of the band (y=56%
   of viewport) the radial has already faded to alpha≈0.42-0.48
   (constant across viewport shapes at a near-left-edge x sample —
   confirmed by evaluating the gradient's distance formula across
   1440x900, 1920x1080, 375x812, 1024x560, etc.), and higher up in the
   band (y=8-30%) it's fully zero (past the radial's 68%-stop cutoff
   for any y below the viewport's lower third). It cannot be the
   primary guarantee here the way it is on the homepage.

   Worst-case art pixel: rather than bound this to "the bottom-left
   zone" (the first draft's mistake — assumed text stays there), the
   band must protect against the brightest pixel ANYWHERE in its own
   56%-of-viewport height, since text can apparently reach close to
   the very top of that height. Sampled all six illustrations' full
   band zone (crop x:0-60%, y:0-56% of the 1920x1072 source): autumn-
   day (pricing's art, daytime sky) is the worst, p99 relative
   luminance L~=0.866 (near-white sky/cloud tones), with single-pixel
   outliers reaching L=1.0 (pure white cloud highlight).

   Composite math (rgba(18,17,26,·), WCAG relative luminance, floors
   fg-large h1 >=3:1, body-weight lede >=4.5:1), band alpha ALONE (not
   counting any CornerScrim contribution, since the radial is
   frequently zero up here — this is deliberately the pessimistic,
   band-only case):
     alpha=0.8 vs p99 near-white rgb(235,235,230): L=0.0326, fg=9.26:1, body=7.32:1
     alpha=0.8 vs true-max rgb(255,255,255):       L=0.0389, fg=8.69:1, body=6.87:1
   Both clear their floors with real margin even at the single-pixel
   pure-white outlier — 0.8 is the chosen solid-zone alpha.

   Geometry (2026-07, revised on user feedback): the overlay now spans
   the FULL viewport height, not just the 56% band. The first version
   stopped at the band's bottom edge, which drew a hard horizontal seam
   mid-viewport — solid dim above, raw bright art below, until the
   first content section arrived ("weird gap", per the user). Since the
   artwork is deliberately set dressing ("doesn't need to be visibly
   shown clearly"), the dim is uniform instead: a short 0%→3%-of-
   viewport ramp (3% = 17-32px across realistic viewport heights, far
   inside PageHero's 112px `pt-28` padding floor, so the sliver never
   overlaps text), then flat 0.8 to the viewport bottom. No boundary
   anywhere in the first viewport; the scroll-driven blur/scrim takes
   over seamlessly from there (ramp completes by 60svh of scroll —
   unchanged).

   Bonus this buys at scroll 0: any content visible below the band in
   the first viewport (tier cards etc.) now sits over art that is
   already dimmed through the same 0.8. Channel-space composite: white
   worst-pixel through the 0.8 overlay ≈ rgb(65,64,72); under a
   .card-outline fill (rgba(22,21,31,0.76)) that composites to
   ≈ rgb(32,31,41), L≈0.019 → muted-2 ≈ 6.2:1, comfortably past 4.5:1
   — previously that strip exposed cards to raw art the card alphas
   were never sized against.

   Reduced-motion: this band + CornerScrim are static (no scroll
   dependency) already, so nothing changes for them in that state; the
   forced-static 0.6 hero-scrim stacks darker on TOP of both (see
   globals.css' reduced-motion block), which only helps — stacked
   0.6 scrim + 0.8 band over the true-max white pixel composites to
   fg~=13.1:1, body~=10.4:1.

   Muted/body text below the band remains subject to the sitewide
   invariant of never sitting bare over the stage (always inside a
   .card/.card-outline/.frosted panel) — unchanged by any of this. */
function PageBottomBand() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        zIndex: 1,
        background:
          "linear-gradient(to bottom, transparent 0%, rgba(18,17,26,0.8) 3%, rgba(18,17,26,0.8) 100%)",
      }}
    />
  );
}

/* ── shared bottom-left corner scrim — identical in both modes ──── */
function CornerScrim() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        zIndex: 1,
        background:
          "radial-gradient(120% 120% at 0% 100%, rgba(18,17,26,0.82) 0%, rgba(18,17,26,0.45) 40%, transparent 68%)",
      }}
    />
  );
}

/* ── image-mode sharp/blur layer ──────────────────────────────────
   Plain <img>, not next/image — matching hero-scene.tsx's poster
   <img>. next/image's runtime optimizer (resizing, format
   negotiation, blur-up placeholder machinery) is built for images
   that participate in layout and benefit from responsive srcsets;
   this is fixed-stage decorative art occupying the exact same
   full-bleed absolute/inset-0 role as the hero's poster image, so
   the same reasoning applies verbatim: one fixed-size source image,
   always full-bleed via object-cover, never resized by breakpoint,
   loaded once and reused for both the sharp and blurred layers. */
function PageImage({
  src,
  alt = "",
}: {
  src: string;
  alt?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      aria-hidden="true"
      loading="eager"
      fetchPriority="high"
      className="page-stage-img absolute inset-0 h-full w-full object-cover"
    />
  );
}

export function PageStage({
  art,
  motif = "grid",
  image,
}: {
  art: readonly [string, string];
  motif?: StageMotif;
  image?: StageImage;
}) {
  return (
    <div data-hero-root>
      <div className="hero-stage grain" aria-hidden="true">
        {image ? (
          <>
            {/* responsive object-position: centered at/above the
                shared breakpoint, biased toward the character below
                it — see IMAGE_FOCUS above. Scoped here (not Tailwind)
                so both the sharp <img> and its blur-clone <img> read
                the exact same constant, same technique hero-scene.tsx
                uses for its video + poster pair. */}
            <style>{`
              .page-stage-img {
                object-position: ${IMAGE_FOCUS.mobileX}% 50%;
              }
              @media (min-width: ${IMAGE_FOCUS.breakpoint}px) {
                .page-stage-img {
                  object-position: ${IMAGE_FOCUS.desktopX}% 50%;
                }
              }
            `}</style>
            <PageImage src={image.src} alt={image.alt} />
            <PageBottomBand />
            <CornerScrim />
            {/* blurred/dimmed clone wraps the SAME <img> src as the
                sharp layer above (mirrors hero-scene.tsx's poster
                approach) rather than a second independent element. */}
            <div className="hero-blur-clone">
              <PageImage src={image.src} alt="" />
            </div>
          </>
        ) : (
          <>
            {/* sharp art layer */}
            <StageArt art={art} motif={motif} />
            <GradientTopBand />
            <CornerScrim />
            {/* blurred/dimmed clone — fades in on scroll via .hero-blur-clone */}
            <div className="hero-blur-clone">
              <StageArt art={art} motif={motif} />
            </div>
          </>
        )}

        {/* dark scrim — fades in on scroll (shared by both modes) */}
        <div className="hero-scrim" />
      </div>

      {/* scroll-blur fallback driver (no-op on the native path) */}
      <HeroScrollDriver />
    </div>
  );
}

/* ── PageHero — shared subpage header band ────────────────────────
   2026-07 "showcase the art": the flow-section counterpart to
   PageStage's PageBottomBand. A tall (PAGE_HERO_BAND_SVH, 56svh) art-
   showcase band with the kicker + h1 (+ optional lede) pinned to its
   BOTTOM-LEFT — homepage hero-scene.tsx's composition, applied to
   every subpage instead of each page hand-rolling a pt-32/pt-40
   top-left header that used to start almost immediately at scroll 0.

   Renders INSIDE a page's own `.over-scene` wrapper, as the first
   child, immediately after <PageStage>. Doesn't render PageStage
   itself (pages still do that separately, passing their own art/
   image) since PageStage is the fixed backdrop shared across the
   whole page, not just the header.

   Height: min-h-[56svh] with a plain min-h-[56vh] fallback line
   (small-viewport-unit support) and a 420px px-floor (very short /
   landscape-phone viewports) — mirrors .hero-viewport's own
   100vh/100svh/min-height(560px) fallback ladder in globals.css.
   Kept in Tailwind arbitrary-value form (not the .hero-viewport
   class) because this band is deliberately shorter than a full
   viewport and needs its own min-height floor; the PAGE_HERO_BAND_SVH
   constant above is the documented source of truth both this string
   and PageBottomBand's height are kept in sync with by convention
   (Tailwind can't read a JS constant into an arbitrary value at
   build time here, same limitation IMAGE_FOCUS/HERO_FOCUS already
   note for object-position).

   Text sits inside a flex column anchored to the bottom (items-end
   would center horizontally; this uses justify-end on a full-height
   flex column instead, so the block hugs the bottom edge while
   staying left-aligned via the normal block flow inside it) — same
   max-w-6xl gutter every subpage section already uses, so the text
   lines up with the content below once the reader scrolls past.

   Contrast: PageStage's PageBottomBand + CornerScrim (image mode) or
   GradientTopBand + CornerScrim (gradient mode, unchanged) are what
   guarantee legibility here — see PageBottomBand's comment in this
   file for the full worst-case math. This component renders no
   scrim of its own; it only positions text over PageStage's fixed
   layers. */
export function PageHero({
  kicker,
  title,
  lede,
}: {
  kicker: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
}) {
  return (
    <section className="page-hero-band grain flex flex-col justify-end">
      {/* Plain <style> (not two competing Tailwind min-h-[] classes —
          those would generate two rules for the same property and
          Tailwind's cascade would just let the later one win outright,
          not "fall back"). Real CSS fallback needs cascade order:
          engines that don't parse a min-height value with an unknown
          unit (svh) discard that whole declaration and keep the prior
          one, so listing plain vh first and svh second gives every
          engine a working value. max() layers the px floor on top of
          whichever height line an engine kept, so very short/landscape
          viewports never collapse the band below what the text needs
          — same fallback-ladder shape as .hero-viewport's own
          100vh / 100svh / min-height(560px) in globals.css. */}
      <style>{`
        .page-hero-band {
          min-height: max(56vh, ${PAGE_HERO_BAND_MIN_PX}px);
          min-height: max(${PAGE_HERO_BAND_SVH}svh, ${PAGE_HERO_BAND_MIN_PX}px);
        }
      `}</style>
      {/* pt-28 (112px), not the tighter pt-10 an earlier draft used: the
          site nav (nav.tsx) is `fixed top-4` with ~70-86px of total
          height (measured) at EVERY breakpoint (its own padding/type
          scale don't change by breakpoint), so a bottom-anchored block
          tall enough to fill the band (long lede + wrapped h1 on
          narrow viewports — see PageBottomBand's postmortem comment)
          can have its top line collide with/render under the floating
          nav if the top padding is shorter than the nav's clearance.
          112px clears the measured 86px nav bottom with a real margin,
          and is still far short of the OLD header's pt-32/pt-40
          (128px/160px) top-left offset. */}
      <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-10 md:px-8 md:pb-14">
        <p className="font-display font-semibold text-[0.78rem] tracking-[0.08em] text-body uppercase">
          {kicker}
        </p>
        <h1 className="font-display mt-3 max-w-2xl text-4xl font-semibold text-fg md:text-5xl">
          {title}
        </h1>
        {lede ? (
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
            {lede}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export default PageStage;
