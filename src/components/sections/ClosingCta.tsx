import Image from "next/image";
import { photos } from "@/content/nrex";
import { Button } from "@/components/ui/Button";
import { Barcode } from "@/components/ui/Barcode";
import { Tape } from "@/components/ui/Tape";

/** The box gets sealed: a green block crossed with tape, holding one last label. */
export function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-brand py-16 text-white md:py-24">
      <Tape deep className="absolute -left-10 top-10 h-12 w-[130%] -rotate-[4deg] opacity-90" repeat={30} />
      <Tape deep className="absolute -left-10 bottom-12 h-12 w-[130%] rotate-[3deg] opacity-90" repeat={30} />

      <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 px-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-label text-[clamp(2.25rem,4.2vw,3.75rem)]">
            <span className="block">Your label</span>
            <span className="block">is ready</span>
            <span className="block text-white/60">when you are</span>
          </h2>
          <p className="mt-6 max-w-[40ch] text-[18px] leading-relaxed text-white/85">
            Two postcodes and a weight. Book in about two minutes, print at home or show the code at drop-off.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#quote" variant="paper">
              Get a price
            </Button>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/3] rotate-[2deg] overflow-hidden rounded-[10px] border-[6px] border-paper shadow-label">
            <Image
              src={photos.handover.src}
              alt={photos.handover.alt}
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 rotate-[-4deg] rounded-[8px] bg-paper px-4 py-3 text-lnk shadow-label">
            <div className="field text-lnk-2">From</div>
            <div className="font-label text-[30px]">£2.53</div>
            <Barcode value="cta" className="mt-1 h-5 w-24 text-lnk" bars={24} />
          </div>
        </div>
      </div>
    </section>
  );
}
