import Link from "next/link";

import { WHY } from "~/content";
import { Reveal } from "./reveal";

/**
 * "Why Alvarez?" — the Elvira & Bernard story. Full version is a
 * dusk-scoped atmospheric card: ember sky gradient, a simple warm
 * porch silhouette (railing, two rocking chairs, string lights),
 * a serif pull-quote, and a small "E & B" monogram. Server component.
 */
export function WhyAlvarez() {
  return (
    <Reveal>
      <div
        className="grain relative overflow-hidden rounded-3xl border border-line bg-bg"
      >
        {/* ember-gradient dusk sky */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #2b2140 0%, #6e3b5c 45%, #c96f4a 78%, #e8955f 100%)",
          }}
        />
        {/* porch silhouette backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 260"
          className="absolute inset-x-0 bottom-0 h-[55%] w-full opacity-90"
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <linearGradient id="porch-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#241d33" stopOpacity="0" />
              <stop offset="100%" stopColor="#241d33" stopOpacity="0.92" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="800" height="260" fill="url(#porch-fade)" />
          {/* string lights */}
          <path
            d="M20 30 Q 400 90 780 30"
            fill="none"
            stroke="#e8955f"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          {[60, 160, 260, 360, 460, 560, 660, 740].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={30 + Math.sin(i) * 18 + 28}
              r="4"
              fill="#e8955f"
              opacity="0.85"
            />
          ))}
          {/* porch railing */}
          <rect x="0" y="190" width="800" height="8" fill="#241d33" />
          {Array.from({ length: 17 }).map((_, i) => (
            <rect
              key={i}
              x={20 + i * 46}
              y="150"
              width="8"
              height="48"
              fill="#241d33"
            />
          ))}
          <rect x="0" y="146" width="800" height="6" fill="#241d33" />
          {/* two rocking chairs, drawn in open side profile (stroke
              lines: back, seat, arm, leg, rocker) facing each other —
              deliberately NOT filled silhouettes, which read as
              headstones at a glance. */}
          <g
            stroke="#2a2438"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          >
            {/* left chair, facing right */}
            <path d="M176 226 L166 148" />
            <path d="M190 224 L181 156" />
            <path d="M180 198 L238 202" />
            <path d="M234 202 L230 226" />
            <path d="M184 176 L236 180" />
            <path d="M232 180 L230 200" />
            <path d="M150 232 q40 14 92 0" />
          </g>
          <g
            stroke="#2a2438"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          >
            {/* right chair, facing left */}
            <path d="M646 232 L656 146" />
            <path d="M632 230 L641 158" />
            <path d="M642 202 L580 206" />
            <path d="M584 206 L588 232" />
            <path d="M638 178 L582 184" />
            <path d="M586 184 L588 204" />
            <path d="M536 238 q48 16 110 0" />
          </g>
        </svg>

        <div className="relative mx-auto max-w-3xl px-6 py-16 md:px-12 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-moonmilk md:text-4xl">
            {WHY.headline}
          </h2>

          <blockquote className="font-display mt-8 border-t border-line-strong pt-6 text-xl leading-snug font-semibold text-moonmilk md:text-2xl">
            {WHY.pullQuote}
          </blockquote>

          <div className="mt-8 max-w-prose space-y-5 leading-relaxed text-lavender-ash">
            {WHY.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-4">
            <span
              aria-hidden="true"
              className="font-display flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-lavender-ash/50 text-sm font-semibold tracking-widest text-moonmilk"
            >
              E&amp;B
            </span>
            <p className="text-sm text-lavender-ash">Elvira &amp; Bernard Alvarez</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/**
 * Quiet home-page teaser — plain .card, one line, link to the full
 * story on /about#why-alvarez.
 */
export function WhyAlvarezTeaser() {
  return (
    <Reveal>
      <div className="card p-7 md:p-8">
        <p className="eyebrow">{WHY.eyebrow}</p>
        <p className="mt-3 max-w-lg leading-relaxed text-body">{WHY.teaser.line}</p>
        <Link
          href="/about#why-alvarez"
          className="mt-4 inline-block font-medium text-accent underline decoration-2 underline-offset-4 hover:text-accent-strong"
        >
          {WHY.teaser.cta} {"->"}
        </Link>
      </div>
    </Reveal>
  );
}
