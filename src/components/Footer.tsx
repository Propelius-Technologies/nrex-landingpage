import { Logo } from "@/components/ui/Brand";
import { contact, site } from "@/content/nrex";

const cols = [
  {
    title: "Send",
    links: [
      ["Send a parcel", "#quote"],
      ["Track a parcel", "#track"],
      ["Returns", "#quote"],
      ["Prices", "#prices"],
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
      ["Marketplace integrations", "#business"],
      ["Become a partner", `${site}/contact-us`],
      ["Blog", `${site}/blogs`],
    ],
  },
  {
    title: "Help",
    links: [
      ["Contact us", `${site}/contact-us`],
      ["What you can't send", `${site}/prohibited-items`],
      ["Terms & conditions", site],
      ["Privacy policy", site],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-paper-100 px-5 pb-28 pt-20 md:pb-12">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.2fr_repeat(4,1fr)] md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-5 max-w-[30ch] text-[14px] leading-relaxed text-ink-500">
              Smart parcel booking for individuals and businesses across the UK and beyond.
            </p>
            <div className="mt-5 space-y-1 text-[14px]">
              <a href={`mailto:${contact.email}`} className="block font-semibold text-forest-900 hover:text-brand-600">
                {contact.email}
              </a>
              <a href={contact.phoneHref} className="block font-semibold text-forest-900 hover:text-brand-600">
                {contact.phone}
              </a>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-400">{c.title}</div>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="text-[14px] text-ink-700 transition-colors hover:text-brand-600">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-ink-900/10 pt-6 text-[13px] text-ink-400 sm:flex-row">
          <span>© {new Date().getFullYear()} NREX. All rights reserved.</span>
          <span>Prices shown include VAT unless marked + VAT.</span>
        </div>
      </div>
    </footer>
  );
}
