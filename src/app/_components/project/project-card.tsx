import Link from "next/link";

import { PROJECTS } from "~/content";

/* ─────────────────────────────────────────────────────────
   ProjectCard — the one work card used by the homepage WorkGrid,
   the /work index grid and MoreProjects (card-outline, 4:3 art,
   chip-on-image tags, bottom-gradient title).

   Cover treatment: the project's own gradient stays the card's
   background, and when the project has a real screenshot its first
   desktop shot sits on top in a small browser frame, sliding in
   from the bottom-right and cropped by the card edge. The gradient
   carries the colour, so plain black-and-white sites still read as
   intentional and the grid stays consistent; projects without a
   screenshot simply show the gradient alone. Decorative
   (aria-hidden) — the title carries the meaning.
   ───────────────────────────────────────────────────────── */

/* Path of the first screen with a real screenshot, if any. `screens`
   is a union of per-project literal tuples, so widen it before
   reading `src`. */
export function coverForSlug(slug: string): string | null {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return null;
  const screens = project.screens as readonly { src?: string }[];
  return screens.find((s) => s.src)?.src ?? null;
}

export function ProjectCard({
  href,
  title,
  tags,
  art,
  cover,
}: {
  href: string;
  title: string;
  tags: readonly string[];
  art: readonly [string, string];
  cover: string | null;
}) {
  return (
    <Link
      href={href}
      className="card-outline card-outline-hover group block overflow-hidden no-underline"
    >
      <div
        className="relative aspect-[4/3] w-full overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, ${art[0]}, ${art[1]})`,
        }}
        aria-hidden="true"
      >
        {/* framed screenshot — overhangs the right and bottom edges;
            nudges up a touch on hover */}
        {cover && (
          <div className="browser-frame absolute top-[22%] left-[12%] w-[100%] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none">
            <div className="browser-bar !gap-1 !px-2.5 !py-1.5">
              <span className="browser-dot !h-1.5 !w-1.5" />
              <span className="browser-dot !h-1.5 !w-1.5" />
              <span className="browser-dot !h-1.5 !w-1.5" />
            </div>
            <img
              src={cover}
              alt=""
              width={1440}
              height={900}
              loading="lazy"
              className="block aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        )}

        {/* tags top-left */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {tags.slice(0, 2).map((t) => (
            <span key={t} className="chip chip-on-image">
              {t}
            </span>
          ))}
        </div>
        {/* bottom gradient for title legibility */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" />
        {/* title bottom-left */}
        <h3 className="absolute bottom-3 left-4 right-4 font-display text-lg font-semibold text-fg group-hover:text-accent md:text-xl">
          {title}
        </h3>
      </div>
    </Link>
  );
}
