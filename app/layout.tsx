import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { SiteLoader } from "@/components/site-loader";
import { getContent } from "@/lib/content";
import { businessJsonLd, getSiteUrl } from "@/lib/seo";

const siteUrl = getSiteUrl();

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getContent();

  return {
  metadataBase: new URL(siteUrl),
  title: {
    default: settings.seoTitle,
    template: `%s | ${settings.name}`,
  },
  description: settings.seoDescription,
  applicationName: settings.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: settings.name,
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
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await getContent();

  return (
    <html lang="en" className="h-full antialiased">
      <body suppressHydrationWarning className="flex min-h-full flex-col bg-[#102445] font-sans">
        <JsonLd data={businessJsonLd(content)} />
        <SiteLoader />
        <Header logo={content.settings.logo} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
