"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavKey = "practice" | "research" | "about" | "chronology" | "contact";

const NAV: { key: NavKey; href: string; label: string }[] = [
  { key: "practice", href: "/#practice", label: "Practice" },
  { key: "research", href: "/research", label: "Research & Experiments" },
  { key: "about", href: "/about", label: "About" },
  { key: "chronology", href: "/chronology", label: "Chronology" },
  { key: "contact", href: "/contact", label: "Contact" },
];

function navKey(pathname: string): NavKey | "" {
  if (pathname === "/" || pathname.startsWith("/projects/")) return "practice";
  if (pathname === "/research" || pathname.startsWith("/research/")) return "research";
  if (pathname === "/about") return "about";
  if (pathname === "/chronology") return "chronology";
  if (pathname === "/contact") return "contact";
  return "";
}

// Home の #practice（写真の区画）へ来たときに、フォーカスを置く見出し。
// 写真の位置に着く画面（スマホ縦と、Release 13 の幅 768px 以上・高さ 520px 以上）は h2 Practice、それ以外は先頭に着くので h1。
// 条件は globals.css の Phase 4.7a／4.7b と Release 12B と同じ
const landingId = (hash: string) =>
  hash === "#practice" &&
  window.matchMedia("(max-width:767px) and (orientation:portrait), (min-width:768px) and (min-height:520px)").matches
    ? "s-p"
    : "h";

