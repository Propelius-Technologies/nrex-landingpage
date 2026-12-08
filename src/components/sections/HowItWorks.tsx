import Image from "next/image";
import { photos } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    title: "Book online",
    body: "Enter two postcodes and a weight, pick a service and pay. Your label and tracking number arrive straight away.",
  },
  {
    title: "Hand it over",
    body: "Drop it at any of 2,800+ lockers and ParcelShops, many open early till late. Or book a collection from your door.",
  },
  {
    title: "Follow it home",
    body: "You and your recipient see every scan, get a one-hour delivery slot and a photo when it lands.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 bg-surface">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <SectionHead title="Three steps, no counter queue." intro="Most people are done in about two minutes." />

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-2">
            <Image src={photos.locker.src} alt={photos.locker.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </Reveal>

          <ol className="flex flex-col justify-center">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06} className="border-t border-line py-7 first:border-0 first:pt-0 last:pb-0">
                <li className="grid grid-cols-[40px_1fr] gap-x-4">
                  <span className="pt-0.5 text-[15px] text-ink-3">{i + 1}</span>
                  <div>
                    <h3 className="text-[20px] leading-snug tracking-[-0.01em] text-ink">{s.title}</h3>
                    <p className="mt-2 text-[17px] leading-relaxed text-ink-2">{s.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
