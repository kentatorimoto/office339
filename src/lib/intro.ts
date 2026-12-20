// Home の和文の宣言をフェードで出す動きの、開始の判定（Phase 4.8c の候補、4.9b で書体の条件を厳しくした）。
// 最初の描画より前に決めるため、head に直接置く（React の起動を待つと、一度見えた文字が消えてしまう）。
// 動くのは、タブで最初に開いたページが Home の先頭だったときの 1 回だけ。
// 再読み込み、戻る・進む、サイト内の移動、/#practice、「視差効果を減らす」の設定、JavaScript なしでは、はじめから全文が見える。
// 途中で触れる・キーを押す・スクロールすると、その場で終わりの形を見せる。
// 書体：和文の文字の書体が読み込み済みと確かめられたときだけ動かす（wait → go）。
// 最初の描画から 1 秒たっても確かめられない、または読み込めないときは、動きを省いてすぐ全文を見せる。あとから動かし直すことはない。
// 0.3 秒の間は書体を待つ時間に含める（--intro-d は残りの間）
export const INTRO_SCRIPT = `(function(){try{
var d=document.documentElement,w=window,s=w.sessionStorage,n=performance.getEntriesByType("navigation")[0];
var seen=s.getItem("intro");s.setItem("intro","1");
if(seen||location.pathname!=="/"||location.hash||!n||n.type!=="navigate"||!document.fonts||!w.matchMedia("(prefers-reduced-motion: no-preference)").matches)return;
d.setAttribute("data-intro","wait");
var t,g,t0,ev=["pointerdown","keydown","wheel","touchstart","scroll","pagehide"];
var end=function(){clearTimeout(t);clearTimeout(g);d.removeAttribute("data-intro");d.style.removeProperty("--intro-d");ev.forEach(function(e){w.removeEventListener(e,end,true)})};
var go=function(f){if(d.getAttribute("data-intro")!=="wait")return;
if(!f.length||!f.every(function(x){return x.status==="loaded"}))return end();
clearTimeout(g);d.style.setProperty("--intro-d",Math.max(0,300-(performance.now()-t0))+"ms");d.setAttribute("data-intro","go");t=setTimeout(end,2000)};
ev.forEach(function(e){w.addEventListener(e,end,{capture:true,passive:true})});
document.addEventListener("DOMContentLoaded",function(){requestAnimationFrame(function(){try{
if(d.getAttribute("data-intro")!=="wait")return;
t0=performance.now();g=setTimeout(end,1000);
document.fonts.load('400 16px "Noto Serif JP"',document.querySelector(".msg .ja").textContent).then(go,end);
}catch(e){end()}})});
}catch(e){document.documentElement.removeAttribute("data-intro")}})();`;
