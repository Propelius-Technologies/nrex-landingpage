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
| The quote form shows no prices until you book | Standard, Next Day and Same Day prices appear as soon as a weight is picked. Postcodes are checked inline |
| Pricing tables are hidden on the Bulk and Same Day pages | Every weight and service in one plain table, with an inc/ex VAT switch |
| Long SEO text blocks and emoji icons | Eight short sections, each saying one thing |
| Contradictions ("24/7 support" vs 1-3h replies) | One source of truth in `src/content/nrex.ts` |

## v4: Quiet

v3 (the shipping-label design) had too many competing ideas: four type treatments, tape, stamps, barcodes, rotated objects and thirteen sections. v4 rebuilds the page around restraint, so the price and the one action are obvious.

- **One font, two weights.** Geist 400 for reading, 500 for headings, prices, labels and buttons. No bold, no capitals, no mono. Type scale: 13 / 15 / 17 / 20 / 28 / 40 / 56px.
- **One accent.** NREX green is used for actions, the selected service and the Next Day column only.
- **No shadows.** Surfaces are separated by a soft tint or a 1px hairline. Corners: 16px surfaces, 12px inputs, pill buttons.
- **Eight sections:** hero with quote, four facts, price table, how it works, what's included, business, questions, closing line. Cities moved to the footer, and "what can't I send" became a question.
- **Motion:** a short fade on first view. Nothing loops or bounces. `prefers-reduced-motion` is respected.
- **Dark mode** follows the system setting with the same rules.

## Structure

- `src/content/nrex.ts`: every price, limit, city, FAQ and photo. Edit rates here only.
- `src/components/sections/*`: one file per section, in page order in `src/app/page.tsx`.
- `src/components/ui/*`: SectionHead, Button, Logo and Reveal.

## Before launch

- Photos are hotlinked from NREX's CMS (Supabase storage, allowed in `next.config.ts`). Copy them into `/public` before going live.
- Swap the typographic wordmark in `ui/Logo.tsx` for the official NREX logo SVG.
- The Book, Track and Log in actions link to nrex.uk. Wire them to the real booking flow with the quote pre-filled.
- Confirm the "Is there anything I can't send?" answer against the official prohibited-items policy.
- The live site's Leeds and Edinburgh location pages return 404 (checked Dec 2026). Those cities link to `/our-locations` until the pages are fixed.
- The marketplace integration page on the live site mentions "Evri" and "Neuro" in its copy. Review it before launch.
