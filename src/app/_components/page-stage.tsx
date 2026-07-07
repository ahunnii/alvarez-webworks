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
       gets a stronger top-band gradient — see the contrast comment
       on ImageTopBand below for why gradient mode's band isn't
       strong enough for real photos.

   This is the ONE implementation of the gradient-art recipe —
   ProjectStage (src/app/_components/project/project-stage.tsx)
   imports `StageArt` from here instead of keeping its own copy.
   ProjectStage never renders images, so it is untouched by any of
   the image-mode additions below.

   Structure (image mode):
     <div class="hero-stage grain">  -- fixed, z:-1
       · sharp art layer — full-bleed <img>, object-cover, plain
         <img> not next/image (see PageImage below for why)
       · top band legibility gradient (ImageTopBand — stronger than
         gradient mode's, see its contrast comment)
       · bottom-left corner legibility radial — unchanged, same
         pattern as gradient mode / hero-scene.tsx / project-stage.tsx
       · <div class="hero-blur-clone"> wrapping the SAME <img> src
       · <div class="hero-scrim" />
     <HeroScrollDriver />  -- client island, no-op on the native
       scroll-linked-animation path

   No flow section here — unlike ProjectStage, subpages keep their
   own `<section>`/headers in normal flow; this component only ever
   renders the fixed backdrop. */
import { HeroScrollDriver } from "./hero-scene/hero-scroll-driver";

export type StageMotif = "grid" | "dots" | "rays";

export type StageImage = { src: string; alt?: string };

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
   fade (see ImageTopBand's comment below for why that distinction
   matters once the backdrop is a bright photo instead of a dusky
   gradient). Left as-is for gradient mode: no PAGE_ART gradient gets
   anywhere near daytime-sky brightness, so the margin holds in
   practice even though the worst-case-position math wasn't fully
   rigorous. */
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

/* ── image-mode top band (STRONGER — see math below) ─────────────
   Two of the six illustrations (autumn-day: light daytime sky;
   winter-snow: bright snow) have real bright regions in the top
   40% of frame, unlike any PAGE_ART gradient. Measured with a
   luminance sampler across all six JPEGs (top 40% of each,
   1920x1072 source): autumn-day's top band ranges up to p95 relative
   luminance ~=0.71 (representative bright sky, e.g. rgb(195,225,240))
   and its single brightest pixels (sun-glint/cloud highlights,
   p99+) reach L~=0.97-1.0 — this near-white outlier, rgb(250,252,250)
   L~=0.968, is the worst-case pixel used below.

   Critically, the header text does NOT sit at the band's 0% (fully
   solid) stop — it sits at whatever fraction of the band's height
   its pt-32/md:pt-40 (128px/160px) offset represents, which shrinks
   as viewport height shrinks. Checking gradient mode's ORIGINAL band
   (0.72 solid -> 0.30 @ 65% -> 0 @ 100%, over a 40vh-tall div) at the
   actual h1 position across realistic viewport heights (560-1280px,
   560 being .hero-viewport's own min-height) against the near-white
   worst-case pixel: contrast bottoms out around fg-large ~1.9:1,
   body ~1.5:1 — both fail (3:1 / 4.5:1) badly. The original band's
   comment only checked the 0% stop, not where text actually lands;
   that gap never mattered for gradient mode (no gradient gets this
   bright) but is a real failure for a photo sky.

   Fix, verified by sweeping vh 560-1280 in 10px steps x both pt-32
   and md:pt-40 offsets against the same near-white worst-case pixel:
     - band height: 40% -> 55% of viewport (taller, so pt-32/pt-40
       reliably lands inside the solid zone even on short viewports)
     - solid zone: flat rgba(18,17,26,0.85) from 0% to 45% of the
       band's own height (= 24.75% of viewport height), then fades
       to transparent by 100% of the band (55vh)
   Worst case across the full sweep lands at vh=560/md:pt-40 (h1 at
   160px = 51.9% of the 308px-tall band, still inside the solid
   zone's tail where interpolation has only just started, alpha
   ~=0.74): composite over the near-white pixel gives L~=0.16,
   fg-large ~=7.1:1, body ~=5.6:1 — both clear their floors (3:1 /
   4.5:1) with real margin, not just barely. The same sweep against
   the more moderate p95 sky tone clears with even more headroom
   (fg ~=8.1:1, body ~=6.4:1).
   Reduced-motion state (this band + the forced-static 0.6 hero-scrim
   both painted over the SHARP, unblurred image — see globals.css'
   reduced-motion block) only stacks darker on top of the above, so
   it's safe by construction; spot-checked at the same worst vh/pt-px
   pair: L~=0.03, fg ~=12.3:1, body ~=9.7:1.
   Muted/body text below the band remains subject to the sitewide
   invariant of never sitting bare over the stage (always inside a
   .card/.card-outline/.frosted panel) — unchanged by any of this. */
function ImageTopBand() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0"
      style={{
        zIndex: 1,
        height: "55%",
        background:
          "linear-gradient(to bottom, rgba(18,17,26,0.85) 0%, rgba(18,17,26,0.85) 45%, transparent 100%)",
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
            <ImageTopBand />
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

export default PageStage;
