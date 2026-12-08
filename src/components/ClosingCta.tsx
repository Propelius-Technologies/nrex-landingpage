import { Button } from "@/components/ui/Button";

export function ClosingCta() {
  return (
    <section className="px-3 pb-3">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[40px] bg-brand-600 px-6 py-24 text-center text-white md:py-32">
        <div className="tape absolute left-[-10%] right-[-10%] top-10 -rotate-[4deg] py-2.5 opacity-40">
          <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="font-display text-[12px] font-extrabold uppercase tracking-[0.25em]">
                NREX ✦ we deliver trust
              </span>
            ))}
          </div>
        </div>
        <div className="absolute -bottom-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-volt-400/25 blur-[120px]" />
        <div className="relative">
          <h2 className="font-display mx-auto max-w-[14ch] text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.9]">
            Your parcel&apos;s ready when you are.
          </h2>
          <p className="mx-auto mt-6 max-w-[44ch] text-[18px] text-white/75">
            Get a price in seconds. Book in two minutes. Track it every step of the way.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button href="#quote" variant="volt">
              Send a parcel from £2.53
            </Button>
            <Button href="#business" variant="ghost-dark">
              Sending in bulk?
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
