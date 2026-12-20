import Tree from "@/components/Tree";
import { getPage, pageMetadata } from "@/lib/content";

const page = getPage("about");

export const metadata = pageMetadata(page);

export default function AboutPage() {
  return <Tree nodes={page.tree} />;
}
