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

## v3: the shipping-label design

v2 removed the AI tells but ended up plain. v3 gives the page one idea that only a courier can own: **every block is a piece of parcel paperwork**, laid on a cool warehouse-grey floor.

- **Materials:** white label paper with ruled fields, NREX green tape, barcodes, rubber stamps and tear-off tickets.
- **The quote form is a real label.** From/To, weight and service are its fields, the service code prints in the corner and the barcode reprints as you type.
- **Moments that reward interaction:**
  - Prices roll when the weight changes.
  - The tracking label gets stamped DELIVERED.
  - "Can I send it?" stamps ACCEPTED, CONDITIONS or REFUSED.
  - The bulk calculator prints as a dispatch manifest with a double-ruled saving.
- **Type:** one family. Geist bold with tight tracking for headings and prices, Geist Mono for field names and tracking numbers, and Geist for sentences. Capitals only on stamps and tape, where real labels print them.
- **Rules kept from v2:**
  - NREX green is the only accent. Red appears only on a REFUSED stamp and on form errors.
  - One radius system: 10px die-cut labels and photos, 6px controls.
  - One marquee (the route tape), no eyebrows, no em dashes and one CTA label per action.
  - `prefers-reduced-motion` is respected.
- **Dark mode:** the floor goes dark and the labels stay paper-white, because they are physical objects.

## Structure

- `src/content/nrex.ts`: every price, limit, city, FAQ and photo. Edit rates here only.
- `src/lib/mode.tsx`: Personal / Business mode context.
- `src/components/sections/*`: one file per section. `Sections.tsx` sets the order for each mode.
- `src/components/ui/*`: Barcode, Stamp, Tape, SectionHead, Button, Logo and Reveal.

## Before launch

- Photos are hotlinked from NREX's CMS (Supabase storage, allowed in `next.config.ts`). Copy them into `/public` before going live.
- Swap the typographic wordmark in `ui/Logo.tsx` for the official NREX logo SVG.
- The Book, Track and Log in actions link to nrex.uk. Wire them to the real booking flow with the quote pre-filled.
- Confirm the "Can I send it?" list against the official prohibited-items policy.
- The live site's Leeds and Edinburgh location pages return 404 (checked Dec 2026). Those cities link to `/our-locations` until the pages are fixed.
- The marketplace integration page on the live site mentions "Evri" and "Neuro" in its copy. Review it before launch.
