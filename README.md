# NREX landing page redesign

A conversion-focused redesign of the [nrex.uk](https://nrex.uk) homepage.

**Stack:** Next.js 16 (App Router), React 19, Tailwind CSS 4, three.js with React Three Fiber, GSAP, Motion, Lenis and Phosphor icons.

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
| Long SEO text blocks and emoji icons | Eight sections, each saying one thing |
| Contradictions ("24/7 support" vs 1-3h replies) | One source of truth in `src/content/nrex.ts` |

## v5: Night route

Built in the same language as the PTTR1 page: one dark graphite theme, one signal colour, a wide display cut, and a single parcel that travels down the page.

- **Hero:** a procedural 3D NREX van (`three/VanScene.tsx`) drives in. The hero pins for 1.5 screens while the van turns, its rear doors open and one parcel slides out onto the road.
- **The travelling parcel** (`three/PackageCourier.tsx`) takes over from the van. It docks on each step of the status rail, then on the shipping label (which stamps "Delivered"), the quote form, and finally the Get a price button.
- **Sections:** hero, how it works (sticky status rail), photo band, what's included (bento with a tilting label, slot countdown, scan track and delivery photos), quote form beside every price, business calculator, questions, closing.
- **Type:** Archivo only. Headings use the wide cut at 800, sub-heads the semi-wide cut at 700, body at 400. Geist Mono is used only for postcodes, tracking numbers and times.
- **Colour:** graphite and steel, with NREX green as the only accent.
- **Motion:** GSAP ScrollTrigger and Lenis share one ticker. Under `prefers-reduced-motion` the pin, the travelling parcel and the reveals are all switched off.

## Before launch

- Photos are hotlinked from NREX's CMS (Supabase storage, allowed in `next.config.ts`). Copy them into `/public` before going live.
- Swap the typographic wordmark in `ui/Logo.tsx` for the official NREX logo SVG.
- The Book, Track and Log in actions link to nrex.uk. Wire them to the real booking flow with the quote pre-filled.
- Confirm the "Is there anything I can't send?" answer against the official prohibited-items policy.
- The live site's Leeds and Edinburgh location pages return 404 (checked Dec 2026). Those cities link to `/our-locations` until the pages are fixed.
- The marketplace integration page on the live site mentions "Evri" and "Neuro" in its copy. Review it before launch.
