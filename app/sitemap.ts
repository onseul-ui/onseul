import type { MetadataRoute } from "next";
import { detailProjects } from "@/content/projects";
import { SITE_URL, BASE_PATH } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `${SITE_URL}${BASE_PATH}`;
  return [
    { url: `${base}/` },
    ...detailProjects.filter((p) => !p.noindex).map((p) => ({ url: `${base}/work/${p.slug}/` })),
  ];
}
