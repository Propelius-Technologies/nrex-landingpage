import { Logo } from "@/components/ui/Logo";
import { Barcode } from "@/components/ui/Barcode";
import { contact, site } from "@/content/nrex";

const cols = [
  {
    title: "Send",
    links: [
      ["Get a price", "#quote"],
      ["Track a parcel", "#track"],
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
    <footer className="bg-carbon px-5 dark:border-t dark:border-white/10 pb-28 pt-16 text-white md:pb-12">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_repeat(4,1fr)] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Logo tone="white" />
            <p className="mt-4 max-w-[32ch] text-[14px] leading-relaxed text-white/65">
              Parcel booking for people and businesses across the UK and beyond.
            </p>
            <p className="mt-4 font-mono text-[14px] leading-relaxed">
              <a href={`mailto:${contact.email}`} className="font-semibold text-white hover:text-[#5fd08f]">
                {contact.email}
              </a>
              <br />
              <a href={contact.phoneHref} className="font-semibold text-white hover:text-[#5fd08f]">
                {contact.phone}
              </a>
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="field text-white/50">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="text-[14px] text-white/80 transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-[13px] text-white/55 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} NREX. All rights reserved.</span>
          <span>Prices include VAT unless marked + VAT.</span>
          <Barcode value="NREX footer" className="h-8 w-40 text-white/80" />
        </div>
      </div>
    </footer>
  );
}
