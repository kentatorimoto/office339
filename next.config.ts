import type { NextConfig } from "next";
import { IS_RELEASE as isRelease } from "./src/lib/release";

const nextConfig: NextConfig = {
  // このフォルダをルートに固定する（上の階層の lockfile を拾わないように）
  turbopack: { root: __dirname },
  productionBrowserSourceMaps: false,
  images: {
    // 公開候補が持っていた幅（480〜2400）に合わせる
    deviceSizes: [480, 800, 1200, 1600, 2400],
    imageSizes: [96, 240],
  },
  async redirects() {
    // 旧 URL の転送。公開のビルドでは 308（恒久）、確認用のビルドでは 307（一時。ブラウザに残さない）
    const map: [string, string][] = [
      ["/projects/moere-summer-festival-2013", "/projects/moere-summer-festival"],
      ["/projects/swfc-led-urban-sculpture", "/projects/filter-the-public"],
      ["/projects/ganke-tsumugi", "/chronology#ya-2024"],
      ["/projects/irolog", "/research/irolog"],
      ["/projects/ryuiki", "/research/ryuiki"],
      ["/projects/shintoku-atlas", "/research/shintoku-atlas"],
    ];
    // 旧ページの OG 画像。SNS などに残っている URL を、いまの画像へ送る。元に戻せるよう常に 307
    const images: [string, string][] = [
      ["project-atami/hero.jpeg", "/images/practice/ATA-hero.jpg"],
      ["shanghai-lights/hero.jpg", "/images/practice/SLT-hero.jpg"],
      ["ganke-fes/hero.jpg", "/images/practice/GNK-hero.jpg"],
      ["artificial-garden/hero.webp", "/images/practice/AGD-hero.webp"],
      ["filter-the-public/hero.jpg", "/images/practice/FTP-hero.jpg"],
      ["swfc-led-urban-sculpture/hero.webp", "/images/practice/FTP-hero.jpg"],
      ["moere-summer-festival/hero.webp", "/images/practice/MSF-03.jpg"],
      ["ganke-tsumugi/hero.jpg", "/images/og-default.png"],
      ["irolog/hero.jpg", "/images/og-default.png"],
      ["ryuiki/hero.jpg", "/images/og-default.png"],
      ["shintoku-atlas/hero.jpg", "/images/og-default.png"],
    ];
    return [
      ...map.map(([source, destination]) => ({ source, destination, permanent: isRelease })),
      ...images.map(([old, destination]) => ({ source: `/images/projects/${old}`, destination, permanent: false })),
    ];
  },
  async headers() {
    // 公開の切替を付けてビルドするまでは、全ての応答に noindex を付ける
    if (isRelease) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
