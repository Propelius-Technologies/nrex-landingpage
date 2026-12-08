/**
 * Every price, limit and claim on the page comes from nrex.uk as of Dec 2026
 * (homepage, /our-services/same-day-courier, /bulk-send-courier, /contact-us).
 * Update here when NREX changes rates; components only read from this file.
 */

export const VAT = 0.2;

export type ServiceId = "standard" | "nextDay" | "sameDay";

export const services: Record<ServiceId, { name: string; eta: string; blurb: string }> = {
  standard: { name: "Standard", eta: "2-3 working days", blurb: "Drop at a ParcelShop or locker" },
  nextDay: { name: "Next Day", eta: "Tomorrow", blurb: "Book before cut-off, there tomorrow" },
  sameDay: { name: "Same Day", eta: "Today, within hours", blurb: "Collected and delivered today" },
};

/** Ex-VAT prices per weight band. `null` = call to book. */
export const weightBands: {
  id: string;
  label: string;
  short: string;
  maxKg: number;
  prices: Record<ServiceId, number | null>;
}[] = [
  { id: "xs", label: "Small packet", short: "0-1kg", maxKg: 1, prices: { standard: 2.11, nextDay: 2.95, sameDay: 25 } },
  { id: "s", label: "Packet", short: "1-2kg", maxKg: 2, prices: { standard: 2.65, nextDay: 3.35, sameDay: 27 } },
  { id: "m", label: "Standard", short: "2-5kg", maxKg: 5, prices: { standard: 3.45, nextDay: 4.14, sameDay: 30 } },
  { id: "l", label: "Medium", short: "5-10kg", maxKg: 10, prices: { standard: 4.5, nextDay: 5.2, sameDay: null } },
  { id: "xl", label: "Large", short: "10-15kg", maxKg: 15, prices: { standard: 6.25, nextDay: 6.95, sameDay: null } },
  { id: "xxl", label: "Extra large", short: "15-25kg", maxKg: 25, prices: { standard: 8.95, nextDay: 9.65, sameDay: null } },
  { id: "h", label: "Heavy", short: "25-30kg", maxKg: 30, prices: { standard: 13.5, nextDay: 14.2, sameDay: null } },
];

export const STANDARD_RATE = 3.49;
export const bulkTiers = [
  { min: 5, max: 9, shop: 2.95, door: 3.25 },
  { min: 10, max: 24, shop: 2.75, door: 3.05 },
  { min: 25, max: 49, shop: 2.55, door: 2.85 },
  { min: 50, max: 99, shop: 2.35, door: 2.65 },
  { min: 100, max: 249, shop: 2.1, door: 2.4 },
  { min: 250, max: Infinity, shop: 1.85, door: 2.15 },
];

export const included = [
  { title: "Live tracking", body: "Every scan, from drop-off to doorstep, for you and your recipient." },
  { title: "1-hour delivery slot", body: "Recipients get a one-hour window on the day, so someone is in." },
  { title: "Photo on delivery", body: "A photo confirms exactly where the parcel was left." },
  { title: "Parcel cover", body: "Complimentary cover is included on every parcel." },
  { title: "Safe place or neighbour", body: "Alternative delivery options so parcels land safely." },
  { title: "Multiple attempts", body: "We try again before redirecting to the nearest pickup point." },
  { title: "Real-time alerts", body: "Notifications at every stage, for sender and recipient." },
  { title: "Easy rescheduling", body: "Slot no longer works? Recipients can move it." },
];

/**
 * Location pages on nrex.uk. `slug: null` = the live page 404s (Leeds and Edinburgh,
 * checked Dec 2026), so those cities link to the locations index instead.
 * lat/lng are kept for a future map.
 */
