import { Package } from "@phosphor-icons/react/dist/ssr";
import { routes, weightBands, formatPrice, incVat } from "@/content/nrex";

/**
 * The page's only marquee. It carries real information: the Next Day price
 * is the same on every UK route, so the strip shows that instead of saying it.
 */
export function RouteStrip() {
  const nd = formatPrice(incVat(weightBands[0].prices.nextDay!));
  const items = routes.map(([a, b]) => `${a} to ${b}, Next Day ${nd}`);
  const row = [...items, ...items];
  return (
    <section aria-label="Next Day price on example UK routes" className="tape overflow-hidden py-3.5">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 text-[15px] font-semibold">
            {t}
            <Package size={16} weight="fill" className="text-white/60" aria-hidden />
          </span>
        ))}
      </div>
    </section>
  );
}
