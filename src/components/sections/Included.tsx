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
import { Reveal } from "@/components/ui/Reveal";

const icons = [MapTrifold, Clock, Camera, ShieldCheck, HouseLine, ArrowsClockwise, BellRinging, CalendarCheck];

/** Eight inclusions as an open grid: no cards, one rule above the group. */
export function Included() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 md:py-28">
      <Reveal>
        <h2 className="font-display max-w-[18ch] text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] text-ink">
          Included with every parcel
        </h2>
        <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-ink-2">
          Low prices without the usual catches. None of these cost extra.
        </p>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {included.map((f, i) => {
          const Icon = icons[i];
          return (
            <div key={f.title}>
              <Icon size={26} className="text-accent-text" />
              <h3 className="mt-4 text-[17px] font-semibold text-ink">{f.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{f.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
