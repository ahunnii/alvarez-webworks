"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { AUDIO } from "~/content";

/**
 * Fixed lofi music player — cassette-styled, off by default.
 *
 * - Never autoplays. The HTMLAudioElement is created lazily on first play.
 * - Persists { track, volume, collapsed } to localStorage under "aw-audio".
 *   "playing" is never persisted — every page load starts silent.
 * - Track 0 is rain ambience (loops). Tracks 1+ are lofi music that
 *   auto-advance (wrapping back to track 1, never back to rain).
 */

const STORAGE_KEY = "aw-audio";

type StoredPrefs = {
  track: number;
  volume: number;
  collapsed: boolean;
};

const DEFAULT_PREFS: StoredPrefs = {
  /* Track 1, not 0: track 0 is the rain-ambience slot, which is still
     a silent placeholder file — first-time listeners (including via
     the hero desk radio) should hear actual music. Restore to 0 once
     rain-loop.mp3 is a real recording, if rain-first feels right. */
  track: 1,
  volume: 0.6,
  collapsed: true,
};

function readStoredPrefs(): StoredPrefs | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const p = parsed as Partial<StoredPrefs>;
    return {
      track: typeof p.track === "number" ? p.track : DEFAULT_PREFS.track,
      volume:
        typeof p.volume === "number" ? p.volume : DEFAULT_PREFS.volume,
      collapsed:
        typeof p.collapsed === "boolean"
          ? p.collapsed
          : DEFAULT_PREFS.collapsed,
    };
  } catch {
    return null;
  }
}

function writeStoredPrefs(prefs: StoredPrefs) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    /* storage unavailable — prefs just won't persist this session */
  }
}

/** Defensive access — AUDIO's exact shape lands via a parallel content.ts pass. */
const TRACKS: ReadonlyArray<{
  id: string;
  title: string;
  artist: string;
  src: string;
  license?: string;
}> = Array.isArray(AUDIO) ? AUDIO : [];

const trackCount = TRACKS.length;

