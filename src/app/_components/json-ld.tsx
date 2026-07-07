import { type JsonLdObject } from "~/lib/schema";

/**
 * Renders one or more JSON-LD blocks as <script type="application/ld+json">.
 * Server component — no client JS involved. Safe here because every value
 * comes from our own typed builders in src/lib/schema.ts, never from
 * unsanitized user input.
 */
export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, i) => (
        <script
          // eslint-disable-next-line react/no-array-index-key
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
