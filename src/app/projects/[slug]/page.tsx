import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Tree from "@/components/Tree";
import { getPractice, practiceSlugs, pageMetadata } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// 公開許可データにある slug だけを生成する。ほかの slug は 404
export const dynamicParams = false;

export function generateStaticParams() {
  return practiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPractice(slug);
  return page ? pageMetadata(page) : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const page = getPractice(slug);
  if (!page) notFound();
  return <Tree nodes={page.tree} />;
}
