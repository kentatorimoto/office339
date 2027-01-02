import type { Metadata } from "next";
import { pages, practice, research } from "@/content";
import { records } from "@/content/records";

export type TreeNode =
  | string
  | {
      t: string;
      a?: Record<string, string>;
      s?: Record<string, string>;
      c?: TreeNode[];
    };

export interface Page {
  path: string | null;
  title: string;
  description: string | null;
  ogImage: string | null;
  tree: TreeNode[];
  /** 公開承認前の候補。検索エンジンに載せず、sitemap からも外す。 */
  noindex?: boolean;
}

/** 正規のドメイン。本番は www へ転送しているので、www に揃える。 */
export const SITE_URL = "https://www.office339.com";

/** 既定の OG 画像（ロゴだけの版）。 */
export const DEFAULT_OG = "/images/og-default.png";

export { IS_RELEASE } from "./release";

export function getPage(name: string): Page {
  return pages[name];
}

export function getPractice(slug: string): Page | undefined {
  return practice[slug];
}

export function getResearch(slug: string): Page | undefined {
  return research[slug];
}

export function practiceSlugs(): string[] {
  return Object.keys(practice);
}

export function researchSlugs(): string[] {
  return Object.keys(research);
}

/** 案件の下に置く記録ページ（/projects/<slug>/record）。 */
export function getRecord(slug: string): Page | undefined {
  return records[slug];
}

export function recordSlugs(): string[] {
  return Object.keys(records);
}

/** sitemap に載せる全ページのパス。 */
export function allPaths(): string[] {
  return [...Object.values(pages), ...Object.values(practice), ...Object.values(research), ...Object.values(records)]
    .filter((p) => !p.noindex)
    .map((p) => p.path)
    .filter((p): p is string => p !== null);
}

export function pageMetadata(page: Page): Metadata {
  const description = page.description ?? undefined;
  const images = [page.ogImage ?? DEFAULT_OG];
  return {
    title: { absolute: page.title },
    description,
    alternates: page.path ? { canonical: page.path } : undefined,
    openGraph: {
      title: page.title,
      description,
      url: page.path ?? undefined,
      siteName: "office339",
      type: "website",
      locale: "ja_JP",
      images,
    },
    twitter: { card: "summary_large_image", title: page.title, description, images },
    ...(page.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
