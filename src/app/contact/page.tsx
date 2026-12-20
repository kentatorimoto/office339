import Tree from "@/components/Tree";
import { getPage, pageMetadata } from "@/lib/content";

const page = getPage("contact");

export const metadata = pageMetadata(page);

export default function ContactPage() {
  return <Tree nodes={page.tree} />;
}
