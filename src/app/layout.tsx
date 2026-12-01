import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/rss.xml", title: site.blogTitle }] },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" }, // style-ok: 브라우저 UI 색
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" }, // style-ok
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.nameEn,
  url: site.url,
  jobTitle: "Frontend Engineer",
  worksFor: { "@type": "Organization", name: "CryptoQuant", url: "https://cryptoquant.com" },
  sameAs: [site.github, site.linkedin].filter(Boolean),
  knowsAbout: ["TypeScript", "Next.js", "Model Context Protocol", "LLM streaming UI", "Spec-Driven Development"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        {/* 한글 글리프는 Pretendard가 담당 (Geist는 라틴 전용) */}
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <div className="mx-auto max-w-content px-6 pt-16 pb-12 md:pt-24">
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
