import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const { services } = await getContent();

  const staticPaths = ["", "/about", "/services", "/service-area", "/contact", "/quote"];

  return [
    ...staticPaths.map((path) => ({
      url: path ? `${siteUrl}${path}` : siteUrl,
    })),
    ...services.items.map((service) => ({
      url: `${siteUrl}/services/${service.slug}`,
      images: [absoluteUrl(service.image)],
    })),
  ];
}
