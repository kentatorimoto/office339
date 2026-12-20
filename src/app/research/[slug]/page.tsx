import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Tree from "@/components/Tree";
import { getResearch, researchSlugs, pageMetadata } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// 公開許可データにある slug だけを生成する。ほかの slug は 404
export const dynamicParams = false;

export function generateStaticParams() {
  return researchSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getResearch(slug);
  return page ? pageMetadata(page) : {};
}

export default async function ResearchDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getResearch(slug);
  if (!page) notFound();
  return <Tree nodes={page.tree} />;
}
