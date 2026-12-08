import { Logo } from "@/components/ui/Logo";
import { cities, cityHref, contact, site } from "@/content/nrex";

const cols = [
  {
    title: "Send",
    links: [
      ["Get a price", "#quote"],
      ["Track a parcel", site],
      ["Prices", "#prices"],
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
    <footer className="border-t border-line px-5 pb-28 pt-16 md:px-8 md:pb-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_repeat(4,1fr)] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-ink-2">
              Parcel booking for people and businesses across the UK and beyond.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed">
              <a href={`mailto:${contact.email}`} className="text-ink hover:text-accent-text">
                {contact.email}
              </a>
              <br />
              <a href={contact.phoneHref} className="text-ink hover:text-accent-text">
                {contact.phone}
              </a>
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-[13px] text-ink-3">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="text-[15px] text-ink-2 transition-colors hover:text-ink">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-line pt-8">
          <h3 className="text-[13px] text-ink-3">Local courier pages</h3>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {cities.map((c) => (
              <li key={c.name}>
                <a href={cityHref(c.slug)} className="text-[15px] text-ink-2 transition-colors hover:text-ink">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 text-[13px] text-ink-3 sm:flex-row">
          <span>© {new Date().getFullYear()} NREX. All rights reserved.</span>
          <span>Prices include VAT unless marked + VAT.</span>
        </div>
      </div>
    </footer>
  );
}