export function LofiPlayer() {
  // SSR-safe initial render: collapsed pill, nothing read from storage yet.
  const [hydrated, setHydrated] = useState(false);
  const [collapsed, setCollapsed] = useState(true);
  const [trackIndex, setTrackIndex] = useState(DEFAULT_PREFS.track);
  const [volume, setVolume] = useState(0.6);
  const [playing, setPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackIndexRef = useRef(trackIndex);
  trackIndexRef.current = trackIndex;

  // Restore persisted (non-playing) prefs once, client-only.
  useEffect(() => {
    const stored = readStoredPrefs();
    if (stored) {
      setCollapsed(stored.collapsed);
      setVolume(
        Number.isFinite(stored.volume)
          ? Math.min(1, Math.max(0, stored.volume))
          : DEFAULT_PREFS.volume,
      );
      if (trackCount > 0) {
        setTrackIndex(
          ((stored.track % trackCount) + trackCount) % trackCount,
        );
      }
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist prefs (never "playing") whenever they change, after hydration.
  useEffect(() => {
    if (!hydrated) return;
    writeStoredPrefs({ track: trackIndex, volume, collapsed });
  }, [hydrated, trackIndex, volume, collapsed]);

  // Keep <audio> volume in sync.
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const currentTrack = trackCount > 0 ? TRACKS[trackIndex] : undefined;

  const advanceTrack = useCallback(() => {
    if (trackCount <= 1) return;
    // Track 0 is rain (loops, never auto-advances here since loop=true
    // means "ended" won't fire for it). Music tracks cycle 1 -> 2 -> 3 -> 1.
    const current = trackIndexRef.current;
    const next = current <= 0 || current >= trackCount - 1 ? 1 : current + 1;
    setTrackIndex(trackCount > 1 ? next : 0);
  }, []);

  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    const el = new Audio();
    el.preload = "none";
    el.addEventListener("ended", () => {
      advanceTrack();
    });
    el.addEventListener("pause", () => {
      setPlaying(false);
    });
    el.addEventListener("play", () => {
      setPlaying(true);
    });
    audioRef.current = el;
    return el;
  }, [advanceTrack]);

  const loadTrack = useCallback(
    (index: number, el: HTMLAudioElement) => {
      const track = TRACKS[index];
      if (!track) return;
      el.loop = index === 0;
      el.volume = volume;
      el.preload = "none";
      el.src = track.src;
    },
    [volume],
  );

  const play = useCallback(() => {
    if (trackCount === 0) return;
    const el = ensureAudio();
    if (!el.src) {
      loadTrack(trackIndexRef.current, el);
    }
    el.play()
      .then(() => {
        setPlaying(true);
        if (
          typeof navigator !== "undefined" &&
          "mediaSession" in navigator &&
          currentTrack
        ) {
          try {
            navigator.mediaSession.metadata = new MediaMetadata({
              title: currentTrack.title,
              artist: currentTrack.artist,
              album: "Alvarez Webworks — Lofi Player",
            });
            navigator.mediaSession.playbackState = "playing";
          } catch {
            /* MediaMetadata unsupported — ignore */
          }
        }
      })
      .catch(() => {
        // Autoplay/policy rejection — stay in paused UI state.
        setPlaying(false);
      });
  }, [ensureAudio, loadTrack, currentTrack]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setPlaying(false);
    if (typeof navigator !== "undefined" && "mediaSession" in navigator) {
      try {
        navigator.mediaSession.playbackState = "paused";
      } catch {
        /* ignore */
      }
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (playing) {
      pause();
    } else {
      play();
    }
  }, [playing, pause, play]);

  const goToTrack = useCallback(
    (index: number) => {
      if (trackCount === 0) return;
      const normalized = ((index % trackCount) + trackCount) % trackCount;
      setTrackIndex(normalized);
      const el = audioRef.current;
      if (el) {
        const wasPlaying = playing;
        loadTrack(normalized, el);
        if (wasPlaying) {
          el.play().catch(() => setPlaying(false));
        }
      }
    },
    [loadTrack, playing],
  );

  const nextTrack = useCallback(() => {
    if (trackCount === 0) return;
    // Music tracks (1..n-1) cycle among themselves; rain (0) advances to
    // the first music track if available.
    const current = trackIndexRef.current;
    const next =
      current <= 0
        ? trackCount > 1
          ? 1
          : 0
        : current >= trackCount - 1
          ? trackCount > 1
            ? 1
            : 0
          : current + 1;
    goToTrack(next);
  }, [goToTrack]);

  const prevTrack = useCallback(() => {
    if (trackCount === 0) return;
    const current = trackIndexRef.current;
    const prev =
      current <= 1 ? (trackCount > 1 ? trackCount - 1 : 0) : current - 1;
    goToTrack(prev);
  }, [goToTrack]);

  // Media Session action handlers (feature-checked).
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) {
      return;
    }
    try {
      navigator.mediaSession.setActionHandler("play", () => play());
      navigator.mediaSession.setActionHandler("pause", () => pause());
      navigator.mediaSession.setActionHandler("previoustrack", () =>
        prevTrack(),
      );
      navigator.mediaSession.setActionHandler("nexttrack", () => nextTrack());
    } catch {
      /* unsupported actions — ignore */
    }
    return () => {
      try {
        navigator.mediaSession.setActionHandler("play", null);
        navigator.mediaSession.setActionHandler("pause", null);
        navigator.mediaSession.setActionHandler("previoustrack", null);
        navigator.mediaSession.setActionHandler("nexttrack", null);
      } catch {
        /* ignore */
      }
    };
  }, [play, pause, prevTrack, nextTrack]);

  // Be polite on pagehide — pause, but never on mere tab switch.
  useEffect(() => {
    function handlePageHide() {
      audioRef.current?.pause();
      setPlaying(false);
    }
    window.addEventListener("pagehide", handlePageHide);
    return () => window.removeEventListener("pagehide", handlePageHide);
  }, []);

  // ── Remote-control event bridge ──────────────────────────────
  // Other UI (e.g. the desk-radio decor in the hero) is a REMOTE for
  // this single player — it never creates its own <audio>. It asks
  // us to toggle via "aw:lofi-toggle" (exact same code path as our
  // own play/pause button), and listens for "aw:lofi-state" to learn
  // the current playing state. Dispatch on every change, from ANY
  // source, plus once on mount so late subscribers sync immediately.
  useEffect(() => {
    function handleToggle() {
      togglePlay();
    }
    window.addEventListener("aw:lofi-toggle", handleToggle);
    return () => window.removeEventListener("aw:lofi-toggle", handleToggle);
  }, [togglePlay]);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("aw:lofi-state", { detail: { playing } }),
    );
  }, [playing]);

  const isRainOnly = trackCount > 0 && trackIndex === 0;

  return (
    <div
      role="region"
      aria-label="Lo-fi music player"
      className="fixed bottom-4 left-4 z-40"
      style={{
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        paddingLeft: "env(safe-area-inset-left, 0px)",
      }}
    >
      {collapsed ? (
        <button
          type="button"
          aria-label="Open lofi player"
          aria-expanded={false}
          onClick={() => setCollapsed(false)}
          className="frosted flex h-11 min-w-11 items-center gap-2 rounded-full px-3 text-fg shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5"
        >
          <CassetteGlyph playing={playing} size={22} />
          {playing ? <EqualizerBars /> : null}
        </button>
      ) : (
        <div
          className="frosted w-[260px] rounded-2xl p-3 text-fg shadow-[var(--shadow-card)]"
          aria-expanded={true}
        >
          <div className="mb-2 flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <CassetteGlyph playing={playing} size={30} />
              <div className="min-w-0">
                <p className="truncate font-mono text-[11px] leading-tight text-fg">
                  {currentTrack?.title ?? "No tracks yet"}
                </p>
                <p className="truncate font-mono text-[11px] leading-tight text-muted-2">
                  {currentTrack?.artist ?? "—"}
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Collapse lofi player"
              aria-expanded={true}
              onClick={() => setCollapsed(true)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-2 transition-colors hover:text-fg"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M1 1l12 12M13 1L1 13" />
              </svg>
            </button>
          </div>

          {isRainOnly ? (
            <p className="mb-2 font-mono text-[11px] leading-tight text-muted-2">
              rain only — add music with ▸
            </p>
          ) : null}

          <div className="mb-2 flex items-center justify-center gap-1">
            <TransportButton label="Previous track" onClick={prevTrack} disabled={trackCount <= 1}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4 3v10h1.5V9.1l6 3.9V3l-6 3.9V3H4z" />
              </svg>
            </TransportButton>
            <TransportButton
              label={playing ? "Pause" : "Play"}
              onClick={togglePlay}
              aria-pressed={playing}
              disabled={trackCount === 0}
              primary
            >
              {playing ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <rect x="3.5" y="2.5" width="3.2" height="11" />
                  <rect x="9.3" y="2.5" width="3.2" height="11" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M4 2.5v11l9-5.5-9-5.5z" />
                </svg>
              )}
            </TransportButton>
            <TransportButton label="Next track" onClick={nextTrack} disabled={trackCount <= 1}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M12 3v10h-1.5V9.1l-6 3.9V3l6 3.9V3H12z" />
              </svg>
            </TransportButton>
          </div>

          <label className="flex items-center gap-2 px-1">
            <span className="sr-only">Volume</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              aria-hidden="true"
              className="shrink-0 text-muted-2"
            >
              <path d="M2 6h2.5L8 3v10L4.5 10H2V6z" fill="currentColor" stroke="none" />
              <path d="M11 5.5a4 4 0 0 1 0 5" strokeLinecap="round" />
            </svg>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              aria-label="Volume"
              onChange={(e) => setVolume(Number(e.target.value))}
              className="h-1 w-full flex-1 cursor-pointer appearance-none rounded-full bg-line accent-accent"
            />
          </label>
        </div>
      )}
    </div>
  );
}

