import { routes, weightBands, formatPrice, incVat } from "@/content/nrex";

/**
 * Two crossing strips of NREX tape. The front strip scrolls real UK routes
 * with the flat Next Day price, which says "any UK address, same price"
 * without a paragraph of copy.
 */
export function TapeMarquee() {
  const nd = formatPrice(incVat(weightBands[0].prices.nextDay!));
  const items = routes.map(([a, b]) => `${a} → ${b}  ·  Next Day ${nd}`);
  const row = [...items, ...items];

  return (
    <section aria-label="Example routes" className="relative z-10 -mt-6 h-[150px] overflow-hidden md:h-[170px]">
      <div className="absolute left-[-5%] right-[-5%] top-[52px] -rotate-[2.5deg] bg-forest-950 py-3.5">
        <div className="animate-marquee-fast flex w-max gap-10 whitespace-nowrap">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className="font-display text-[13px] font-extrabold uppercase tracking-[0.25em] text-white/25">
              We deliver trust ✦ NREX
            </span>
          ))}
        </div>
      </div>
      <div className="tape absolute left-[-5%] right-[-5%] top-[48px] rotate-[1.5deg] py-4">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-[17px] font-bold tracking-tight">
              {t}
              <span className="text-volt-400">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
