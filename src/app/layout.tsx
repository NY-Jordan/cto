import type { Metadata, Viewport } from "next";
import { Geist_Mono, Manrope } from "next/font/google";
import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { AnalyticsListener } from "@/components/shared/analytics-listener";
import { JsonLd } from "@/components/shared/json-ld";
import { MotionProvider } from "@/components/shared/motion-provider";
import { siteConfig } from "@/config/site";
import { defaultLocale, htmlLang, ogLocale } from "@/i18n/config";
import { organizationJsonLd, seoKeywords } from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const defaultTitle = `${siteConfig.shortName} — Cabinet de recrutement & conseil RH au Cameroun`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: defaultTitle, template: `%s | ${siteConfig.shortName} Recrutement & Conseil RH` },
  description: siteConfig.description,
  keywords: seoKeywords,
  applicationName: siteConfig.shortName,
  authors: [{ name: siteConfig.legalName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: ogLocale[defaultLocale],
    siteName: `${siteConfig.shortName} — ${siteConfig.descriptor}`,
    title: defaultTitle,
    description: siteConfig.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: siteConfig.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
};

export const viewport: Viewport = {
  themeColor: "#0B192C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={htmlLang[defaultLocale]} className={`${manrope.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh">
        <SkipLink />
        <MotionProvider>
          <SiteHeader />
          <main id="contenu">{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        </MotionProvider>
        <Suspense fallback={null}>
          <AnalyticsListener />
        </Suspense>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
