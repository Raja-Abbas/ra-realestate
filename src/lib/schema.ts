import { SITE } from "@/lib/site";
import type { Area } from "@/lib/areas";
import type { Service } from "@/lib/services";
import type { Guide } from "@/lib/guides";
import type { Faq } from "@/lib/faqs";

const abs = (path: string) => `${SITE.url}${path}`;

const AREA_SERVED = [
  { "@type": "City", name: "Abbottabad" },
  { "@type": "AdministrativeArea", name: "Abbottabad Tehsil" },
  { "@type": "City", name: "Mansehra" },
  { "@type": "City", name: "Qalandarabad" },
  { "@type": "Place", name: "Mirpur, Abbottabad" },
  { "@type": "Place", name: "Jhangi Syedan, Abbottabad" },
  { "@type": "Place", name: "Kaghan Colony, Abbottabad" },
  { "@type": "Place", name: "Jinnahabad, Abbottabad" },
  { "@type": "Place", name: "Jadoon Colony, Abbottabad" },
  { "@type": "City", name: "Havelian" },
  { "@type": "City", name: "Nathia Gali" },
  { "@type": "City", name: "Murree" },
  { "@type": "Place", name: "Naran" },
  { "@type": "Place", name: "Kaghan" },
  { "@type": "AdministrativeArea", name: "Khyber Pakhtunkhwa" },
  { "@type": "Country", name: "Pakistan" },
];

export function realEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: ["RA Estate Agent Abbottabad", "RA Estate Agent Mansehra", "RA Estate Agent Qalandarabad"],
    url: SITE.url,
    description: SITE.description,
    slogan: SITE.tagline,
    telephone: SITE.phoneE164,
    image: abs("/images/hero-property.svg"),
    logo: abs("/logo.svg"),
    sameAs: [SITE.googleBusinessProfile],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Abbottabad",
      addressLocality: "Abbottabad",
      addressRegion: "Khyber Pakhtunkhwa",
      postalCode: "22040",
      addressCountry: "PK",
    },
    priceRange: "Negotiable",
    areaServed: AREA_SERVED,
    serviceArea: AREA_SERVED,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    availableLanguage: ["English", "Urdu"],
    knowsAbout: [
      "Residential plots",
      "Commercial plots",
      "Houses and villas",
      "Commercial property",
      "Agricultural land",
      "Property documentation",
      "Property valuation guidance",
      "Property site visits",
      "Property buying in Abbottabad",
      "Property selling in Mansehra",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Property services",
      itemListElement: [
        "Buying property",
        "Selling property",
        "Residential and commercial plots",
        "Houses and villas",
        "Commercial property",
        "Property valuation guidance",
        "Documentation support",
        "Property site visits",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, areaServed: AREA_SERVED },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE.phoneE164,
      contactType: "sales",
      contactOption: "TollFree",
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    publisher: { "@id": `${SITE.url}/#organization` },
    inLanguage: "en-PK",
  };
}

export function itemListSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: abs(item.url),
    })),
  };
}

export function webPageSchema({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  type?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": abs(`${path}#webpage`),
    name,
    description,
    url: abs(path),
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
    inLanguage: "en-PK",
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: abs(item.href),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": abs(`/services/${service.slug}#service`),
    name: service.h1,
    serviceType: service.name,
    description: service.description,
    url: abs(`/services/${service.slug}`),
    image: abs(service.image),
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: AREA_SERVED,
    audience: service.audience.map((name) => ({
      "@type": "Audience",
      audienceType: name,
    })),
  };
}

export function areaSchema(area: Area) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": abs(`/areas/${area.slug}#service`),
    name: `Property services in ${area.name}`,
    serviceType: "Real estate property buying and selling support",
    description: area.description,
    url: abs(`/areas/${area.slug}`),
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: { "@type": "Place", name: area.name },
  };
}

export function placeSchema(area: Area) {
  return {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": abs(`/areas/${area.slug}#place`),
    name: area.name,
    description: area.description,
    url: abs(`/areas/${area.slug}`),
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Abbottabad District, Khyber Pakhtunkhwa, Pakistan",
    },
  };
}

export function articleSchema(guide: Guide) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": abs(`/guides/${guide.slug}#article`),
    headline: guide.h1,
    description: guide.description,
    image: abs(guide.image),
    datePublished: guide.date,
    dateModified: guide.updated,
    inLanguage: "en-PK",
    author: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    publisher: { "@id": `${SITE.url}/#organization` },
    mainEntityOfPage: abs(`/guides/${guide.slug}`),
  };
}
