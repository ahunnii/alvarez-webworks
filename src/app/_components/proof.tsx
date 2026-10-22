import { PROOF } from "~/content";
import { CountUp } from "./count-up";
import { Reveal } from "./reveal";

const SCORE_ROWS = [
  { key: "performance", label: "Performance" },
  { key: "accessibility", label: "Accessibility" },
  { key: "seo", label: "SEO" },
] as const;

/**
 * "Proof, not promises" — guarantees list + three score dials.
 * Scores are null until the post-launch audit; that state renders
 * an em-dash and a "measuring…" note instead of a fake number.
 */
export function ProofSection() {
  return (
    <div>
      <Reveal>
        <h2 className="font-display max-w-2xl text-3xl font-semibold text-fg md:text-4xl">
          {PROOF.headline}
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <Reveal>
          <ul className="space-y-3">
            {PROOF.guarantees.map((g) => (
              <li key={g} className="flex items-start gap-3 text-[15px] font-medium text-fg">
                <span className="mt-0.5 text-muted-2" aria-hidden="true">
                  ✓
                </span>
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid grid-cols-3 gap-4">
            {SCORE_ROWS.map((row) => {
              const value = PROOF.scores[row.key];
              return (
                <div
                  key={row.key}
                  className="card flex flex-col items-center gap-1 p-5 text-center"
                >
                  <p className="font-display font-semibold tabular-nums text-2xl text-fg">
                    {value === null ? (
                      <span aria-hidden="true">—</span>
                    ) : (
                      <CountUp value={value} prefix="" className="" />
                    )}
                  </p>
                  <p className="text-xs font-medium tracking-wide text-muted-2 uppercase">
                    {row.label}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-2">
            {PROOF.scores.performance === null &&
            PROOF.scores.accessibility === null &&
            PROOF.scores.seo === null
              ? `measuring — ${PROOF.note}`
              : PROOF.note}
            {PROOF.scores.verifiedDate ? ` Verified ${PROOF.scores.verifiedDate}.` : null}
          </p>
        </Reveal>
      </div>
    </div>
  );
}
