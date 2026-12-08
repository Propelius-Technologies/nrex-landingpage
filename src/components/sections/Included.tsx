import { Check } from "@phosphor-icons/react/dist/ssr";
import { included } from "@/content/nrex";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

export function Included() {
  return (
    <section id="included" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <SectionHead title="Included on every parcel." intro="Low prices without the usual catches. None of this costs extra, on any service." />

        <Reveal>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {included.map((f) => (
              <li key={f.title} className="flex gap-3.5 border-b border-line py-5">
                <Check size={18} className="mt-1 shrink-0 text-accent-text" />
                <div>
                  <h3 className="text-[17px] leading-snug text-ink">{f.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
