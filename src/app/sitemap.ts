import type { MetadataRoute } from "next";
import { SITE_URL, allPaths } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths().map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
