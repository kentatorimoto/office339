import Tree from "@/components/Tree";
import { getPage, pageMetadata } from "@/lib/content";

const page = getPage("research");

export const metadata = pageMetadata(page);

export default function ResearchPage() {
  return <Tree nodes={page.tree} />;
}
