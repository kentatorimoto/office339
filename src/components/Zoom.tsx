"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";

/**
 * 詳細ページの図表を原寸で見るためのボタンとダイアログ（Phase 4.4c 試作）。
 * ネイティブの <dialog>（showModal）を使う：フォーカスは中に閉じ込められ、Esc で閉じる。
 * 閉じるとボタンにフォーカスを戻す。図は撮影の 2 倍の画素（devicePixelRatio 2 で撮った画面）。
 * 〜767px：CSS では画素の半分の幅（--zw。サイトで見たときの原寸）で表示し、指で横にスクロールする（4.4c のまま）。
 * 768px〜：画像の 1 画素を CSS の 1px で表示する（--zn。4.4e）。半分の幅だと頁の中の図（最大 960px）とほぼ同じ大きさになり、
 * 拡大の意味が薄かったため。画像の画素数を超える引き伸ばしはしない。画面に収まらない分はスクロールで見る。
 */
export default function Zoom({
  src,
  width,
  height,
  alt,
  label,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
}) {
  const dlg = useRef<HTMLDialogElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const open = () => dlg.current?.showModal();
  const close = () => dlg.current?.close();
  return (
    <>
      <button ref={btn} type="button" className="zm-b" aria-haspopup="dialog" onClick={open}>
        {label}
      </button>
      <dialog
        ref={dlg}
        className="zm"
        aria-label={alt}
        onClose={() => btn.current?.focus()}
        onClick={(e) => {
          if (e.target === dlg.current) close();
        }}
      >
        <div className="zm-bar">
          <p className="zm-t">{alt}</p>
          <button type="button" className="zm-x" onClick={close} autoFocus>
            閉じる
          </button>
        </div>
        <div className="zm-sc" tabIndex={0} role="region" aria-label="図（横と縦にスクロールできます）">
          <Image
            src={src}
            width={width}
            height={height}
            alt=""
            unoptimized
            loading="lazy"
            style={{ "--zw": `${width / 2}px`, "--zn": `${width}px` } as CSSProperties}
          />
        </div>
      </dialog>
    </>
  );
}
