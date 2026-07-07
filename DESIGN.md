# Alvarez Webworks — Design System (implemented)

> Single-register dusk lofi. The scene is the site's canvas; frosted glass is the information surface. No day mode, no theme switch — one world, always dusk.

**Theme:** single, unconditional. `:root { color-scheme: dark }`; no `data-theme`, no boot script, no persisted preference. The homepage hero video, `/work/[slug]`'s `ProjectStage`, and every other route's shared `PageStage` (`src/app/_components/page-stage.tsx`, each page passing its own `[c1, c2]` gradient + hairline motif from `PAGE_ART` in `content.ts`) are all the same fixed `.hero-stage` backdrop; content scrolls over it in frosted panels.

## Tokens (source of truth: `src/styles/globals.css`)

Three layers: raw palette/fonts/keyframes in `@theme static` → semantic slots in `:root` (unconditional) → `@theme inline` maps slots to Tailwind utilities.

| Role | Value | Utility | Contrast on dusk |
|---|---|---|---|
| Canvas | `#1f1f29` dusk · `#282834` twilight / `#262633` dusk-2 | `bg-bg` / `bg-surface` / `bg-surface-2` | — |
| Floor | `#16151f` `--color-dusk-deep` (footer, behind fixed layers) | — | — |
| Headings | `#f0ede6` moonmilk | `text-fg` | 13.96:1 |
| Body | `#d8d4cc` | `text-body` | 11.05:1 |
| Muted | `#a7a3b6` lavender-ash | `text-muted-2` | 6.65:1 |
| Hairline | `#3b3b4d` / strong `#4a4a5f` | `border-line` / `border-line-strong` | — |
| Accent | `#e8955f` ember | `text-accent` | 6.92:1 |
| Accent-strong | `#6cb8dd` sky-glow | `text-accent-strong` | 7.42:1 |
| Danger | `#e8836a` clay-dusk | `text-danger` | 6.13:1 |

Hero sky gradient: `#2b2140 → #6e3b5c → #c96f4a → #e8955f`. Ratios above are opaque-surface figures — see the contrast invariant for what "opaque" means with scrim/frost between text and the scene.

`--scrim-rgb: 18, 17, 26` composes every scrim gradient. Frost is three tiers, not one glass recipe, each with an alpha floor sized to what's behind it:

| Tier | Value | Role |
|---|---|---|
| `--frost-bg` | `rgba(31,31,41,.62)` | Chrome only — nav pill, player. Always over a scrimmed backdrop, never raw art. |
| `--frost-card` | `rgba(35,34,46,.86)` | Default `.card` fill, the workhorse surface. |
| `--frost-deep-bg` | `rgba(26,24,34,.80)` | Hero card only, over undimmed art — deepest floor. |

## Typography
- **Display:** Fraunces Variable, weight 400 ONLY, line-height 1.1, letter-spacing −0.02em, h1 clamp ~3.4rem. Headings/pull-quotes only — never body.
- **Body/UI:** Inter Variable, 16–18px, line-height 1.5.
- **Mono:** IBM Plex Mono — confined to lofi-player readout, `.eyebrow`, hero kicker.
- Metric-tuned local fallbacks (`Fraunces Fallback` / `Inter Fallback`) prevent font-swap CLS.

## The scroll-blur mechanic

The hero scene never leaves the page — it becomes the fixed backdrop later content scrolls "in front of," defocusing/dimming as the reader passes it.

**Layer diagram**, fixed `.hero-stage` (`position: fixed; inset:0; z-index:-1`): sharp server-rendered SVG scene (`hs`-prefixed defs) → rain portal (`z-index:1`) → `.hero-blur-clone` (`z-index:2`, `hsb`-prefixed simplified static SVG) → `.hero-scrim` (`z-index:3`, gradient). Flow layer: `.hero-viewport` (100svh, min 560px) holds the `.frosted-deep` headline card over sharp art at scroll 0, plus `.hero-scroll-cue`. `.over-scene` wraps everything else (`position:relative; z-index:0`), lifting flowed content above the fixed `-1` stage.

