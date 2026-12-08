import { stats } from "@/content/nrex";

/** Four plain facts from the live site. No cards: a ruled row of numbers. */
export function Stats() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-14 md:py-20">
      <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:divide-x md:divide-line">
        {stats.map((s) => (
          <div key={s.label} className="md:px-8 md:first:pl-0">
            <dt className="text-[14px] text-ink-2">{s.label}</dt>
            <dd className="font-display mt-2 text-[clamp(2.25rem,4vw,3.25rem)] font-bold leading-none text-ink">
              {s.value !== undefined ? `${s.value.toLocaleString("en-GB")}${s.suffix ?? ""}` : s.display}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
