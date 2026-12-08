import Image from "next/image";
import { photos } from "@/content/nrex";
import { Button } from "@/components/ui/Button";

/** The page's single colour block: brand green, same in light and dark mode. */
export function ClosingCta() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-20">
      <div className="grid overflow-hidden rounded-[20px] bg-brand lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-center p-8 md:p-14">
          <h2 className="font-display max-w-[14ch] text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] text-white">
            Your price is a few taps away
          </h2>
          <p className="mt-4 max-w-[40ch] text-[17px] leading-relaxed text-white/80">
            Two postcodes and a weight. Book in about two minutes.
          </p>
          <div className="mt-8">
            <Button href="#quote" variant="inverse">
              Get a price
            </Button>
          </div>
        </div>
        <div className="relative min-h-[280px]">
          <Image src={photos.handover.src} alt={photos.handover.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
