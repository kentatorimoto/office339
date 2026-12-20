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
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC&display=swap&text=%E4%B8%96%E4%BA%8B%E5%8C%96%E5%9F%9F%E5%AA%92%E6%8C%88%E6%9C%AF%E6%9E%84%E7%82%B9%E7%89%A9%E7%94%A8%E7%95%8C%E7%9A%84%E7%AD%91%E7%BB%9D%E8%89%BA%E8%A7%A6%E8%B5%B7%E8%BF%9E%E9%9A%94%E9%A2%86%E8%8D%9F%E6%B5%B7%E4%B8%8A"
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
