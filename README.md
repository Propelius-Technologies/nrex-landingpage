# NREX landing page redesign

A conversion-focused redesign of the [nrex.uk](https://nrex.uk) homepage.

**Stack:** Next.js 16 (App Router), React 19, Tailwind CSS 4, Motion, Lenis and Phosphor icons.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## What changed from the live site

| Live site | Redesign |
| --- | --- |
| The Individual / Business toggle does nothing | The Personal / Business switch changes the hero copy and reorders the page, so Business mode leads with bulk rates |
| The quote form shows no prices until you book | Standard, Next Day and Same Day prices appear as soon as a weight is picked. Postcodes are checked inline |
| Pricing tables are hidden on the Bulk and Same Day pages | A weight slider shows every service's price, with an inc/ex VAT switch and the full table one click away |
| Long SEO text blocks and emoji icons | Short sections, each built around one useful tool: hand-over options, a tracking timeline, a bulk calculator, a "Can I send it?" search and a coverage map |
| Contradictions ("24/7 support" vs 1-3h replies) | One source of truth in `src/content/nrex.ts` |

## v2: removing the "AI-generated" look

v1 used neon accents, eyebrow labels, card grids, several marquees, a fake 3D parcel and stacked decorative effects. v2 rebuilds the page under these rules:

- **One accent, one palette.** NREX brand green on cool neutrals, with a real dark mode via `prefers-color-scheme`. All colours are tokens in `globals.css`.
- **One radius system.** Containers 20px, nested surfaces 12px, interactive controls are pills.
- **Real photography.** NREX's own brand photos replace the illustrations and fake UI screenshots.
- **Cards only where elevation means something.** Lists, stats and inclusions use rules and whitespace.
- **Plain copy.** No eyebrows, no em dashes, short sentences and one label per action ("Get a price").
- **Restrained motion.** One marquee (the route strip), reveal-on-scroll and a tracking timeline that plays once. No scroll listeners, and `prefers-reduced-motion` is respected.
- **Accessible forms.** Labels sit above inputs, errors appear inline and live regions announce results.

## Structure

- `src/content/nrex.ts`: every price, limit, city, FAQ and photo. Edit rates here only.
- `src/lib/mode.tsx`: Personal / Business mode context.
- `src/components/sections/*`: one file per section. `Sections.tsx` sets the order for each mode.
- `src/components/ui/*`: Button, Logo and Reveal.

## Before launch

- Photos are hotlinked from NREX's CMS (Supabase storage, allowed in `next.config.ts`). Copy them into `/public` before going live.
- Swap the typographic wordmark in `ui/Logo.tsx` for the official NREX logo SVG.
- The Book, Track and Log in actions link to nrex.uk. Wire them to the real booking flow with the quote pre-filled.
- Confirm the "Can I send it?" list against the official prohibited-items policy.
- The live site's Leeds and Edinburgh location pages return 404 (checked Dec 2026). Those cities link to `/our-locations` until the pages are fixed.
- The marketplace integration page on the live site mentions "Evri" and "Neuro" in its copy. Review it before launch.
