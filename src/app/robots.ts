import type { MetadataRoute } from "next";
import { IS_RELEASE, SITE_URL } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  // 公開の切替を付けてビルドするまでは、全体を巡回の対象から外す
  if (!IS_RELEASE) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
