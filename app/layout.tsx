import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteLoader } from "@/components/site-loader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Home repair & plumber`,
    template: `%s | ${site.name}`,
  },
  description:
    "Faza Service offers affordable home repair, plumbing, electrical, painting, carpentry, and furniture assembly.",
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
        <SiteLoader />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
