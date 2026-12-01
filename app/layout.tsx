import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import RevealObserver from "@/components/RevealObserver";
import Contact from "@/components/sections/Contact";
import { profile } from "@/content/profile";
import { contact } from "@/content/contact";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const siteTitle = `${profile.name} | 포트폴리오`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: siteTitle, template: `%s | ${profile.name}` },
  description: profile.siteDescription,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    title: siteTitle,
    description: profile.siteDescription,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <div id="top" />
        <a href="#main" className="skip-link">
          본문으로 건너뛰기
        </a>
        <Header siteName={profile.nameEn ?? profile.name} resumeHref={contact.resume.href} />
        <main id="main">{children}</main>
        <Contact />
        <RevealObserver />
      </body>
    </html>
  );
}
