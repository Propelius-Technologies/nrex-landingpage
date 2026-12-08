import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/nrex";

export function ClosingCta() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pb-20 md:px-8 md:pb-28">
      <Reveal className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-accent-soft px-6 py-12 md:flex-row md:items-center md:px-12 md:py-16">
        <div>
          <h2 className="text-[28px] leading-[1.15] tracking-[-0.025em] text-ink md:text-[40px]">Ready when you are.</h2>
          <p className="mt-3 text-[17px] text-ink-2">Two postcodes and a weight. About two minutes, from £2.53.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="#quote">Get a price</Button>
          <Button href={site} variant="quiet">
            Track a parcel
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
