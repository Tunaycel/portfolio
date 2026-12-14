import type { MetadataRoute } from "next";
import { catalog as projects } from "@/lib/catalog";
import { siteUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  if (!base) return [];
  return [
    { url: base.href },
    { url: new URL("/resume", base).href },
    { url: new URL("/research/azure-incident-response", base).href },
    ...projects.map((p) => ({ url: new URL(`/work/${p.slug}`, base).href })),
  ];
}
