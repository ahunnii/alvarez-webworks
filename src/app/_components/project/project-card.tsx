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

   href: null renders a coming-soon card (an unlaunched client site
   with no detail page yet): not a link, no hover state, a COMING
   SOON chip ahead of the tags, a muted gradient, and an empty
   dashed browser frame where the screenshot would sit.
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
  href: string | null;
  title: string;
  tags: readonly string[];
  art: readonly [string, string];
  cover: string | null;
}) {
  const chips = href
    ? tags.slice(0, 2)
    : ["COMING SOON", ...tags.slice(0, 1)];
  const artwork = (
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

      {/* coming soon — muted gradient + an empty dashed "wireframe"
          of the browser frame, in the same spot a screenshot sits */}
      {!href && (
        <>
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute top-[22%] left-[12%] w-full rounded-xl border border-dashed border-white/30">
            <div className="flex gap-1 border-b border-dashed border-white/25 px-2.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full border border-white/40" />
              <span className="h-1.5 w-1.5 rounded-full border border-white/40" />
              <span className="h-1.5 w-1.5 rounded-full border border-white/40" />
            </div>
            <div className="flex aspect-[16/10] flex-col gap-2.5 p-[6%]">
              <span className="h-3 w-2/5 rounded bg-white/12" />
              <span className="h-2 w-3/5 rounded bg-white/8" />
              <span className="h-2 w-1/2 rounded bg-white/8" />
            </div>
          </div>
        </>
      )}

      {/* tags top-left */}
      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
        {chips.map((t) => (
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
  );

  // The artwork (title included) is aria-hidden, so each card names
  // itself for screen readers.
  if (!href) {
    return (
      <div className="card-outline block overflow-hidden">
        <span className="sr-only">{`${title} — coming soon`}</span>
        {artwork}
      </div>
    );
  }
  return (
    <Link
      href={href}
      aria-label={title}
      className="card-outline card-outline-hover group block overflow-hidden no-underline"
    >
      {artwork}
    </Link>
  );
}
