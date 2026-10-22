import Image from "next/image";

import { type Shot } from "~/content";

/**
 * Art-directed photo slot. With a real `src` it renders the photo;
 * until one exists it renders nothing — an unshot photo never ships
 * as a visible placeholder. Aspect controlled by the parent via
 * className (e.g. "aspect-[4/5]", "aspect-[21/9]").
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
  if (!shot.src) return null;
  return (
    <div className={`relative overflow-hidden rounded-xl border border-line ${className}`}>
      <Image src={shot.src} alt={shot.alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
