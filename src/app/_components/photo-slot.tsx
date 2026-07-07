import Image from "next/image";

import { type Shot } from "~/content";

/**
 * Art-directed photo slot. With a real `src` it renders the photo;
 * until then it renders a placeholder styled as set-dressing — a
 * dusky gradient wash in a hairline frame (matching .card-outline),
 * a small chip-style corner label, and the shoot-direction text
 * demoted to a muted, bottom-aligned caption. Aspect controlled by
 * the parent via className (e.g. "aspect-[4/5]", "aspect-[21/9]").
 */
export function PhotoSlot({
  shot,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  shot: Shot;
  className?: string;
  sizes?: string;
}) {
  if (shot.src) {
    return (
      <div className={`relative overflow-hidden rounded border border-line ${className}`}>
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div className={`photo-slot ${className}`} role="img" aria-label={shot.alt}>
      <span className="photo-slot-tag chip chip-on-image" aria-hidden="true">
        Photo coming
      </span>
      <p
        className="photo-slot-caption font-sans text-xs leading-relaxed text-muted-2"
        aria-hidden="true"
      >
        {shot.direction}
      </p>
    </div>
  );
}