export const cities: { name: string; slug: string | null; lat: number; lng: number }[] = [
  { name: "London", slug: "courier-service-london", lat: 51.507, lng: -0.128 },
  { name: "Birmingham", slug: "courier-service-birmingham", lat: 52.486, lng: -1.89 },
  { name: "Manchester", slug: "courier-service-manchester", lat: 53.48, lng: -2.242 },
  { name: "Leeds", slug: null, lat: 53.8, lng: -1.549 },
  { name: "Liverpool", slug: "courier-service-liverpool", lat: 53.408, lng: -2.991 },
  { name: "Sheffield", slug: "courier-service-sheffield", lat: 53.381, lng: -1.47 },
  { name: "Bristol", slug: "courier-services-bristol", lat: 51.454, lng: -2.588 },
  { name: "Nottingham", slug: "courier-services-nottingham", lat: 52.954, lng: -1.158 },
  { name: "Leicester", slug: "courier-services-leicester", lat: 52.637, lng: -1.14 },
  { name: "Cambridge", slug: "courier-service-cambridge", lat: 52.205, lng: 0.122 },
  { name: "Milton Keynes", slug: "courier-service-milton-keynes", lat: 52.041, lng: -0.76 },
  { name: "Northampton", slug: "courier-service-northampton", lat: 52.24, lng: -0.903 },
  { name: "York", slug: "courier-service-york", lat: 53.96, lng: -1.08 },
  { name: "Glasgow", slug: "courier-service-glasgow", lat: 55.864, lng: -4.252 },
  { name: "Edinburgh", slug: null, lat: 55.953, lng: -3.188 },
  { name: "Belfast", slug: "courier-service-northern-ireland", lat: 54.597, lng: -5.93 },
];

export const faqs = [
  {
    q: "How do I track my parcel?",
    a: "Your tracking number arrives the moment you book. Live status and an estimated delivery date update in one place on the web and in the NREX app, right through to the doorstep. You can share the tracking link with your recipient.",
  },
  {
    q: "What are the size and weight limits?",
    a: "Up to 30kg per parcel for standard and next day services. Same day and bulk handle parcels up to 15kg, with a maximum length of 120cm and a combined length and girth of 245cm.",
  },
  {
    q: "Is there anything I can't send?",
    a: "Flammable liquids (including most perfumes), aerosols, loose lithium batteries, cash and live animals aren't accepted. Phones and laptops are fine with the battery inside the device. The full list is on our prohibited items page.",
  },
  {
    q: "Is my parcel covered if it's lost or damaged?",
    a: "Yes. Complimentary parcel cover is included on every booking, and you can raise a claim with our support team from your account.",
  },
  {
    q: "How long do deliveries take?",
    a: "Standard parcels typically arrive in 2-3 working days, Next Day arrives tomorrow when booked before the cut-off, and Same Day is collected and delivered within hours.",
  },
  {
    q: "Can businesses reclaim VAT?",
    a: "Yes. VAT-registered businesses can reclaim VAT on every shipment, which makes bulk and same day rates even lower in real terms.",
  },
  {
    q: "How fast does support reply?",
    a: "Our team replies within 1-3 business hours by email at support@nrex.uk or by phone on 0330 133 9817. Logged-in customers can raise a tracked ticket from their profile.",
  },
];

export const contact = {
  email: "support@nrex.uk",
  phone: "0330 133 9817",
  phoneHref: "tel:03301339817",
  replyTime: "1-3 business hours",
};

export const site = "https://nrex.uk";

/**
 * NREX's own brand photography, served from the live site's CMS.
 * Before launch, copy these into /public so the page doesn't depend on it.
 */
const cms = (id: string) => `https://aqganetkfhmxflwovtnj.supabase.co/storage/v1/object/public/cms-media/${id}.webp`;
export const photos = {
  hero: { src: cms("1787203508607-2nejmlxpejb"), w: 1024, h: 1536, alt: "NREX courier loading taped parcels into a van" },
  locker: { src: cms("1787203675460-ze81ulsn3rb"), w: 1200, h: 800, alt: "Parcel being placed into an NREX locker" },
  shop: { src: cms("1787203561417-i54y6jnbq6"), w: 1200, h: 800, alt: "Parcel handed over at a ParcelShop counter" },
  collect: { src: cms("1788788217916-u68b8ormcu"), w: 1080, h: 1080, alt: "NREX courier collecting a parcel at a front door" },
  tracking: { src: cms("1788863340970-qszynqelpt"), w: 1080, h: 1080, alt: "Customer checking parcel tracking on her phone" },
  seller: { src: cms("1788240627200-nauaikncg2o"), w: 1440, h: 1440, alt: "Online seller taping an order shut at her desk" },
  van: { src: cms("1789987663654-z494q1c6b8e"), w: 1200, h: 800, alt: "NREX van parked outside a house" },
  handover: { src: cms("1788863577349-taqp3a38j"), w: 1200, h: 800, alt: "Parcel sealed with NREX tape being handed over" },
};

