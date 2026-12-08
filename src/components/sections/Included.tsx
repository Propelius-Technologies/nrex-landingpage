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
import { SectionHead } from "@/components/ui/SectionHead";
import { Barcode } from "@/components/ui/Barcode";

const icons = [MapTrifold, Clock, Camera, ShieldCheck, HouseLine, ArrowsClockwise, BellRinging, CalendarCheck];

/** Eight inclusions printed as the ruled fields of one big label. */
export function Included() {
  return (
    <section className="mx-auto max-w-[1360px] px-5 py-24 md:py-32">
      <SectionHead
        lines={["Included on", "every label"]}
        aside="Low prices without the usual catches. None of these cost extra, on any service."
      />

      <div className="mt-12 overflow-hidden rounded-[10px] bg-paper text-lnk shadow-label">
        <div className="flex items-center justify-between border-b-2 border-lnk px-6 py-3">
          <span className="field text-lnk-2">Service inclusions</span>
          <Barcode value="included" className="h-6 w-28 text-lnk" bars={30} />
        </div>
        <div className="grid grid-cols-2 gap-px bg-lnk/15 lg:grid-cols-4">
          {included.map((f, i) => {
            const Icon = icons[i];
            return (
              <div
                key={f.title}
                className="group relative bg-paper p-4 transition-colors duration-300 hover:bg-brand hover:text-white sm:p-6 md:p-7"
              >
                <div className="flex items-start justify-between">
                  <Icon size={30} className="text-brand transition-colors group-hover:text-white" />
                  <span className="field text-lnk-2 transition-colors group-hover:text-white/70">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 text-[16px] font-semibold sm:mt-10 sm:text-[18px]">{f.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed sm:text-[15px] text-lnk-2 transition-colors group-hover:text-white/85">{f.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
