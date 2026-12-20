import Tree from "@/components/Tree";
import { getPage, pageMetadata } from "@/lib/content";

const page = getPage("chronology");

export const metadata = pageMetadata(page);

export default function ChronologyPage() {
  return <Tree nodes={page.tree} />;
}
