import { Logo } from "@/components/ui/Logo";
import { cities, cityHref, contact, site } from "@/content/nrex";

const cols = [
  {
    title: "Send",
    links: [
      ["Get a price", "#quote"],
      ["Track a parcel", site],
      ["Prices", "#quote"],
      ["What you can't send", `${site}/prohibited-items`],
    ],
  },
  {
    title: "Services",
    links: [
      ["Next Day Delivery", `${site}/our-services/next-day-delivery`],
      ["Same Day Courier", `${site}/our-services/same-day-courier`],
      ["Weekend Delivery", `${site}/our-services/weekend-delivery`],
      ["Small Parcels", `${site}/our-services/small-parcels-delivery`],
    ],
  },
  {
    title: "Business",
    links: [
      ["Bulk sending", `${site}/bulk-send-courier`],
      ["Business accounts", "#business"],
      ["Become a partner", `${site}/contact-us`],
      ["Blog", `${site}/blogs`],
    ],
  },
  {
    title: "Help",
    links: [
      ["Contact us", `${site}/contact-us`],
      ["Terms and conditions", site],
      ["Privacy policy", site],
    ],
  },
];

export function Footer() {
  return (
    <footer className="px-5 pb-28 pt-20 sm:px-8 md:pb-12 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_repeat(4,1fr)] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-steel-400">
              Parcel booking for people and businesses across the UK and beyond.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed">
              <a href={`mailto:${contact.email}`} className="text-steel-100 transition-colors hover:text-signal-300">
                {contact.email}
              </a>
              <br />
              <a href={contact.phoneHref} className="text-steel-100 transition-colors hover:text-signal-300">
                {contact.phone}
              </a>
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-500">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="text-[15px] text-steel-300 transition-colors hover:text-steel-50">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-steel-200/[0.08] pt-8">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-500">Local courier pages</h3>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {cities.map((c) => (
              <li key={c.name}>
                <a href={cityHref(c.slug)} className="text-[15px] text-steel-300 transition-colors hover:text-steel-50">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 text-[13px] text-steel-500 sm:flex-row">
          <span>© {new Date().getFullYear()} NREX. All rights reserved.</span>
          <span>Prices include VAT unless marked + VAT.</span>
        </div>
      </div>
    </footer>
  );
}