export function cityHref(slug: string | null) {
  return slug ? `${site}/our-locations/${slug}` : `${site}/our-locations`;
}

export function formatPrice(n: number) {
  return `£${n.toFixed(2)}`;
}
export function incVat(n: number) {
  return Math.round(n * (1 + VAT) * 100) / 100;
}

/* ---------- v5 page copy ---------- */

export const hero = {
  eyebrow: "UK parcel delivery",
  title: ["Send a parcel", "anywhere in the UK."],
  sub: "From £2.53 with live tracking, a one-hour delivery slot and parcel cover on every booking. Drop it at one of 2,800+ lockers, or we collect.",
};

/** The five statuses a parcel moves through. Drives the sticky rail and the travelling parcel. */
export const steps = [
  {
    status: "Booked",
    verb: "Get a price and book",
    body: "Two postcodes and a weight. The price you see is the price you pay, with no surcharge for postcode or size.",
    points: ["Standard, Next Day or Same Day", "Label by email", "Tracking number at once"],
  },
  {
    status: "Dropped off",
    verb: "Drop it off, or we collect",
    body: "Take it to any of 2,800+ lockers and ParcelShops near you, most open late and at weekends. Or book a collection from your door.",
    points: ["2,800+ drop-off points", "Lockers open 24/7", "Doorstep collection"],
  },
  {
    status: "In transit",
    verb: "Tracked on every scan",
    body: "Every scan from drop-off to doorstep, for you and your recipient, on the web and in the NREX app.",
    points: ["Live status", "Real-time alerts", "Share the link"],
  },
  {
    status: "Out for delivery",
    verb: "A one-hour slot on the day",
    body: "Your recipient gets a one-hour window on the morning of delivery, and can move it if it no longer works.",
    points: ["1-hour delivery slot", "Easy rescheduling", "Safe place or neighbour"],
  },
  {
    status: "Delivered",
    verb: "Delivered, with a photo",
    body: "A photo confirms exactly where the parcel was left. If nobody is in, we try again before redirecting to the nearest pickup point.",
    points: ["Photo on delivery", "Multiple attempts", "Parcel cover included"],
  },
];

export type Feature = { title: string; tagline: string; points: string[] };

export const features: Record<"label" | "slot" | "tracking" | "photo" | "cover", Feature> = {
  label: {
    title: "One label, every detail",
    tagline: "Book in under a minute. The label, tracking number and cover are ready before you leave the page.",
    points: ["Print at home or show a QR code", "Tracking number at booking"],
  },
  slot: {
    title: "A one-hour slot",
    tagline: "Recipients know the hour, not just the day, so someone is in.",
    points: ["Sent on the morning of delivery", "Move it if plans change"],
  },
  tracking: {
    title: "Live tracking",
    tagline: "Every scan, from drop-off to doorstep, for sender and recipient.",
    points: ["Web and NREX app", "Alerts at every stage"],
  },
  photo: {
    title: "Proof at the door",
    tagline: "A photo confirms where it was left. Safe place, neighbour or a pickup point, your call.",
    points: ["Photo on delivery", "Multiple attempts before redirecting"],
  },
  cover: {
    title: "Covered, as standard",
    tagline: "Complimentary parcel cover on every booking. Claims are raised from your account.",
    points: ["No add-on to buy", "Support replies in 1-3 hours"],
  },
};
