import { routes } from "@/content/nrex";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Tape } from "@/components/ui/Tape";

/**
 * Two strips of NREX tape crossed over the page edge, the way a box gets
 * sealed. The front strip carries today's routes and is the page's only
 * marquee; the back strip is static.
 */
export function RouteStrip() {
  const items = [...routes, ...routes];
  return (
    <section aria-label="Popular routes" className="relative h-[150px] overflow-hidden md:h-[170px]">
      <Tape deep className="absolute left-[-5%] top-1/2 h-12 w-[110%] -translate-y-1/2 rotate-[2.5deg]" repeat={24}>
        NREX&nbsp;&nbsp;&nbsp;We deliver trust
      </Tape>
      <div className="tape absolute left-[-5%] top-1/2 flex h-14 w-[110%] -translate-y-1/2 -rotate-[2deg] items-center overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap pl-10">
          {items.map(([a, b], i) => (
            <span key={i} className="font-label flex items-center gap-4 text-[20px] text-white">
              {a}
              <ArrowRight size={20} weight="bold" className="text-white/70" />
              {b}
              <span className="rounded-[3px] bg-white/15 px-2 py-0.5 font-mono text-[13px] font-medium normal-case tracking-normal">
                Next Day £3.54
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
