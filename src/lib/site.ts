export const SITE = {
  name: "RA Estate Agent",
  shortName: "RA Estate",
  url: "https://ra-realestate.netlify.app",
  tagline: "Clear communication. Practical property guidance.",
  description:
    "RA Estate Agent is a real estate consultancy serving Abbottabad, Mansehra, Qalandarabad and nearby areas of Khyber Pakhtunkhwa. We help buyers and sellers with residential and commercial plots, houses, villas and buildings through clear communication, market-based guidance, site visits and documentation support.",
  phoneDisplay: "0316 0539959",
  phoneE164: "+923160539959",
  whatsappNumber: "923160539959",
  hours: "Open 24 hours, 7 days a week",
  hoursShort: "Open 24/7",
  addressNote:
    "We work by appointment and site visits. There is no walk-in office.",
  googleBusinessProfile: "https://share.google/YJ0ZDKP2cXurGqYFU",
  serviceAreaLine: "Abbottabad · Mansehra · Qalandarabad",
  foundedNote: "Serving buyers and sellers across Abbottabad, Mansehra, Qalandarabad and nearby areas of Khyber Pakhtunkhwa.",
  disclaimer:
    "RA Estate Agent provides property facilitation and general guidance. We are not a law firm or a government registration office. Buyers and sellers should independently verify title documents and obtain legal advice before making a transaction.",
  // GA4 measurement ID, e.g. "G-XXXXXXXXXX". Leave empty to disable analytics.
  gaMeasurementId: "G-M39EH7WX8K",
  // Google Tag Manager container, e.g. "GTM-XXXXXXX". Leave empty to disable.
  // Kept empty: GA4 is loaded directly. Fill this in only if the container
  // contains tags you need, and never put a GA4 tag for the same stream inside
  // it too, or page views will be counted twice.
  gtmContainerId: "",
} as const;

export const whatsappDefaultMessage =
  "Assalam o Alaikum RA Estate Agent! I would like help with a property in Abbottabad, Mansehra or Qalandarabad. Please share the details.";

export function waLink(message: string = whatsappDefaultMessage): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function telLink(): string {
  return `tel:${SITE.phoneE164}`;
}

export const PROPERTY_TYPES = [
  "Residential plot",
  "Commercial plot",
  "Agricultural land",
  "House",
  "Villa",
  "Commercial building or shop",
  "Constructed building",
  "Other / not sure",
] as const;

export const AREA_OPTIONS = [
  "Abbottabad City",
  "Abbottabad Tehsil",
  "Mansehra",
  "Qalandarabad",
  "Mirpur, Abbottabad",
  "Jhangi Syedan",
  "Kaghan Colony",
  "Jinnahabad, Abbottabad",
  "Jadoon Colony, Abbottabad",
  "Havelian",
  "Nathia Gali",
  "Murree",
  "Naran / Kaghan",
  "Other area nearby",
] as const;

export type NavItem = { href: string; label: string };

export const NAV_ITEMS: NavItem[] = [
  { href: "/services/buy-property", label: "Buy" },
  { href: "/services/sell-property", label: "Sell" },
  { href: "/areas", label: "Areas" },
  { href: "/services", label: "Services" },
  { href: "/guides", label: "Guides" },
  { href: "/property-searches", label: "Searches" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
