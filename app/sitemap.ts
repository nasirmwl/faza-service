import type { MetadataRoute } from "next";
import { services } from "@/lib/site";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticPaths = ["", "/about", "/services", "/contact", "/quote"];

  return [
    ...staticPaths.map((path) => ({
      url: path ? `${siteUrl}${path}` : siteUrl,
    })),
    ...services.map((service) => ({
      url: `${siteUrl}/services/${service.slug}`,
      images: [`${siteUrl}${service.image}`],
    })),
  ];
}