// Release 13：Home にいるときにロゴを押したら、途中や /#practice からでも先頭（宣言の画面）へ戻す。
// Next.js は同じページへのリンクでは位置を変えないので、ここで先頭へ移し、#practice が付いていれば URL から外す（履歴に 1 つ積む）。
// 動きは付けない（その場で先頭へ）。フェードは再生しない。修飾キー・中ボタン（新しいタブなど）はブラウザに任せる。
// ほかのページからは、これまでどおり Next.js の移動で Home の先頭に着く。スクリプトなしでは通常のリンク（/ を読み込む）
const toHomeTop = (ev: ReactMouseEvent) => {
  if (window.location.pathname !== "/") return;
  if (ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
  ev.preventDefault();
  if (window.location.hash) window.history.pushState(null, "", "/");
  window.scrollTo(0, 0);
  document.getElementById("h")?.focus({ preventScroll: true });
};

// いまいる /#practice と同じリンクをもう一度押すと、Next.js は着地先の名前を次の移動まで持ち越し、
// 続けてロゴ（/）を押しても写真の位置に着いてしまう。同じ URL のときは Next.js に渡さず、ここで着地させる
const stayOnSameHash = (ev: ReactMouseEvent, url: URL) => {
  if (!url.hash || url.href !== window.location.href) return false;
  if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return false;
  ev.preventDefault();
  return true;
};

const hasOverlayState = () => Boolean(window.history.state && window.history.state.ov);

// メニューが閉じているのに、いまの履歴に目印（ov）が残っていることがある
// （開いたまま再読み込みした、閉じたあと「進む」で戻ってきた、など）。
// その上にもう 1 つ目印を積むと、閉じるときの「戻る」1 回では目印が消えず、メニューが閉じない。
// 開く前に、いまの履歴から目印だけを外す。Next.js が入れている値と URL はそのまま残す。
const clearStaleOverlayState = () => {
  const state: unknown = window.history.state;
  if (!state || typeof state !== "object" || !("ov" in state)) return;
  const rest: Record<string, unknown> = { ...state };
  delete rest.ov;
  window.history.replaceState(rest, "");
};

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const key = navKey(pathname);
  const detail = pathname.startsWith("/projects/");

  const [open, setOpen] = useState(false);
  const [pre, setPre] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closerRef = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const lastFocus = useRef<Element | null>(null);
  const restoreFocus = useRef(true);
  const focusAfterClose = useRef<string | null>(null);
  const first = useRef(true);
  const prevDetail = useRef(false);

  const current = (k: NavKey, inMenu: boolean): "page" | "true" | undefined => {
    if (k !== key) return undefined;
    if (detail) return inMenu ? "true" : undefined;
    return "page";
  };

  const openMenu = useCallback(() => {
    lastFocus.current = document.activeElement;
    restoreFocus.current = true;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPre(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setPre(false)));
    }
    clearStaleOverlayState();
    window.history.pushState({ ov: 1 }, "", window.location.href);
    setOpen(true);
  }, []);

  const closeMenu = useCallback((restore: boolean) => {
    restoreFocus.current = restore;
    setOpen(false);
  }, []);

  const requestClose = useCallback(() => {
    if (hasOverlayState()) window.history.back();
    else closeMenu(true);
  }, [closeMenu]);

  // 直前の操作がキーボードかポインターかを html に記録する。
  // スクリプトが移したフォーカス（閉じるボタン、見出し）の枠は、キーボード操作のときだけ見せる
  useEffect(() => {
    const root = document.documentElement;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      root.dataset.input = "kb";
    };
    const onPointer = () => {
      root.dataset.input = "ptr";
    };
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("pointerdown", onPointer, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("pointerdown", onPointer, true);
    };
  }, []);

  // 開いたまま再読み込みしたとき：履歴には「開いている」目印つきの項目が残るので、画面も開いた状態に戻す。
  // 閉じた状態で始めると、次の「戻る」がその項目を消すだけになり、見た目が何も変わらない 1 回になる
  useEffect(() => {
    if (!hasOverlayState()) return;
    // 再読み込み直後は操作の種類がまだ分からない。閉じるボタンの枠は、最初のキー操作があってから見せる
    document.documentElement.dataset.input ??= "ptr";
    const id = requestAnimationFrame(() => setOpen(hasOverlayState()));
    return () => cancelAnimationFrame(id);
  }, []);

  // メニューの開閉に伴う、背面の固定とフォーカスの移動
  useEffect(() => {
    document.documentElement.classList.toggle("lock", open);
    if (open) {
      closerRef.current?.focus();
      return;
    }
    if (first.current) return;
    if (focusAfterClose.current) {
      const id = focusAfterClose.current;
      focusAfterClose.current = null;
      document.getElementById(id)?.focus({ preventScroll: true });
      return;
    }
    if (restoreFocus.current) {
      const t = lastFocus.current;
      if (t instanceof HTMLElement && document.contains(t) && t !== document.body) t.focus();
      else openerRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const onPop = () => {
      const marked = hasOverlayState();
      setOpen((o) => {
        if (o && !marked) restoreFocus.current = true;
        return marked;
      });
    };
    const onKey = (ev: KeyboardEvent) => {
      const dlg = dialogRef.current;
      if (!dlg || dlg.hidden) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        requestClose();
      }
      if (ev.key === "Tab") {
        const f = [...dlg.querySelectorAll<HTMLElement>("a[href],button:not([disabled])")].filter(
          (x) => x.offsetParent !== null,
        );
        const a = f[0];
        const z = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === a) {
          ev.preventDefault();
          z.focus();
        } else if (!ev.shiftKey && document.activeElement === z) {
          ev.preventDefault();
          a.focus();
        }
      }
    };
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("popstate", onPop);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [requestClose]);

  // 本文の中のクリック：ページ内の移動と、年譜から案件へ行くときの位置の記録
  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const onClick = (ev: MouseEvent) => {
      const target = ev.target as Element;
      const jump = target.closest<HTMLAnchorElement>("a[data-jump]");
      if (jump) {
        ev.preventDefault();
        const t = document.getElementById(jump.dataset.jump ?? "");
        if (!t) return;
        // 見出しの scroll-margin（URL の #ya-… から来たとき用）と二重に下げない
        window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 88);
        t.focus({ preventScroll: true });
        return;
      }
      const a = target.closest<HTMLAnchorElement>(".chr a.ct");
      if (a) sessionStorage.setItem("chr", JSON.stringify({ y: window.scrollY, h: a.getAttribute("href") }));
    };
    main.addEventListener("click", onClick);
    return () => main.removeEventListener("click", onClick);
  }, []);

  // ページが替わったあとのフォーカス。年譜へ戻ったときは、元の位置と項目へ戻す
  useEffect(() => {
    let back: { y: number; h: string } | null = null;
    try {
      back = JSON.parse(sessionStorage.getItem("chr") || "null");
    } catch {
      back = null;
    }
    if (pathname === "/chronology" && prevDetail.current && back) {
      const { y, h } = back;
      sessionStorage.removeItem("chr");
      requestAnimationFrame(() => {
        window.scrollTo(0, y);
        mainRef.current?.querySelector<HTMLElement>(`a.ct[href="${h}"]`)?.focus({ preventScroll: true });
      });
    } else if (!first.current) {
      document.getElementById(landingId(window.location.hash))?.focus({ preventScroll: true });
    }
    if (!detail && pathname !== "/chronology") sessionStorage.removeItem("chr");
    first.current = false;
    prevDetail.current = detail;
  }, [pathname, detail]);

  const logo = <Image src="/images/logo.png" alt="" width={40} height={40} />;

  // メニューの中のリンクを押したとき：メニューを閉じ、同じページなら先頭（#practice はその区画）へ。
  // メニューが開いているあいだ本文は inert で、見出しにフォーカスできない。閉じたあと（open の effect）で移す
  const onMenuLink = (ev: ReactMouseEvent, href: string) => {
    const url = new URL(href, window.location.href);
    if (stayOnSameHash(ev, url)) clearStaleOverlayState();
    if (url.pathname === pathname) {
      const target = document.getElementById(url.hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
      focusAfterClose.current = landingId(url.hash);
    }
    closeMenu(false);
  };

  // フッターの「Practice」を Home で押したとき：スマホ縦では、着地した区画の見出しにフォーカスを移す
  const onFooterLink = (ev: ReactMouseEvent, href: string) => {
    const url = new URL(href, window.location.href);
    if (!url.hash || url.pathname !== pathname) return;
    if (stayOnSameHash(ev, url)) document.getElementById(url.hash.slice(1))?.scrollIntoView();
    const id = landingId(url.hash);
    if (id !== "h") document.getElementById(id)?.focus({ preventScroll: true });
  };

  return (
    <>
      <a className="skip" href="#main">
        本文へ移動
      </a>
      <header className={scrolled ? "hd sc" : "hd"} inert={open}>
        <div className="w bar">
          <Link className="brand bl" href="/" aria-label="office339 ホーム" onClick={toHomeTop}>
            {logo}
          </Link>
          <button
            className="mb"
            id="mbtn"
            type="button"
            aria-label="メニュー"
            aria-expanded={open}
            aria-controls="menu"
            ref={openerRef}
            onClick={openMenu}
          >
            <span className="ic" aria-hidden="true"></span>
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1} ref={mainRef} inert={open}>
        {children}
      </main>
      <footer className="ft" inert={open}>
        <div className="w">
          <nav aria-label="フッター">
            {NAV.map((n) => (
              <Link
                key={n.key}
                href={n.href}
                data-k={n.key}
                aria-current={current(n.key, false)}
                onClick={(ev) => onFooterLink(ev, n.href)}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <p>© 2026 office339</p>
        </div>
      </footer>
      <div
        className={pre ? "mn lean pre" : "mn lean"}
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="メニュー"
        hidden={!open}
        ref={dialogRef}
      >
        <div className="w bar">
          <Link className="brand bl" href="/" replace aria-label="office339 ホーム" onClick={(ev) => onMenuLink(ev, "/")}>
            {logo}
          </Link>
          <button
            className="mb"
            id="mclose"
            type="button"
            aria-label="メニューを閉じる"
            aria-controls="menu"
            ref={closerRef}
            onClick={requestClose}
          >
            <span className="ic x" aria-hidden="true"></span>
          </button>
        </div>
        <div className="w g mbody">
          <nav aria-label="メニュー">
            <ul className="mnav">
              {NAV.map((n) => (
                <li key={n.key}>
                  <Link
                    href={n.href}
                    replace
                    data-k={n.key}
                    aria-current={current(n.key, true)}
                    onClick={(ev) => onMenuLink(ev, n.href)}
                  >
                    <span className="en" lang="en">
                      {n.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
