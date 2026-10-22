"use client";

import { useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────
   DeviceGallery — a browser-frame viewer with a device toggle.

   Two controls:
     • a segmented control of three real <button>s (PHONE /
       TABLET / DESKTOP) — aria-pressed on the active one, roving
       arrow-key navigation within the group, mono uppercase
       labels. Picking a preset animates the frame's max-width
       via a CSS width transition (killed under reduced motion).
     • prev / next round pills (‹ ›) to switch screens, with
       aria-labels and disabled states at the ends, and the
       current screen label shown between them.

   Each screen renders as an art-directed gradient "screenshot":
   an abstract page skeleton (header bar, hero block, text lines)
   built from the screen's two art colours, so it reads as a
   website — not a colour blob — inside a browser chrome frame
   (traffic-light dots + URL bar, using the global .browser-frame
   language).

   Screens that carry a real screenshot (`src`, plus an optional
   tall `phoneSrc` used under the PHONE preset) render the image
   instead, and the URL bar shows the real `host` + `path`.

   No-JS: the component server-renders (SSR of this client island
   still produces markup) showing the FIRST screen at DESKTOP
   width; buttons are inert without hydration but the frame and
   skeleton are fully visible. Zero CLS — the stage reserves a
   fixed aspect height and the frame is centred within it.
   Keyboard operable end-to-end.
   ───────────────────────────────────────────────────────── */

type Screen = {
  id: string;
  label: string;
  art: readonly [string, string];
  src?: string;
  phoneSrc?: string;
  alt?: string;
  path?: string;
};

const PRESETS = [
  { id: "phone", label: "Phone", maxWidth: 300 },
  { id: "tablet", label: "Tablet", maxWidth: 520 },
  { id: "desktop", label: "Desktop", maxWidth: 860 },
] as const;

export function DeviceGallery({
  screens,
  host,
}: {
  screens: readonly Screen[];
  host?: string | null;
}) {
  const [preset, setPreset] = useState(2); // desktop by default
  const [index, setIndex] = useState(0);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = PRESETS[preset] ?? PRESETS[2];
  const screen = screens[index] ?? screens[0];

  function onPresetKeyDown(e: React.KeyboardEvent, i: number) {
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % PRESETS.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (i - 1 + PRESETS.length) % PRESETS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = PRESETS.length - 1;
    else return;
    e.preventDefault();
    setPreset(next);
    btnRefs.current[next]?.focus();
  }

  if (!screen) return null;

  return (
    <div className="device-gallery">
      {/* device toggle — segmented control of real buttons */}
      <div
        role="group"
        aria-label="Device width"
        className="mb-5 inline-flex rounded-xl border border-line-strong p-1"
      >
        {PRESETS.map((p, i) => {
          const on = i === preset;
          return (
            <button
              key={p.id}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              type="button"
              aria-pressed={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setPreset(i)}
              onKeyDown={(e) => onPresetKeyDown(e, i)}
              className={`seg-btn font-display font-semibold text-[0.66rem] tracking-[0.08em] uppercase ${
                on ? "seg-on text-fg" : "text-muted-2"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* stage — reserves height, centres the frame */}
      <div className="device-stage">
        <div
          className="device-frame browser-frame mx-auto"
          style={{ maxWidth: active.maxWidth }}
        >
          <div className="browser-bar" aria-hidden="true">
            <span className="browser-dot" />
            <span className="browser-dot" />
            <span className="browser-dot" />
            <span className="browser-url">
              {screen.src && host
                ? `${host}/${screen.path ?? ""}`
                : `yoursite.com/${screen.id}`}
            </span>
          </div>
          {screen.src ? (
            <ScreenImage screen={screen} phone={active.id === "phone"} />
          ) : (
            <ScreenArt screen={screen} />
          )}
        </div>
      </div>

      {/* screen switcher — prev / next pills + label */}
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          className="round-nav soft-btn"
          aria-label="Previous screen"
          disabled={index === 0}
          onClick={() => setIndex((n) => Math.max(0, n - 1))}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <p className="min-w-[8rem] text-center font-display font-semibold text-[0.68rem] tracking-[0.1em] text-muted-2 uppercase">
          {screen.label}
          <span className="ml-2 text-muted-2/70">
            {index + 1}/{screens.length}
          </span>
        </p>
        <button
          type="button"
          className="round-nav soft-btn"
          aria-label="Next screen"
          disabled={index >= screens.length - 1}
          onClick={() => setIndex((n) => Math.min(screens.length - 1, n + 1))}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <style>{`
        .device-gallery .seg-btn {
          border: 0;
          background: transparent;
          border-radius: var(--radius-tag);
          padding: 0.4rem 0.9rem;
          cursor: pointer;
          transition: color 0.2s ease, background-color 0.2s ease;
        }
        .device-gallery .seg-on {
          background: color-mix(in srgb, var(--fg) 10%, transparent);
        }
        .device-gallery .device-stage {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 420px;
        }
        .device-gallery .device-frame {
          width: 100%;
          transition: max-width 0.45s cubic-bezier(0.22, 0.61, 0.36, 1);
        }
        .device-gallery .device-screen {
          aspect-ratio: 16 / 10;
          width: 100%;
        }
        /* real paths can be long — keep the URL bar to one line */
        .device-gallery .browser-url {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .device-gallery .device-img {
          display: block;
          object-fit: cover;
          object-position: top;
        }
        /* phone shots are 390×844; crop to 9/16 (top-aligned) so the
           stage doesn't balloon when switching to the PHONE preset */
        .device-gallery .device-img-phone {
          width: 100%;
          height: auto;
          aspect-ratio: 9 / 16;
        }
        .device-gallery .round-nav {
          width: 2.5rem;
          height: 2.5rem;
          padding: 0;
          justify-content: center;
          font-size: 1.1rem;
          line-height: 1;
        }
        .device-gallery .round-nav:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        .device-gallery .round-nav:disabled:hover {
          border-color: var(--line-strong);
          color: var(--fg);
        }
        @media (prefers-reduced-motion: reduce) {
          .device-gallery .device-frame,
          .device-gallery .seg-btn {
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}

/* A real screenshot. Under the PHONE preset a tall phone shot is
   used (cropped to 9/16 from the top) when there is one; otherwise the
   desktop shot fills the usual 16/10 screen, top-aligned. */
function ScreenImage({ screen, phone }: { screen: Screen; phone: boolean }) {
  if (phone && screen.phoneSrc) {
    return (
      <img
        key={screen.phoneSrc}
        src={screen.phoneSrc}
        alt={screen.alt ?? ""}
        width={780}
        height={1688}
        loading="lazy"
        className="device-img device-img-phone"
      />
    );
  }
  return (
    <img
      key={screen.src}
      src={screen.src}
      alt={screen.alt ?? ""}
      width={1440}
      height={900}
      loading="lazy"
      className="device-screen device-img"
    />
  );
}

/* An abstract page skeleton drawn from the screen's two art
   colours — header bar, hero block, text lines — so it reads as a
   website screenshot. Purely decorative (aria-hidden). */
function ScreenArt({ screen }: { screen: Screen }) {
  const [c1, c2] = screen.art;
  return (
    <div
      aria-hidden="true"
      className="device-screen"
      style={{
        background: `linear-gradient(160deg, ${c1} 0%, ${mix(c1, c2, 0.5)} 55%, ${c2} 100%)`,
        padding: "clamp(10px, 2.5%, 20px)",
        display: "flex",
        flexDirection: "column",
        gap: "clamp(8px, 2%, 16px)",
      }}
    >
      {/* header bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            height: 10,
            width: "26%",
            borderRadius: 3,
            background: "rgba(255,255,255,0.9)",
          }}
        />
        <span style={{ display: "flex", gap: 6 }}>
          {[0, 1, 2].map((k) => (
            <span
              key={k}
              style={{ height: 6, width: 22, borderRadius: 3, background: "rgba(255,255,255,0.55)" }}
            />
          ))}
        </span>
      </div>

      {/* hero block */}
      <div
        style={{
          borderRadius: 8,
          background: "rgba(255,255,255,0.16)",
          border: "1px solid rgba(255,255,255,0.22)",
          padding: "clamp(10px, 3%, 22px)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <span style={{ height: 14, width: "62%", borderRadius: 4, background: "rgba(255,255,255,0.92)" }} />
        <span style={{ height: 8, width: "44%", borderRadius: 4, background: "rgba(255,255,255,0.6)" }} />
        <span
          style={{
            marginTop: 6,
            height: 22,
            width: 96,
            borderRadius: 999,
            background: "rgba(0,0,0,0.28)",
          }}
        />
      </div>

      {/* text lines + card row */}
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {["92%", "80%", "68%"].map((w) => (
          <span key={w} style={{ height: 6, width: w, borderRadius: 3, background: "rgba(255,255,255,0.42)" }} />
        ))}
      </div>
      <div style={{ marginTop: "auto", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
        {[0, 1, 2].map((k) => (
          <span
            key={k}
            style={{
              height: 34,
              borderRadius: 6,
              background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.18)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* Blend two hex/CSS colours for the gradient midpoint. Falls back
   to the first colour if a value isn't a parseable #rrggbb. */
function mix(a: string, b: string, t: number): string {
  const pa = hex(a);
  const pb = hex(b);
  if (!pa || !pb) return a;
  const r = Math.round(pa[0] + (pb[0] - pa[0]) * t);
  const g = Math.round(pa[1] + (pb[1] - pa[1]) * t);
  const bl = Math.round(pa[2] + (pb[2] - pa[2]) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function hex(c: string): [number, number, number] | null {
  const m = c.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m || !m[1]) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
