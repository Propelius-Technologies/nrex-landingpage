import { Reveal } from "@/components/ui/Reveal";

const facts = [
  { value: "2,800+", label: "Lockers and ParcelShops" },
  { value: "200+", label: "Countries we deliver to" },
  { value: "Free", label: "Live tracking on every parcel" },
  { value: "1-3 hours", label: "Typical support reply" },
];

/** Four plain facts under the hero. Quiet numbers, not a stats wall. */
export function Facts() {
  return (
    <section aria-label="NREX at a glance" className="mx-auto max-w-[1200px] px-5 md:px-8">
      <Reveal className="grid grid-cols-2 gap-y-8 border-y border-line py-10 md:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="pr-4">
            <div className="text-[28px] font-medium leading-none tracking-[-0.02em] text-ink">{f.value}</div>
            <div className="mt-2.5 text-[15px] leading-snug text-ink-2">{f.label}</div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
