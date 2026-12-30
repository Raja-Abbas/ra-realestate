import type { MetadataRoute } from "next";
import { AREAS } from "@/lib/areas";
import { GUIDES } from "@/lib/guides";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

const LASTMOD = new Date().toISOString().slice(0, 10);

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPagesBase: Omit<MetadataRoute.Sitemap[number], "lastModified">[] = [
    { url: SITE.url, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/areas`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/buyer-requirements`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/list-your-property`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/guides`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/faq`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/property-searches`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE.url}/properties/plot-near-ayub-medical-complex-mirpur-abbottabad`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const staticPages: MetadataRoute.Sitemap = staticPagesBase.map((page) => ({ ...page, lastModified: LASTMOD }));

  const servicePages: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${SITE.url}/services/${service.slug}`,
    lastModified: LASTMOD,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const areaPages: MetadataRoute.Sitemap = AREAS.map((area) => ({
    url: `${SITE.url}/areas/${area.slug}`,
    lastModified: LASTMOD,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const guidePages: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${SITE.url}/guides/${guide.slug}`,
    lastModified: new Date(`${guide.updated}T00:00:00.000Z`),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages, ...areaPages, ...guidePages];
}