function TransportButton({
  label,
  onClick,
  children,
  disabled,
  primary,
  ...rest
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  primary?: boolean;
  "aria-pressed"?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
        primary
          ? "bg-accent/10 text-accent hover:bg-accent/20"
          : "text-fg hover:bg-fg/10"
      }`}
      {...rest}
    >
      {children}
    </button>
  );
}

function CassetteGlyph({
  playing,
  size,
}: {
  playing: boolean;
  size: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 22"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="20.5"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <rect x="4" y="4" width="24" height="7" rx="1" stroke="currentColor" strokeWidth="1" fill="none" />
      <g className={playing ? "reel-spin" : undefined} style={{ transformOrigin: "10px 15.5px" }}>
        <circle cx="10" cy="15.5" r="3.4" stroke="currentColor" strokeWidth="1.1" fill="none" />
        <circle cx="10" cy="15.5" r="1" fill="currentColor" />
      </g>
      <g className={playing ? "reel-spin" : undefined} style={{ transformOrigin: "22px 15.5px" }}>
        <circle cx="22" cy="15.5" r="3.4" stroke="currentColor" strokeWidth="1.1" fill="none" />
        <circle cx="22" cy="15.5" r="1" fill="currentColor" />
      </g>
      <path d="M13 15.5h6" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function EqualizerBars() {
  return (
    <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
      <span className="eq-bar w-[2px] bg-accent" />
      <span className="eq-bar w-[2px] bg-accent" />
      <span className="eq-bar w-[2px] bg-accent" />
      <style>{`
        .eq-bar { animation: eq-bounce 0.9s ease-in-out infinite; }
        .eq-bar:nth-child(1) { height: 40%; animation-delay: 0ms; }
        .eq-bar:nth-child(2) { height: 100%; animation-delay: 150ms; }
        .eq-bar:nth-child(3) { height: 65%; animation-delay: 300ms; }
        @keyframes eq-bounce {
          0%, 100% { transform: scaleY(0.4); }
          50% { transform: scaleY(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .eq-bar { animation: none; display: none; }
        }
      `}</style>
    </span>
  );
}

export default LofiPlayer;
