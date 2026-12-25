import Tree from "@/components/Tree";
import { getPage, pageMetadata } from "@/lib/content";

// Press / Media（新聞・雑誌・書籍・ウェブ・放送での取材と掲載の記録）
const page = getPage("press");

export const metadata = pageMetadata(page);

export default function PressPage() {
  return <Tree nodes={page.tree} />;
}
