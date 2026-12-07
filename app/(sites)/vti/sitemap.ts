import type { MetadataRoute } from "next";
import { getContentRepository } from "@/platform/content";
import { siteUrl } from "@/platform/sites/registry";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const repo = await getContentRepository();
  const programmes = await repo.listProgrammes({ site: "vti" });

  // Cluster pages merged into /about#clusters (redirected in next.config.ts).
  return [
    ...["/", "/programmes", "/how-to-join", "/about", "/contact", "/apply", "/privacy", "/terms"].map((p) => ({
      url: siteUrl("vti", p),
    })),
    ...programmes.map((p) => ({ url: siteUrl("vti", `/programmes/${p.slug}`) })),
  ];
}
