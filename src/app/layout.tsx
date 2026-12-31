import type { Metadata } from "next";
import Script from "next/script";
import { siteConfig } from "@/config/site";
import { RouteTransitionListener } from "@/components/layout/RouteTransitionListener";
import { Footer } from "@/components/layout/Footer";
import { MediaGuard } from "@/components/layout/MediaGuard";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

/*
  Google Analytics 4: property 232991309, web stream Measurement ID below (a
  public ID, so it is written here rather than read from the environment).
  Loaded in production builds only, so `npm run dev` is not tracked. Page views
  on client navigation are counted by GA4's enhanced measurement (history changes).
*/
const GA_MEASUREMENT_ID = "G-W29V5BBP7C";
const ANALYTICS_ON = process.env.NODE_ENV === "production";

/**
 * Root layout — owns <html>/<body>, global metadata and the shared chrome.
 * Fonts are self-hosted via @font-face in globals.css (files in /public/fonts).
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior: we use `scroll-behavior: smooth` globally; this tells
    // Next to make its own route-change scroll resets instant instead of smooth.
    <html lang={siteConfig.locale} data-scroll-behavior="smooth">
      <body className="min-h-screen">
        <RouteTransitionListener />
        {/* <MediaGuard /> */}
        {/* On every page, Home included (it waits for the landing gate). */}
        <SiteHeader />
        {children}
        {/* On every page except Home (the footer hides itself on "/"). */}
        <Footer />
        {ANALYTICS_ON ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)});`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
