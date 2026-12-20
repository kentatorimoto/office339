import type { Metadata } from "next";
import Tree from "@/components/Tree";
import { getPage } from "@/lib/content";

const page = getPage("not-found");

export const metadata: Metadata = { title: { absolute: page.title } };

export default function NotFound() {
  return <Tree nodes={page.tree} />;
}
