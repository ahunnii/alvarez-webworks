# Alvarez Webworks — Platform

Marketing site built on the T3 stack: Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · tRPC 11.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Design system

Tokens live in `src/styles/globals.css` under `@theme` — dark "void" surfaces, phosphor-green accent, IBM Plex Mono + Space Grotesk (self-hosted via @fontsource). Terminal motifs (boot sequence, scanlines, block cursors, `> labels`) are decorative-only: all respect `prefers-reduced-motion`, are `aria-hidden`, and degrade cleanly without JS.

## Structure

```
src/app/page.tsx                  — homepage, assembles the section components
src/app/services/page.tsx         — services hub (cards linking to each service)
src/app/services/[slug]/page.tsx  — one statically-generated page per service (hero, body, includes, FAQ)
src/app/pricing/page.tsx          — pricing tiers + care plan
src/app/work/page.tsx             — project walkthrough timeline
src/app/about/page.tsx            — about the owner
src/app/contact/page.tsx          — contact info + contact form
src/app/sitemap.ts                — sitemap.xml (all routes incl. service slugs)
src/app/robots.ts                 — robots.txt
src/app/_components/              — nav, hero (boot sequence), sections, contact form, footer
src/server/api/routers/contact.ts — contact form mutation (currently logs; wire to email later)
```

## TODO before launch

- [ ] Wire `contact.submit` to real email delivery (e.g., Resend) or DB storage
- [ ] Replace placeholder case studies in `sections.tsx` (`WORK` array)
- [ ] Real favicon / OG image
- [ ] Set the production domain in `layout.tsx` `metadataBase`
- [ ] Replace placeholder phone number in `src/content.ts`
- [ ] Replace portrait placeholder `/public/andrew.jpg`
- [ ] Shoot the photo list in `src/content.ts` (`SHOTS`) and drop files in `/public/photos/`
- [ ] Note: `npm run build` inside the Cowork sandbox hits a harmless EPERM at the final cache step (mount quirk); it builds clean on a normal machine. Stray `.next-old-*` dirs can be deleted.
