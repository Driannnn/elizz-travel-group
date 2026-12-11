import type { MetadataRoute } from "next";
import { UMRAH_PACKAGES } from "@/data/packages";
import { UMRAH_ARTICLES } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://elizztravelgroup.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    {
      url: `${baseUrl}/tentang-kami`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const packageRoutes: MetadataRoute.Sitemap = UMRAH_PACKAGES.map((pkg) => ({
    url: `${baseUrl}/paket/${pkg.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const articleRoutes: MetadataRoute.Sitemap = UMRAH_ARTICLES.map((art) => ({
    url: `${baseUrl}/artikel/${art.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...packageRoutes, ...articleRoutes];
}
