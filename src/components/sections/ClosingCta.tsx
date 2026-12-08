import { Phone } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DockGlow } from "@/components/ui/DockGlow";
import { contact, site } from "@/content/nrex";

/** Closing block. The parcel's journey ends on the Get a price button. */
export function ClosingCta() {
  return (
    <section className="relative px-3 pb-6 sm:px-5" aria-labelledby="cta-title">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[2rem] bg-ink-900 ring-1 ring-inset ring-steel-200/[0.06]">
        <div aria-hidden className="pointer-events-none absolute -right-[18%] top-1/2 aspect-square w-[78%] -translate-y-1/2 sm:w-[60%]">
          {[100, 80, 60, 40].map((s, i) => (
            <span
              key={s}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{
                width: `${s}%`,
                height: `${s}%`,
                borderColor: i === 1 ? "rgba(34,179,94,0.35)" : "rgba(170,180,174,0.09)",
                borderWidth: i === 1 ? 2 : 1,
              }}
            />
          ))}
        </div>

        <div className="relative grid grid-cols-1 gap-14 px-6 py-20 sm:px-12 sm:py-28 lg:grid-cols-12 lg:px-16">
          <Reveal className="lg:col-span-7">
            <h2
              id="cta-title"
              className="font-wide text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-steel-50 sm:text-6xl lg:text-[4.2rem]"
            >
              Your next parcel, from £2.53.
            </h2>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-steel-300">
              Tracked, covered and delivered in a one-hour slot. Booked in under a minute.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <DockGlow id="signup">
                <Button href="#quote">Get a price</Button>
              </DockGlow>
              <Button href={site} variant="ghost">
                Track a parcel
              </Button>
            </div>
          </Reveal>

          <Reveal className="self-end lg:col-span-4 lg:col-start-9" delay={0.12}>
            <div className="bezel">
              <div className="bezel-core p-7">
                <p className="font-semiwide text-xl font-bold tracking-[-0.02em] text-steel-50">Rather talk to someone?</p>
                <p className="mt-2 text-[15px] leading-relaxed text-steel-400">We reply within {contact.replyTime}.</p>
                <a
                  href={contact.phoneHref}
                  className="group mt-6 flex items-center gap-4 rounded-2xl bg-white/[0.03] p-3 pr-5 ring-1 ring-inset ring-steel-200/[0.08] transition-colors duration-500 hover:bg-white/[0.06]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-500/12 text-signal-300 transition-transform duration-500 ease-[var(--ease-heavy)] group-hover:-rotate-12">
                    <Phone size={20} weight="duotone" aria-hidden />
                  </span>
                  <span className="font-mono text-lg tracking-tight text-steel-50">{contact.phone}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
