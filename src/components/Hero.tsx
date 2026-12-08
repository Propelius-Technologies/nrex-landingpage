import Image from "next/image";
import { QuoteForm } from "@/components/QuoteForm";
import { photos } from "@/content/nrex";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-[1200px] px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <h1 className="text-[36px] leading-[1.08] tracking-[-0.03em] text-ink sm:text-[48px] lg:text-[56px]">
            Send a parcel anywhere in the UK, from £2.53.
          </h1>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink-2 md:text-[20px]">
            Drop it at one of 2,800+ lockers and ParcelShops, or we&apos;ll collect it from your door. Tracked all the way.
          </p>
          <div className="mt-8 md:mt-10">
            <QuoteForm />
          </div>
        </div>

        <div className="relative hidden min-h-[560px] overflow-hidden rounded-2xl bg-surface lg:block">
          <Image src={photos.hero.src} alt={photos.hero.alt} fill priority sizes="560px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
