import { createElement, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Zoom from "@/components/Zoom";
import type { TreeNode } from "@/lib/content";

/**
 * 公開許可データ（src/content）の木構造を描く。
 * 画像は next/image（元画像と明示した寸法）、サイト内リンクは next/link にする。
 */
function render(node: TreeNode, key: number): ReactNode {
  if (typeof node === "string") return node;
  const { t, a = {}, s, c = [] } = node;
  const children = c.map(render);

  if (t === "img") {
    return (
      <Image
        key={key}
        src={a.src}
        width={Number(a.width)}
        height={Number(a.height)}
        sizes={a.sizes}
        alt={a.alt ?? ""}
        loading={a.loading === "lazy" ? "lazy" : "eager"}
      />
    );
  }

  if (t === "zoom") {
    return (
      <Zoom
        key={key}
        src={a.src}
        width={Number(a.width)}
        height={Number(a.height)}
        alt={a.alt ?? ""}
        label={a.label ?? "拡大して見る"}
      />
    );
  }

  const { tabIndex, ...rest } = a;
  const props: Record<string, unknown> = { ...rest, key };
  if (tabIndex !== undefined) props.tabIndex = Number(tabIndex);
  if (s) props.style = s as CSSProperties;

  if (t === "a" && a.href?.startsWith("/")) {
    const { href, ...linkProps } = props as { href: string } & Record<string, unknown>;
    return (
      <Link href={href} {...linkProps} key={key}>
        {children}
      </Link>
    );
  }
  return createElement(t, props, ...children);
}

export default function Tree({ nodes }: { nodes: TreeNode[] }) {
  return <>{nodes.map(render)}</>;
}
