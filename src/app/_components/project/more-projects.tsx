import Link from "next/link";

import { PROJECTS } from "~/content";
import { Reveal } from "../reveal";
import { coverForSlug, ProjectCard } from "./project-card";

/* ─────────────────────────────────────────────────────────
   MoreProjects — "Explore more projects" grid for the bottom of
   /work/[slug], using the shared ProjectCard (project-card.tsx).
   This grid always excludes the current project. Heading text is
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
        <Link href="/work" className="soft-btn no-underline">
          See all projects
          <span aria-hidden="true">{"->"}</span>
        </Link>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 80}>
            <ProjectCard
              href={`/work/${p.slug}`}
              title={p.title}
              tags={p.tags}
              art={p.art}
              cover={coverForSlug(p.slug)}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default MoreProjects;
