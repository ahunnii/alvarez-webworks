import { StatCounter } from "./stat-counter";

/* ─────────────────────────────────────────────────────────
   ResultsBand — a stats row in the site's statement-band
   rhythm (see sections.tsx: big font-display semibold value +
   tiny mono uppercase label, top hairline rule per item).

   Server component. Each numeric value counts up when the band
   first scrolls into view via the tiny <StatCounter> client
   island; non-numeric ornaments (prefix like "≤", suffix, and
   any "s"/"%" trailing the number) render statically so values
   like "≤1s" or "100%+" parse gracefully — only the digits
   animate.

   No-JS / reduced-motion: the counter server-renders and shows
   the final value immediately (StatCounter starts at its final
   number and only resets when motion is allowed + it enters the
   viewport). Zero CLS: values occupy their final width from the
   first paint.
   ───────────────────────────────────────────────────────── */

export function ResultsBand({
  stats,
}: {
  stats: readonly { value: string; suffix?: string; label: string }[];
}) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
      {stats.map((stat, i) => {
        const parsed = parseStat(stat.value);
        return (
          <div
            key={`${stat.label}-${i}`}
            className="border-t border-line-strong pt-4"
          >
            <dd className="font-display text-3xl font-semibold text-fg md:text-4xl">
              {parsed ? (
                <StatCounter
                  prefix={parsed.prefix}
                  target={parsed.number}
                  decimals={parsed.decimals}
                  tail={parsed.tail}
                  suffix={stat.suffix ?? ""}
                />
              ) : (
                <>
                  {stat.value}
                  {stat.suffix ?? ""}
                </>
              )}
            </dd>
            <dt className="mt-1 font-display font-semibold text-[11px] tracking-[0.08em] text-muted-2 uppercase">
              {stat.label}
            </dt>
          </div>
        );
      })}
    </dl>
  );
}

/* Split a display value into a static prefix, the animatable
   number, and a static tail (unit letters etc). Returns null
   when there is no leading number to count (value renders as-is). */
function parseStat(
  value: string,
): { prefix: string; number: number; decimals: number; tail: string } | null {
  const m = value.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/s);
  if (!m) return null;
  const prefix = m[1] ?? "";
  const digits = m[2] ?? "";
  // A year ("2023") isn't a quantity: counting up to it is silly, and
  // toLocaleString would render it as "2,023". Show it as-is.
  if (/^(19|20)\d\d$/.test(digits)) return null;
  const tail = m[3] ?? "";
  const frac = digits.split(".")[1];
  const decimals = frac ? frac.length : 0;
  return { prefix, number: Number(digits), decimals, tail };
}
