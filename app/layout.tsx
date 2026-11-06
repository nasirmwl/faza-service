import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { SiteLoader } from "@/components/site-loader";
import { site } from "@/lib/site";
import { businessJsonLd, getSiteUrl } from "@/lib/seo";

const siteUrl = getSiteUrl();
const description =
  "Fairfax plumber for drains, leaks, water heaters, faucets, and toilets. Upfront pricing before work starts. Call (571) 309-2341.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Plumber in Northern Virginia | Faza Service",
    template: `%s | ${site.name}`,
  },
  description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: [
      {
        url: "/assets/images/hero-plumber.jpg",
        width: 1024,
        height: 682,
        alt: "Faza Service plumber at work in Northern Virginia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/assets/images/hero-plumber.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/assets/logo/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/logo/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/assets/logo/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body suppressHydrationWarning className="flex min-h-full flex-col bg-white font-sans">
        <JsonLd data={businessJsonLd()} />
        <SiteLoader />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
