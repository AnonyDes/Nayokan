import type { MetadataRoute } from "next";
import { getContentRepository } from "@/platform/content";
import { siteUrl } from "@/platform/sites/registry";

// Corporate sitemap — static routes plus published articles and properties.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const repo = await getContentRepository();
  const [articles, properties] = await Promise.all([
    repo.listArticles({ site: "corporate" }),
    repo.listProperties(),
  ]);

  const statics = [
    "/",
    "/what-we-do",
    "/sitemap",
    "/about",
    "/partners",
    "/news",
    "/programmes",
    "/contact",
    "/apply",
    "/venture-capital",
    "/hospitality",
    "/products",
    "/products/namacs",
    "/products/agri-business",
    "/privacy",
    "/terms",
  ].map((path) => ({ url: siteUrl("corporate", path) }));

  const dynamic = [
    ...articles.map((a) => ({
      url: siteUrl("corporate", `/news/${a.slug}`),
      lastModified: new Date(a.publishedAt),
    })),
    ...properties.map((p) => ({ url: siteUrl("corporate", `/hospitality/properties/${p.slug}`) })),
  ];

  return [...statics, ...dynamic];
}
