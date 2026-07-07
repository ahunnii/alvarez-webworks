import Link from "next/link";

import { PROJECTS } from "~/content";
import { Reveal } from "../reveal";

/* ─────────────────────────────────────────────────────────
   MoreProjects — "Explore more projects" grid for the bottom of
   /work/[slug]. Reuses the homepage WorkGrid card treatment
   (card-outline, gradient art, chip-on-image tags, bottom-gradient
   title) but is scoped locally here since PROJECTS (the richer
   per-project model) isn't quite the same shape as HOME_WORK, and
   this grid always excludes the current project. Heading text is
   local per the build brief ("More from the desk") rather than
   reusing HOME.work.heading, which is homepage-specific copy.
   ───────────────────────────────────────────────────────── */
export function MoreProjects({ currentSlug }: { currentSlug: string }) {
  const others = PROJECTS.filter((p) => p.slug !== currentSlug);

  return (
    <section aria-labelledby="more-projects" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2
          id="more-projects"
          className="font-display font-semibold text-fg [font-size:clamp(2rem,4.5vw,2.8rem)] leading-[1.08]"
        >
          More from the desk
        </h2>
        <Link href="/work" className="pill-btn no-underline">
          See all projects
          <span aria-hidden="true">{"->"}</span>
        </Link>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 80}>
            <Link
              href={`/work/${p.slug}`}
              className="card-outline card-outline-hover group block overflow-hidden no-underline"
            >
              <div
                className="relative aspect-[4/3] w-full"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${p.art[0]}, ${p.art[1]})`,
                }}
                aria-hidden="true"
              >
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 2).map((t) => (
                    <span key={t} className="chip chip-on-image">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" />
                <h3 className="absolute bottom-3 left-4 right-4 font-display text-lg font-semibold text-fg group-hover:text-accent md:text-xl">
                  {p.title}
                </h3>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default MoreProjects;
