import Tree from "@/components/Tree";
import { getPage, pageMetadata } from "@/lib/content";

const page = getPage("home");

export const metadata = pageMetadata(page);

export default function HomePage() {
  return <Tree nodes={page.tree} />;
}
