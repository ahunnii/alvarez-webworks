"use client";

import { useId, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────
   BeforeAfterSlider — a draggable before/after comparison.

   Two art-directed panels are stacked: the BEFORE render is
   deliberately dated (cramped skeleton, clashing colours from the
   `before` pair); the AFTER is clean and calm (`after` pair). A
   width-overlay reveal wipes between them as the divider moves —
   the text/skeleton content never reflows (both panels are full
   width; the top layer is clipped by its container width).

   Accessibility is the hard requirement and is met by making the
   divider a real <input type="range"> (0–100), visually restyled
   as the handle line + grip circle. That gives keyboard
   (arrows / home / end), touch and mouse for free, plus a visible
   focus ring on the grip. aria-label "Compare before and after
   designs". Pointer-drag anywhere on the panel also moves the
   split: pointer events are mapped to the range value.

   BEFORE / AFTER .chip labels are pinned in opposite corners
   (from the `labels` prop, default ["Before","After"]).

   Real screenshots: pass `beforeSrc` / `afterSrc` (16/10 shots,
   e.g. 1440×900) and each panel renders the image top-aligned in
   place of its colour skeleton; `alts` describes them. Without
   them the art-directed panels above render as before.

   No-JS: server-renders at a 50/50 split (the range's SSR value)
   with both panels composed and the divider centred; degrades to
   a static half-and-half comparison. Reduced motion: tracking is
   already direct 1:1 (no spring), and nothing here animates on a
   timer, so no extra handling is needed.
   ───────────────────────────────────────────────────────── */

export function BeforeAfterSlider({
  before,
  after,
  labels,
  beforeSrc,
  afterSrc,
  alts,
}: {
  before: readonly [string, string];
  after: readonly [string, string];
  labels?: readonly [string, string];
  beforeSrc?: string;
  afterSrc?: string;
  alts?: readonly [string, string];
}) {
  const [pct, setPct] = useState(50);
  const stageRef = useRef<HTMLDivElement>(null);
  const inputId = useId();
  const [beforeLabel, afterLabel] = labels ?? ["Before", "After"];

  function moveToClientX(clientX: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.max(0, Math.min(100, raw)));
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    // Ignore drags that start on the range thumb itself — the
    // native input already handles those (avoids double-tracking).
    if ((e.target as HTMLElement).closest("input[type=range]")) return;
    moveToClientX(e.clientX);
    const onMove = (ev: PointerEvent) => moveToClientX(ev.clientX);
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  return (
    <div className="ba-slider">
      <div
        ref={stageRef}
        className="ba-stage card-outline"
        onPointerDown={onPointerDown}
      >
        {/* AFTER — the base layer, full width, clean/calm */}
        <div className="ba-panel">
          {afterSrc ? (
            <PanelImage src={afterSrc} alt={alts?.[1] ?? ""} />
          ) : (
            <AfterArt art={after} />
          )}
        </div>

        {/* BEFORE — top layer, revealed via clip-path so the art keeps
            the full stage width and never reflows as the split moves */}
        <div
          className="ba-panel ba-before"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          {beforeSrc ? (
            <PanelImage src={beforeSrc} alt={alts?.[0] ?? ""} />
          ) : (
            <BeforeArt art={before} />
          )}
        </div>

        {/* corner chips */}
        <span className="chip chip-on-image ba-chip ba-chip-before">
          {beforeLabel}
        </span>
        <span className="chip chip-on-image ba-chip ba-chip-after">
          {afterLabel}
        </span>

        {/* divider handle (the range, restyled) */}
        <div className="ba-divider" style={{ left: `${pct}%` }} aria-hidden="true">
          <span className="ba-line" />
          <span className="ba-grip">
            <span className="ba-arrow">‹</span>
            <span className="ba-arrow">›</span>
          </span>
        </div>

        <label htmlFor={inputId} className="sr-only">
          Compare before and after designs
        </label>
        <input
          id={inputId}
          type="range"
          min={0}
          max={100}
          value={Math.round(pct)}
          aria-label="Compare before and after designs"
          aria-valuetext={`${Math.round(pct)}% before, ${100 - Math.round(pct)}% after`}
          className="ba-range"
          onChange={(e) => setPct(Number(e.target.value))}
        />
      </div>

      <style>{`
        .ba-slider .ba-stage {
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          aspect-ratio: 16 / 10;
          touch-action: none;
          cursor: ew-resize;
          user-select: none;
        }
        .ba-slider .ba-panel {
          position: absolute;
          inset: 0;
          height: 100%;
        }
        .ba-slider .ba-art {
          position: absolute;
          inset: 0;
          height: 100%;
        }
        .ba-slider .ba-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          pointer-events: none;
          -webkit-user-drag: none;
        }
        .ba-slider .ba-divider {
          position: absolute;
          top: 0;
          bottom: 0;
          transform: translateX(-50%);
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ba-slider .ba-line {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 2px;
          background: rgba(255,255,255,0.85);
        }
        .ba-slider .ba-grip {
          position: relative;
          width: 2.25rem;
          height: 2.25rem;
          border-radius: 999px;
          background: var(--bg);
          border: 2px solid rgba(255,255,255,0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1px;
          color: var(--fg);
          box-shadow: 0 2px 10px rgba(0,0,0,0.4);
        }
        .ba-slider .ba-arrow {
          font-size: 0.85rem;
          line-height: 1;
        }
        .ba-slider .ba-chip {
          position: absolute;
          bottom: 0.75rem;
          z-index: 2;
          pointer-events: none;
        }
        .ba-slider .ba-chip-before { left: 0.75rem; }
        .ba-slider .ba-chip-after { right: 0.75rem; }

        /* The native range sits invisibly across the whole stage so it
           receives keyboard focus + native drag; the visible handle above
           is driven by state. Only the thumb is interactive/visible-focus. */
        .ba-slider .ba-range {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 100%;
          height: 2.25rem;
          margin: 0;
          background: transparent;
          -webkit-appearance: none;
          appearance: none;
          cursor: ew-resize;
        }
        .ba-slider .ba-range::-webkit-slider-runnable-track {
          background: transparent;
          height: 100%;
        }
        .ba-slider .ba-range::-moz-range-track {
          background: transparent;
          height: 100%;
        }
        .ba-slider .ba-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 999px;
          background: transparent;
          cursor: ew-resize;
        }
        .ba-slider .ba-range::-moz-range-thumb {
          width: 2.5rem;
          height: 2.5rem;
          border: 0;
          border-radius: 999px;
          background: transparent;
          cursor: ew-resize;
        }
        /* Visible focus ring on the grip when the range is focused */
        .ba-slider .ba-range:focus-visible {
          outline: none;
        }
        .ba-slider:has(.ba-range:focus-visible) .ba-grip {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }
      `}</style>
    </div>
  );
}

/* A real screenshot filling the panel. draggable={false} so a
   pointer-drag moves the divider instead of picking up the image. */
function PanelImage({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={1440}
      height={900}
      loading="lazy"
      draggable={false}
      className="ba-img"
    />
  );
}

/* BEFORE — deliberately dated: cramped grid, clashing colours,
   too much crammed in. Decorative (aria-hidden). */
function BeforeArt({ art }: { art: readonly [string, string] }) {
  const [c1, c2] = art;
  return (
    <div
      aria-hidden="true"
      className="ba-art"
      style={{
        background: c1,
        padding: 10,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        fontFamily: "Times New Roman, serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `3px ridge ${c2}`,
          paddingBottom: 4,
        }}
      >
        <span style={{ height: 16, width: "48%", background: c2, borderRadius: 0 }} />
        <span style={{ display: "flex", gap: 3 }}>
          {[0, 1, 2, 3, 4].map((k) => (
            <span key={k} style={{ height: 8, width: 16, background: c2, opacity: 0.8 }} />
          ))}
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4 }}>
        {Array.from({ length: 9 }).map((_, k) => (
          <span
            key={k}
            style={{
              height: 20,
              background: k % 2 ? c2 : "rgba(255,255,255,0.5)",
              border: `1px solid ${c2}`,
            }}
          />
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {["100%", "97%", "99%", "95%", "98%"].map((w, k) => (
          <span key={k} style={{ height: 4, width: w, background: "rgba(0,0,0,0.35)" }} />
        ))}
      </div>
      <span
        style={{
          alignSelf: "flex-start",
          height: 16,
          width: 70,
          background: c2,
          border: "2px outset rgba(255,255,255,0.6)",
        }}
      />
    </div>
  );
}

/* AFTER — clean, calm, generous whitespace. Decorative. */
function AfterArt({ art }: { art: readonly [string, string] }) {
  const [c1, c2] = art;
  return (
    <div
      aria-hidden="true"
      className="ba-art"
      style={{
        background: `linear-gradient(165deg, ${c1} 0%, ${c2} 100%)`,
        padding: "clamp(14px, 4%, 28px)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ height: 10, width: "24%", borderRadius: 4, background: "rgba(255,255,255,0.92)" }} />
        <span style={{ display: "flex", gap: 8 }}>
          {[0, 1, 2].map((k) => (
            <span key={k} style={{ height: 6, width: 24, borderRadius: 3, background: "rgba(255,255,255,0.55)" }} />
          ))}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: "6%" }}>
        <span style={{ height: 16, width: "58%", borderRadius: 5, background: "rgba(255,255,255,0.95)" }} />
        <span style={{ height: 8, width: "40%", borderRadius: 4, background: "rgba(255,255,255,0.62)" }} />
        <span
          style={{
            marginTop: 6,
            height: 26,
            width: 110,
            borderRadius: 999,
            background: "rgba(0,0,0,0.3)",
          }}
        />
      </div>
      <div style={{ marginTop: "auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {[0, 1].map((k) => (
          <span
            key={k}
            style={{
              height: 40,
              borderRadius: 10,
              background: "rgba(255,255,255,0.18)",
              border: "1px solid rgba(255,255,255,0.22)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
