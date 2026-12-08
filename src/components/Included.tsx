import {
  MapTrifold,
  Clock,
  Camera,
  ShieldCheck,
  HouseLine,
  ArrowsClockwise,
  BellRinging,
  CalendarCheck,
} from "@phosphor-icons/react/dist/ssr";
import { included } from "@/content/nrex";
import { Eyebrow } from "@/components/ui/Brand";
import { Reveal } from "@/components/ui/Reveal";

const icons = [MapTrifold, Clock, Camera, ShieldCheck, HouseLine, ArrowsClockwise, BellRinging, CalendarCheck];

export function Included() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-24 md:pt-32">
      <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Eyebrow>Free on every parcel</Eyebrow>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5.5vw,4.4rem)] font-extrabold leading-[0.95] text-forest-900">
            Cheap price.
            <br />
            Nothing cheap about it.
          </h2>
        </div>
        <p className="max-w-[36ch] text-[16px] leading-relaxed text-ink-500">
          Saving money shouldn&apos;t mean losing the extras. All of this is included, whatever you send.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {included.map((f, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={f.title} delay={(i % 4) * 0.06}>
              <div className="group h-full rounded-[24px] bg-paper-50 p-4 sm:p-6 ring-1 ring-ink-900/[0.06] transition-all duration-500 hover:-translate-y-1 hover:bg-forest-900 hover:ring-forest-900">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-volt-400 group-hover:text-forest-950">
                  <Icon size={24} weight="duotone" />
                </span>
                <div className="mt-4 text-[15px] font-semibold sm:mt-5 sm:text-[17px] text-forest-900 transition-colors duration-500 group-hover:text-white">
                  {f.title}
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed sm:text-[14px] text-ink-500 transition-colors duration-500 group-hover:text-white/60">
                  {f.body}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