- Never live-blur the scene: the clone is statically pre-blurred SVG geometry (`filter: blur(16px) saturate(.85) brightness(.5)` on the wrapper); only `opacity` animates — compositor-only.
- Never rely on `backdrop-filter` for contrast — polish layer, not a legibility mechanism.
- Native driver: `@supports (animation-timeline: scroll())`, scoped to `.hero-stage`, `animation-range: 0 60svh`.
- JS fallback (`hero-scroll-driver.tsx`): sets `--hero-p` (`scrollY / (0.6 * innerHeight)`) and toggles `[data-fallback]` only when unsupported, never under reduced motion.
- Reduced-motion static state: clone opacity `0`, hero scrim opacity `0.60` — this is the contrast floor for bare fg-weight headings on homepage post-hero content (sized to clear 3:1 over the brightest reachable scene pixel).
- Subpages (`PageStage`, every route but `/` and `/work/[slug]`) share the exact same `.hero-stage`/`.hero-blur-clone`/`.hero-scrim` scroll ramp as the homepage hero — no separate always-dimmed backdrop class. `PageStage` adds one extra legibility layer the hero doesn't need: a top-band gradient over the first 40–55% of viewport height, since subpage headers sit top-left rather than bottom-left. `PageStage` renders in one of two modes per page: gradient (`StageArt`, from `PAGE_ART`) or image (a full-bleed illustration from `PAGE_STAGE_IMAGE`, sharp + reused as the `.hero-blur-clone` source) — image mode uses a stronger top band (taller, higher alpha) sized against real photo brightness rather than the gradient palette.

## Contrast invariant (hard rule)

Contrast never depends on `backdrop-filter` or scroll state — the opaque component of each surface must clear AA over the brightest reachable backdrop pixel.

- Bare-over-scene text: `--fg`-colored large headings only (≥24px). Never muted, accent, or body-sized directly on the scene.
- All body/muted/accent text sits on a frosted surface (`.card`, `.frosted`, `.frosted-deep`, or an opaque `--surface`/`--surface-2`) — never bare over the scene or ambient backdrop.
- `--muted-2` never appears on the hero card — it sits over undimmed art at scroll 0, so helper text there uses `--body` (11.05:1) instead.

## Hard rules (do not violate)
1. Fraunces never bolder than 400; sans never for display headings.
2. No raw hex in components — semantic utilities only (stage/project art gradients, sourced from `PAGE_ART`/`PROJECTS`/`HOME_WORK` in `content.ts`, are exempt).
3. Hairline borders only — no side-stripe accent borders (`border-l-[3px]`-style).
4. No eyebrow above every section — one or two per page, informational only.
5. Audio: created lazily on click, `preload="none"`, never autoplays, playing state never persisted.
6. Icons: inline SVG, currentColor, 20px grid, hairline stroke weight.
7. Frost is a 3-tier system with fixed alpha floors (chrome / card / hero-deep, above) — no fourth tier, no hand-tuned inline alpha.
8. Never animate `filter`/`backdrop-filter` — pre-rendered layers animate `opacity` only.
9. Every new keyframe must be added to the `prefers-reduced-motion` kill list.
10. `.field:focus` carries an accent inset ring in addition to the border recolor (hue change alone isn't sufficient).

## Components (CSS classes in globals.css)
`.card` (frosted `--frost-card`, hairline, lift hover) · `.btn` tiers — `.btn-primary` (outlined accent), `.btn-ghost` (outlined neutral), `.btn-solid` (inverted: filled ember, rare) · `.field` (surface-2 fill, bottom-border, accent focus ring) · `.eyebrow` (mono small-caps, `--muted-2` — use sparingly, never bare over a stage) · `.frosted` / `.frosted-deep` (chrome + hero-over-art glass tiers) · `.grain` (noise overlay) · `.reveal`/`.revealed` (IntersectionObserver fade-up) · hero-stage family (`.hero-stage`, `.hero-blur-clone`, `.hero-scrim`, `.over-scene`, `.hero-viewport`) — shared by the homepage hero, `ProjectStage`, and `PageStage` alike · `.hero-scroll-cue` · `.photo-slot` · `.browser-frame`.

## Motion
Keyframes: `rain-fall, steam-rise, screen-flicker, fade-swap, reel-spin, twinkle, blink, hero-defocus, scroll-cue-bob` — ALL disabled under `prefers-reduced-motion`. Sub-500ms and purposeful outside the hero; ease-out only; no bounce; nothing autoplays; reveals enhance already-visible content.

## Key files
- Tokens/classes: `src/styles/globals.css` · Copy: `src/content.ts`
- Hero: `src/app/_components/hero-scene/` (`hero-scene.tsx` — looping video, not SVG — `desk-radio.tsx`, `hero-scroll-driver.tsx`, `hero-video-control.tsx`)
- Project detail hero: `src/app/_components/project/project-stage.tsx` (`ProjectStage`)
- Subpage backdrop (every other route): `src/app/_components/page-stage.tsx` (`PageStage` + shared `StageArt` gradient recipe, consumed by both `PageStage` and `ProjectStage`) · Schema builders: `src/lib/schema.ts`
