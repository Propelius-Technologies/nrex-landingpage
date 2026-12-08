# NREX landing page redesign

A conversion-focused redesign of the [nrex.uk](https://nrex.uk) homepage, built the same way as the PTTR1 landing page.

**Stack:** Next.js 16 (App Router), React 19, Tailwind CSS 4, Motion and Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## What changed from the live site

| Live site | Redesign |
| --- | --- |
| The Individual / Business toggle does nothing | The toggle (Personal / Business) changes the hero copy and moves the Business section to the top of the page |
| The quote form shows no prices until you book | Prices for Standard, Next Day and Same Day appear as soon as a size is picked, with Cheapest / Best value / Fastest labels |
| Pricing tables are hidden on the Bulk and Same Day pages | A weight slider shows the price for each service, with an inc/ex VAT switch and the full table |
| Long SEO text blocks and emoji icons | Short sections, each with one interactive element: a step-by-step demo of the three ways to send, a tracking demo, a savings calculator, a "Can I send it?" search and a coverage map |
| Contradictions ("24/7 support" vs 1–3h replies, "Get early access" on a live product) | One source of truth in `src/content/nrex.ts` |
| Generic stock photos | A CSS-3D NREX parcel built around the brand's existing green tape |

## Structure

- `src/content/nrex.ts`: every price, limit, city and FAQ. Edit rates here only.
- `src/lib/mode.tsx`: Personal / Business mode context.
- `src/components/*`: one file per section. `Sections.tsx` sets the section order for each mode.

## Design system (`src/app/globals.css`)

- **Colours:** forest greens for dark sections, warm paper/kraft for light sections, and one loud accent (volt `#c8f56a`) kept for prices and primary actions. The brand green `#14793F` is kept unchanged.
- **Type:** Bricolage Grotesque for display (already the live site's heading font), Geist for body text, Geist Mono for labels and tracking numbers.
- **Motif:** NREX tape (`.tape`), used for marquees, the 3D parcel and price-slider boxes.

## Before launch

- Swap the typographic wordmark in `ui/Brand.tsx` for the official NREX logo SVG.
- The Book and Log in buttons link to nrex.uk. Wire them to the real booking flow with the quote pre-filled.
- Confirm the "Can I send it?" list against the official prohibited-items policy.
- The live site's Leeds and Edinburgh location pages return 404 (checked Dec 2026). Those cities link to `/our-locations` until they're fixed.
- The marketplace integration page on the live site mentions "Evri" and "Neuro" in its copy. Review that before launch.
