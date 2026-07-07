import "~/styles/globals.css";

import { type Metadata, type Viewport } from "next";

import { SITE } from "~/content";
import { professionalService, webSite } from "~/lib/schema";
import { TRPCReactProvider } from "~/trpc/react";
import { SiteFooter } from "./_components/footer";
import { JsonLd } from "./_components/json-ld";
import { LofiPlayer } from "./_components/lofi-player";
import { SiteHeader } from "./_components/nav";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      "Alvarez Webworks — Small Business Websites in Frankenmuth & the Great Lakes Bay Region",
    template: "%s · Alvarez Webworks",
  },
  description:
    "I'm Andrew, a web developer in Frankenmuth, Michigan. I build websites for small businesses in Frankenmuth, Saginaw, Bay City, and Midland — published pricing, plain English, and you own everything when we're done.",
  keywords: [
    "web design Frankenmuth Michigan",
    "Great Lakes Bay Region web designer",
    "small business website Saginaw",
    "web designer Bay City Michigan",
    "web designer Midland Michigan",
    "affordable web design Michigan",
    "get my business online",
    "local SEO Michigan",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: SITE.url,
    title: "Alvarez Webworks — Small Business Websites in Frankenmuth, MI",
    description:
      "Published pricing, plain English, built by the owner. Serving Frankenmuth and the Great Lakes Bay Region.",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alvarez Webworks — Small Business Websites in Frankenmuth, MI",
    description:
      "Published pricing, plain English, built by the owner. Serving Frankenmuth and the Great Lakes Bay Region.",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export const viewport: Viewport = {
  themeColor: "#1f1f29",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="js">
      <head>
        <JsonLd data={[professionalService(), webSite()]} />
      </head>
      <body>
        <a
          href="#main"
          className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <TRPCReactProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <LofiPlayer />
        </TRPCReactProvider>
      </body>
    </html>
  );
}
