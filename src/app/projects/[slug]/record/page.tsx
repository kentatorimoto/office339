import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Tree from "@/components/Tree";
import { getRecord, recordSlugs, pageMetadata } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// 記録ページのある案件だけを生成する。ほかの slug は 404
export const dynamicParams = false;

export function generateStaticParams() {
  return recordSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getRecord(slug);
  return page ? pageMetadata(page) : {};
}

export default async function RecordPage({ params }: Props) {
  const { slug } = await params;
  const page = getRecord(slug);
  if (!page) notFound();
  return <Tree nodes={page.tree} />;
}
