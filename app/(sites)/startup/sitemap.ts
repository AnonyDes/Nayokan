import type { MetadataRoute } from "next";
import { getContentRepository } from "@/platform/content";
import { siteUrl } from "@/platform/sites/registry";
import { onlyConfirmed } from "@/platform/content/governance";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const repo = await getContentRepository();
  const ventures = onlyConfirmed(await repo.listVentures("startup"), "name");

  return [
    ...[
      "/",
      "/programme",
      "/how-to-apply",
      "/opportunities",
      "/about",
      "/contact",
      "/apply",
      "/training/quality-control",
      "/fr/training/quality-control",
      "/mentors",
      "/portfolio",
      "/privacy",
      "/terms",
    ].map((p) => ({ url: siteUrl("startup", p) })),
    ...ventures.map((v) => ({ url: siteUrl("startup", `/portfolio/${v.slug}`) })),
  ];
}
