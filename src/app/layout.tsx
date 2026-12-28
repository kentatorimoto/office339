import type { Metadata } from "next";
import Script from "next/script";
import SiteShell from "@/components/SiteShell";
import { DEFAULT_OG, IS_RELEASE, SITE_URL } from "@/lib/content";
import { INTRO_SCRIPT } from "@/lib/intro";
import "./globals.css";

const GA_ID = "G-X8WPVNPQR9";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "office339",
  icons: { icon: "/images/logo.png" },
  // 公開の切替を付けてビルドするまでは、検索エンジンに載せない
  robots: IS_RELEASE ? undefined : { index: false, follow: false },
  openGraph: {
    siteName: "office339",
    type: "website",
    locale: "ja_JP",
    images: [DEFAULT_OG],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=Noto+Serif+JP:wght@400;600&family=IBM+Plex+Sans+JP:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC&display=swap&text=%E2%80%94%E4%B8%80%E4%B8%87%E4%B8%89%E4%B8%8A%E4%B8%8E%E4%B8%96%E4%B8%9C%E4%B8%9D%E4%B8%A4%E4%B8%AA%E4%B8%AD%E4%B8%B0%E4%B9%8B%E4%B9%9D%E4%BA%8B%E4%BA%8E%E4%BA%94%E4%BA%9A%E4%BA%A4%E4%BA%BA%E4%BB%8E%E4%BB%99%E4%BB%A3%E4%BB%B6%E4%BC%9A%E4%BC%A0%E4%BD%91%E4%BD%9C%E4%BF%A1%E5%80%92%E5%85%83%E5%85%AC%E5%85%AD%E5%85%B1%E5%85%B3%E5%85%B4%E5%88%86%E5%88%98%E5%88%AB%E5%8A%A8%E5%8C%96%E5%8D%87%E5%8D%8E%E5%8D%95%E5%8E%82%E5%8E%86%E5%8F%AF%E5%8F%B7%E5%90%88%E5%91%A8%E5%92%8C%E5%9B%AD%E5%9B%BD%E5%9C%B0%E5%9C%BA%E5%9F%8E%E5%9F%9F%E5%A0%B1%E5%A2%85%E5%A2%99%E5%A3%AB%E5%A3%B3%E5%A3%B9%E5%A4%96%E5%A4%A7%E5%A4%A9%E5%A4%B4%E5%A8%81%E5%A8%9F%E5%AA%92%E5%AD%99%E5%AD%A6%E5%AE%81%E5%AE%89%E5%AE%A4%E5%AE%B9%E5%AE%BE%E5%AF%B9%E5%B1%8C%E5%B1%95%E5%B7%A5%E5%B7%B1%E5%B8%82%E5%B9%B3%E5%B9%BF%E5%BA%87%E5%BA%97%E5%BB%B7%E5%BC%80%E5%BC%A0%E5%BD%93%E5%BD%A9%E5%BE%AE%E5%BF%83%E6%80%81%E6%80%A7%E6%82%A6%E6%88%91%E6%89%80%E6%89%93%E6%8A%A5%E6%8A%B1%E6%8B%A5%E6%8C%88%E6%8C%AF%E6%91%A9%E6%94%BE%E6%95%85%E6%96%87%E6%96%B0%E6%96%B9%E6%97%85%E6%97%A0%E6%97%A5%E6%97%A9%E6%98%8E%E6%98%9F%E6%98%A5%E6%99%A9%E6%9B%B2%E6%9C%97%E6%9C%AC%E6%9C%AF%E6%9D%8E%E6%9D%A5%E6%9D%BE%E6%9D%BF%E6%9E%84%E6%9E%9C%E6%A2%A6%E6%A6%82%E6%B0%91%E6%B4%BB%E6%B5%81%E6%B5%8E%E6%B5%B7%E6%B7%B7%E6%B8%8A%E6%B8%B8%E6%B9%BE%E6%BB%A4%E6%BB%A9%E6%BD%98%E7%82%B9%E7%89%87%E7%89%A9%E7%8A%B6%E7%8E%B0%E7%94%A8%E7%94%BB%E7%95%8C%E7%99%BB%E7%9A%84%E7%9B%B8%E7%A0%81%E7%A0%94%E7%A3%8A%E7%A6%8F%E7%A9%B7%E7%A9%BA%E7%AD%91%E7%B3%BB%E7%BB%85%E7%BB%8F%E7%BB%9D%E7%BB%BF%E7%BE%8E%E7%BE%A4%E8%80%81%E8%81%9A%E8%81%9E%E8%83%BD%E8%87%AA%E8%89%BA%E8%8A%B1%E8%8D%9F%E8%93%9D%E8%96%9B%E8%99%B9%E8%A5%BF%E8%A7%A6%E8%AF%97%E8%AF%9D%E8%AF%B4%E8%B4%9D%E8%B4%A2%E8%B5%B7%E8%B7%AF%E8%B8%AA%E8%BE%BE%E8%BF%8E%E8%BF%9E%E9%80%A0%E9%81%93%E9%85%92%E9%87%8E%E9%87%91%E9%92%9F%E9%93%AD%E9%95%9C%E9%97%B4%E9%98%82%E9%98%B3%E9%99%88%E9%99%A9%E9%9A%94%E9%9D%92%E9%9D%99%E9%9D%9E%E9%A2%86%E9%A3%98%E9%A5%AD%E9%A6%86%E9%AB%98%E9%BB%84%E9%BB%8E%E9%BE%99%EF%BC%86%EF%BC%9A"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        {IS_RELEASE && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
